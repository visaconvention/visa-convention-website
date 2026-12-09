/**
 * Visa Convention — Production Serverless Enquiry Endpoint
 * Compatible with Vercel Serverless Functions and Node.js runtimes.
 * Handles POST /api/enquiry submissions with input sanitization,
 * honeypot spam protection, per-IP in-memory rate limiting, webhook forwarding,
 * and fail-closed delivery verification (never confirms success if delivery fails).
 */

import fs from 'fs';
import path from 'path';

// Best-effort in-memory per-IP rate limiting (sliding 10-minute window per instance)
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 12;
const ipRequestLog = new Map();

function isRateLimited(ip) {
  const now = Date.now();
  const timestamps = (ipRequestLog.get(ip) || []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (timestamps.length >= RATE_MAX_REQUESTS) {
    ipRequestLog.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  ipRequestLog.set(ip, timestamps);
  // Bound map growth on long-lived Node runtimes
  if (ipRequestLog.size > 1000) {
    for (const [k, list] of ipRequestLog.entries()) {
      if (list.every((ts) => now - ts >= RATE_WINDOW_MS)) ipRequestLog.delete(k);
    }
  }
  return false;
}

function getClientIp(req) {
  const fwd = req?.headers?.['x-forwarded-for'] || req?.headers?.['x-real-ip'] || '';
  if (typeof fwd === 'string' && fwd.trim()) {
    return fwd.split(',')[0].trim();
  }
  return req?.socket?.remoteAddress || 'unknown';
}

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
  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST']);
    return res.status(405).json({
      success: false,
      message: `Method ${req.method} Not Allowed`,
    });
  }

  const clientIp = getClientIp(req);
  if (isRateLimited(clientIp)) {
    res.setHeader('Retry-After', '600');
    return res.status(429).json({
      success: false,
      code: 'RATE_LIMITED',
      message: 'Too many requests submitted from this connection. Please wait a few minutes or contact our office directly on WhatsApp or phone.',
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
    // 1. Anti-spam honeypot & explicit consent verification
    if (data.website_url_check || data['form-bot-trap']) {
      console.warn('[Security] Bot submission rejected via honeypot.');
      return res.status(400).json({
        success: false,
        message: 'Spam submission detected and blocked.',
      });
    }

    if (data.consentGiven !== true) {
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

      if (email && !isValidEmail(email)) {
        return res.status(422).json({
          success: false,
          message: 'Please enter a valid email address or leave the optional email field blank.',
        });
      }
    }

    // 3. Build sanitized payload with non-PII tracking reference
    const leadPrefix =
      submissionType === 'flight'
        ? 'VC-FLT'
        : submissionType === 'business'
          ? 'VC-B2B'
          : submissionType === 'service' || submissionType === 'minimal'
            ? 'VC-SRV'
            : 'VC-LEAD';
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

    // 4. Support both documented webhook env vars (LEAD_WEBHOOK_URL and NOTIFICATION_WEBHOOK)
    const webhookUrl = (process.env.NOTIFICATION_WEBHOOK || process.env.LEAD_WEBHOOK_URL || '').trim();
    let webhookDelivered = false;
    let webhookAttempted = false;

    if (webhookUrl) {
      webhookAttempted = true;
      try {
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 8000);
        const webhookRes = await fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(sanitizedLead),
          signal: controller.signal,
        });
        clearTimeout(timeout);
        if (webhookRes.ok) {
          webhookDelivered = true;
        } else {
          console.error(`[Enquiry API] Webhook returned HTTP ${webhookRes.status} for ${leadId}.`);
        }
      } catch {
        console.error(`[Enquiry API] Webhook request failed for ${leadId}.`);
      }
    }

    // 5. Optional durable local disk fallback strictly in non-serverless local/self-hosted Node environments
    let persistedLocally = false;
    if (!process.env.VERCEL && !webhookDelivered) {
      try {
        const leadsFile = path.resolve('client-content/leads/enquiries.json');
        if (fs.existsSync(leadsFile)) {
          const currentLeads = JSON.parse(fs.readFileSync(leadsFile, 'utf8') || '[]');
          currentLeads.push(sanitizedLead);
          fs.writeFileSync(leadsFile, JSON.stringify(currentLeads, null, 2), 'utf8');
          persistedLocally = true;
        }
      } catch {
        console.warn(`[Enquiry API] Local lead persistence unavailable for ${leadId}.`);
      }
    }

    // 6. Fail cleanly rather than confirming delivery when no persistent sink accepted the enquiry
    if (webhookAttempted && !webhookDelivered) {
      return res.status(502).json({
        success: false,
        code: 'DELIVERY_FAILED',
        message: 'We could not deliver your request to the advisory desk right now. Your details have been kept on screen — please retry or message us on WhatsApp or phone.',
      });
    }

    if (!webhookDelivered && !persistedLocally) {
      console.error(`[Enquiry API] CRITICAL: Delivery sink unconfigured or unavailable in runtime for ${leadId}.`);
      return res.status(503).json({
        success: false,
        code: 'DELIVERY_NOT_CONFIGURED',
        message: 'Online enquiry forwarding is currently unavailable. Please contact our Hanumangarh office directly on WhatsApp (+91 96803 95539) or telephone.',
      });
    }

    console.log(`[Enquiry API] Delivered ${leadId} (${submissionType}, stage=${webhookDelivered ? 'webhook' : 'local'})`);

    return res.status(200).json({
      success: true,
      leadId,
      service: sanitizedLead.service,
      deliveryStage: webhookDelivered ? 'webhook_accepted' : 'local_disk_recorded',
      message: webhookDelivered
        ? 'Enquiry accepted and forwarded to the Visa Convention advisory desk.'
        : 'Enquiry recorded in local storage.',
    });
  } catch {
    console.error('[Enquiry API] Unexpected server error.');
    return res.status(500).json({
      success: false,
      message: 'Unable to process enquiry right now. Please try again or contact us directly.',
    });
  }
}
