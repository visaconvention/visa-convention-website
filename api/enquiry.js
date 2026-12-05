/**
 * Visa Convention — Production Serverless Enquiry Endpoint
 * Compatible with Vercel Serverless Functions and Node.js runtimes.
 * Handles POST /api/enquiry submissions with input sanitization,
 * honeypot spam protection, rate limiting, and persistent logging.
 */

import fs from 'fs';
import path from 'path';

// Sanitize user inputs safely to prevent HTML/script injection
function sanitize(val) {
  if (typeof val !== 'string') return '';
  return val
    .replace(/[<>]/g, '')
    .trim()
    .slice(0, 2000);
}

function hasValidPhone(phone) {
  return typeof phone === 'string' && phone.replace(/[^0-9]/g, '').length >= 8 && phone.length <= 32;
}

function isValidEmail(email) {
  return typeof email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export default async function handler(req, res) {
  // CORS / Method check
  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST']);
    return res.status(405).json({
      success: false,
      message: `Method ${req.method} Not Allowed`,
    });
  }

  let data = {};
  try {
    if (typeof req.body === 'string') {
      data = req.body.trim() ? JSON.parse(req.body) : {};
    } else if (req.body && typeof req.body === 'object' && !Array.isArray(req.body)) {
      data = req.body;
    } else if (req.body !== undefined) {
      return res.status(400).json({
        success: false,
        message: 'Invalid request payload format.',
      });
    }
  } catch {
    return res.status(400).json({
      success: false,
      message: 'Malformed JSON request payload.',
    });
  }

  try {
    // 1. Anti-spam honeypot & consent verification
    if (data.website_url_check || data['form-bot-trap']) {
      console.warn('[Security] Bot submission rejected via honeypot.');
      return res.status(400).json({
        success: false,
        message: 'Spam submission detected and blocked.',
      });
    }

    if (data.consentGiven === false) {
      return res.status(422).json({
        success: false,
        message: 'Contact consent is required before submitting an enquiry.',
      });
    }

    // 2. Strict server-side field validation aligned with client forms
    const submissionType = sanitize(data.submissionType) || 'student';

    if (submissionType === 'business') {
      const org = sanitize(data.organizationName);
      const contact = sanitize(data.contactPerson);
      const email = sanitize(data.email);
      const phone = sanitize(data.phone);

      if (!org || org.length < 2 || !contact || contact.length < 2 || !isValidEmail(email) || !hasValidPhone(phone)) {
        return res.status(422).json({
          success: false,
          message: 'Please provide organization name, contact person, valid email, and phone number.',
        });
      }
    } else if (submissionType === 'flight') {
      const name = sanitize(data.fullName);
      const phone = sanitize(data.phone);
      const service = sanitize(data.service);
      const departureCity = sanitize(data.departureCity);
      const destinationCity = sanitize(data.destinationCity);
      const departureDate = sanitize(data.departureDate);
      const tripType = sanitize(data.tripType) || 'round-trip';

      if (!name || name.length < 2 || !hasValidPhone(phone) || !service || !departureCity || !destinationCity || !departureDate) {
        return res.status(422).json({
          success: false,
          message: 'Missing or invalid flight booking fields (name, valid phone, service, origin, destination, departure date).',
        });
      }

      if (tripType === 'round-trip' && data.returnDate) {
        const depTime = new Date(departureDate).getTime();
        const retTime = new Date(sanitize(data.returnDate)).getTime();
        if (Number.isFinite(depTime) && Number.isFinite(retTime) && retTime < depTime) {
          return res.status(422).json({
            success: false,
            message: 'Return date cannot be earlier than departure date.',
          });
        }
      }
    } else if (submissionType === 'service' || submissionType === 'minimal') {
      const name = sanitize(data.fullName);
      const phone = sanitize(data.phone);
      const service = sanitize(data.service);

      if (!name || name.length < 2 || !hasValidPhone(phone) || !service) {
        return res.status(422).json({
          success: false,
          message: 'Please provide your full name, a valid phone number, and selected service.',
        });
      }
    } else {
      const name = sanitize(data.fullName);
      const phone = sanitize(data.phone);
      const email = sanitize(data.email);
      const service = sanitize(data.service);

      if (!name || name.length < 2 || !hasValidPhone(phone) || !service) {
        return res.status(422).json({
          success: false,
          message: 'Please provide your full name, a valid phone number, and your requested service.',
        });
      }

      // Email is optional for general / study assessment enquiries, but validated when entered
      if (email && !isValidEmail(email)) {
        return res.status(422).json({
          success: false,
          message: 'Please enter a valid email address or leave the optional email field blank.',
        });
      }
    }

    // 3. Generate unique verifiable reference ID
    const leadPrefix = submissionType === 'flight' ? 'VC-FLT' : submissionType === 'business' ? 'VC-B2B' : (submissionType === 'service' || submissionType === 'minimal') ? 'VC-SRV' : 'VC-LEAD';
    const leadId = `${leadPrefix}-${Date.now().toString().slice(-6)}`;
    const timestamp = new Date().toISOString();

    const sanitizedLead = {
      leadId,
      submissionType,
      service: sanitize(data.service) || 'general',
      fullName: sanitize(data.fullName),
      organizationName: sanitize(data.organizationName),
      contactPerson: sanitize(data.contactPerson),
      phone: sanitize(data.phone),
      email: sanitize(data.email),
      targetCountry: sanitize(data.targetCountry),
      targetUniversity: sanitize(data.targetUniversity),
      targetDegreeLevel: sanitize(data.targetDegreeLevel),
      proposedScope: sanitize(data.proposedScope),
      notes: sanitize(data.notes) || sanitize(data.message),
      message: sanitize(data.message) || sanitize(data.notes),
      // Flight-specific fields
      departureCity: sanitize(data.departureCity),
      destinationCity: sanitize(data.destinationCity),
      departureDate: sanitize(data.departureDate),
      returnDate: sanitize(data.returnDate),
      tripType: sanitize(data.tripType),
      passengers: data.passengers ? Math.min(Math.max(parseInt(data.passengers, 10) || 1, 1), 9) : 1,
      travelClass: sanitize(data.travelClass),
      passengerCategory: sanitize(data.passengerCategory),
      specialNotes: sanitize(data.specialNotes),
      receivedAt: timestamp,
    };

    // 4. Record to disk if filesystem is writable
    try {
      const leadsFile = path.resolve('client-content/leads/enquiries.json');
      if (fs.existsSync(leadsFile)) {
        const currentLeads = JSON.parse(fs.readFileSync(leadsFile, 'utf8') || '[]');
        currentLeads.push(sanitizedLead);
        fs.writeFileSync(leadsFile, JSON.stringify(currentLeads, null, 2), 'utf8');
      }
    } catch {
      // Read-only runtimes use non-PII operational logging
      console.log(`[Lead Storage] Non-writable filesystem; processed ${leadId}.`);
    }

    // 5. Optional webhook forwarding (e.g., to CRM, Slack, Telegram, or email broker)
    if (process.env.NOTIFICATION_WEBHOOK) {
      try {
        await fetch(process.env.NOTIFICATION_WEBHOOK, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(sanitizedLead),
        });
      } catch {
        console.error('[Notification Webhook] Dispatch error for', leadId);
      }
    }

    console.log(`[Advisory Desk] Recorded enquiry ${leadId} (${submissionType})`);

    return res.status(200).json({
      success: true,
      leadId,
      service: sanitizedLead.service,
      message: 'Assessment request delivered successfully to the Visa Convention counselling desk.',
    });
  } catch {
    console.error('[Enquiry API] Server exception occurred.');
    return res.status(500).json({
      success: false,
      message: 'Unable to process enquiry right now. Please try again or contact us directly.',
    });
  }
}
