/**
 * Visa Convention — Production Serverless Enquiry Endpoint
 * Compatible with Vercel Serverless Functions and Node.js runtimes.
 * Handles POST /api/enquiry submissions with input sanitization,
 * honeypot spam protection, per-IP in-memory rate limiting, webhook forwarding,
 * and fail-closed delivery verification (never confirms success if delivery fails).
 */

import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import {
  SERVICE_IDS,
  MINIMAL_ALLOWED_SERVICES,
  FLIGHT_ALLOWED_SERVICES,
  isCountryAllowedForService,
} from './enquiry-rules.js';
import {
  ACTIVE_INSTITUTIONS_BY_SLUG,
  INACTIVE_INSTITUTIONS_BY_SLUG,
} from './enquiry-institutions.js';

// Best-effort in-memory per-instance idempotency cache (15-minute TTL, bounded at 2,000 keys).
// Covers duplicate submits and network retries hitting the same warm runtime instance.
// The Idempotency-Key header is also forwarded downstream so a durable webhook sink/database
// can enforce cross-instance deduplication across serverless cold starts.
const IDEMPOTENCY_TTL_MS = 15 * 60 * 1000;
const IDEMPOTENCY_MAX_ENTRIES = 2000;
const IDEMPOTENCY_KEY_RE = /^[A-Za-z0-9_-]{16,128}$/;
const idempotencyStore = new Map();
const idempotencyInFlight = new Map();

function pruneIdempotencyStore(now) {
  if (idempotencyStore.size <= IDEMPOTENCY_MAX_ENTRIES) return;
  for (const [k, entry] of idempotencyStore.entries()) {
    if (!entry || now >= entry.expiresAt) idempotencyStore.delete(k);
  }
  while (idempotencyStore.size > IDEMPOTENCY_MAX_ENTRIES) {
    const oldestKey = idempotencyStore.keys().next().value;
    if (!oldestKey) break;
    idempotencyStore.delete(oldestKey);
  }
}

function hashPayloadForIdempotency(payload) {
  const canonical = JSON.stringify({
    submissionType: payload.submissionType,
    service: payload.service,
    fullName: payload.fullName,
    organizationName: payload.organizationName,
    contactPerson: payload.contactPerson,
    phone: payload.phone,
    email: payload.email,
    targetCountry: payload.targetCountry,
    targetUniversityId: payload.targetUniversityId,
    targetUniversity: payload.targetUniversity,
    targetCampus: payload.targetCampus,
    targetDegreeLevel: payload.targetDegreeLevel,
    occupation: payload.occupation,
    applicantCategory: payload.applicantCategory,
    proposedScope: payload.proposedScope,
    notes: payload.notes,
    departureCity: payload.departureCity,
    destinationCity: payload.destinationCity,
    departureDate: payload.departureDate,
    returnDate: payload.returnDate,
    tripType: payload.tripType,
    passengers: payload.passengers ?? null,
    travelClass: payload.travelClass,
    passengerCategory: payload.passengerCategory,
    specialNotes: payload.specialNotes,
  });
  return crypto.createHash('sha256').update(canonical).digest('hex');
}

export function __resetEnquiryCachesForTesting() {
  idempotencyStore.clear();
  idempotencyInFlight.clear();
  ipRequestLog.clear();
}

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

// Sanitize user inputs safely to prevent HTML/script injection and bound length
function sanitize(val, maxLen = 2000) {
  if (typeof val !== 'string') return '';
  return val
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '')
    .replace(/[<>]/g, '')
    .trim()
    .slice(0, maxLen);
}

function hasValidPhone(phone) {
  return typeof phone === 'string' && phone.replace(/[^0-9]/g, '').length >= 8 && phone.length <= 32;
}

function isValidEmail(email) {
  return typeof email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function sanitizeUniversityName(val) {
  return sanitize(val, 200)
    .replace(/\s*[-–—]*\s*virtual\s*class\s*\(.*?commission.*?\)/gi, '')
    .replace(/\s*[-–—]*\s*\(?\s*commission\s+(is|will be)\s+paid.*$/gi, '')
    .replace(/\s*[-–—]*\s*no commission.*$/gi, '')
    .replace(/\s*[-–—]*\s*follow on commission.*$/gi, '')
    .replace(/\s*[-–—]*\s*application should be sent to geebee only.*$/gi, '')
    .replace(/\s*\(to be checked[^)]*\)/gi, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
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

    // 2. Strict server-side field validation aligned with client forms & compatibility rules
    const ALLOWED_SUBMISSION_TYPES = new Set(['student', 'business', 'flight', 'service', 'minimal']);
    const submissionType = sanitize(data.submissionType, 32) || 'student';
    if (!ALLOWED_SUBMISSION_TYPES.has(submissionType)) {
      return res.status(422).json({
        success: false,
        code: 'INVALID_SUBMISSION_TYPE',
        message: 'Invalid enquiry type submitted.',
      });
    }

    const service = sanitize(data.service, 100);
    const targetCountry = sanitize(data.targetCountry, 80).toLowerCase();

    // 1b. Optional Idempotency-Key validation (header or JSON body)
    const rawHeaderKey = req?.headers?.['idempotency-key'] || req?.headers?.['Idempotency-Key'] || '';
    const rawIdempotencyKey = typeof rawHeaderKey === 'string' && rawHeaderKey.trim()
      ? rawHeaderKey.trim()
      : (typeof data.idempotencyKey === 'string' ? data.idempotencyKey.trim() : '');
    if (rawIdempotencyKey && !IDEMPOTENCY_KEY_RE.test(rawIdempotencyKey)) {
      return res.status(422).json({
        success: false,
        code: 'INVALID_IDEMPOTENCY_KEY',
        message: 'Invalid submission reference key. Please refresh the page and try again.',
      });
    }

    let resolvedUniversity = null;
    let resolvedCampus = '';
    const isStudySvc = ['study-visa', 'mbbs', 'phd'].includes(service);
    const rawUniSlug = isStudySvc
      ? sanitize(data.targetUniversityId, 120).toLowerCase().replace(/[^a-z0-9-]/g, '')
      : '';
    const rawCampus = sanitize(data.targetCampus, 100);
    const rawOccupation = service === 'work-visa' ? sanitize(data.occupation, 160) : '';
    const rawApplicantCategory = isStudySvc ? sanitize(data.applicantCategory, 100) : '';

    if (rawCampus && submissionType !== 'student') {
      return res.status(422).json({
        success: false,
        code: 'INCOMPATIBLE_CAMPUS',
        message: 'Campus selection is only valid for study enquiries.',
      });
    }
    if (rawCampus && !isStudySvc) {
      return res.status(422).json({
        success: false,
        code: 'INCOMPATIBLE_CAMPUS',
        message: 'Campus selection is not applicable to the selected service. Please clear the campus selection and try again.',
      });
    }

    if (submissionType === 'business') {
      const org = sanitize(data.organizationName, 160);
      const contact = sanitize(data.contactPerson, 120);
      const email = sanitize(data.email, 254);
      const phone = sanitize(data.phone, 32);

      if (service !== 'business-partnership') {
        return res.status(422).json({
          success: false,
          code: 'INVALID_SERVICE',
          message: 'Please select a valid business enquiry service.',
        });
      }
      if (!org || org.length < 2 || !contact || contact.length < 2 || !isValidEmail(email) || !hasValidPhone(phone)) {
        return res.status(422).json({
          success: false,
          message: 'Please provide organisation name, contact person, valid email address, and phone number.',
        });
      }
      if (targetCountry) {
        return res.status(422).json({
          success: false,
          code: 'INCOMPATIBLE_DESTINATION',
          message: 'Business enquiries do not accept a personal destination country.',
        });
      }
    } else if (submissionType === 'flight') {
      const name = sanitize(data.fullName, 120);
      const phone = sanitize(data.phone, 32);
      const email = sanitize(data.email, 254);
      const departureCity = sanitize(data.departureCity, 100);
      const destinationCity = sanitize(data.destinationCity, 100);
      const departureDate = sanitize(data.departureDate, 32);
      const tripType = sanitize(data.tripType, 24) || 'round-trip';

      if (!FLIGHT_ALLOWED_SERVICES.has(service)) {
        return res.status(422).json({
          success: false,
          code: 'INVALID_SERVICE',
          message: 'Please select a valid flight assistance service.',
        });
      }

      if (!name || name.length < 2 || !hasValidPhone(phone) || !departureCity || !destinationCity || !departureDate) {
        return res.status(422).json({
          success: false,
          message: 'Missing or invalid flight booking fields (name, valid phone, service, origin, destination, departure date).',
        });
      }

      if (email && !isValidEmail(email)) {
        return res.status(422).json({
          success: false,
          message: 'Please enter a valid email address or leave the optional email field blank.',
        });
      }

      if (tripType === 'round-trip' && data.returnDate) {
        const depStr = sanitize(departureDate, 10);
        const retStr = sanitize(data.returnDate, 10);
        if (/^\d{4}-\d{2}-\d{2}$/.test(depStr) && /^\d{4}-\d{2}-\d{2}$/.test(retStr) && retStr < depStr) {
          return res.status(422).json({
            success: false,
            message: 'Return date cannot be earlier than departure date.',
          });
        }
      }
      if (departureCity.toLowerCase() === destinationCity.toLowerCase()) {
        return res.status(422).json({
          success: false,
          message: 'Departure and destination locations must be different.',
        });
      }
      if (!/^\d{4}-\d{2}-\d{2}$/.test(departureDate)) {
        return res.status(422).json({
          success: false,
          message: 'Please enter a valid departure date.',
        });
      }
      if (data.passengers !== undefined && data.passengers !== '') {
        const pax = Number(data.passengers);
        if (!Number.isInteger(pax) || pax < 1 || pax > 9) {
          return res.status(422).json({
            success: false,
            message: 'Number of passengers must be between 1 and 9.',
          });
        }
      }
    } else if (submissionType === 'service' || submissionType === 'minimal') {
      const name = sanitize(data.fullName, 120);
      const phone = sanitize(data.phone, 32);

      if (!name || name.length < 2 || !hasValidPhone(phone) || !service || !MINIMAL_ALLOWED_SERVICES.has(service)) {
        return res.status(422).json({
          success: false,
          code: 'INVALID_SERVICE',
          message: 'Please provide your full name, a valid phone number, and an approved service.',
        });
      }

      if (data.departureDate && data.returnDate) {
        const depTime = new Date(sanitize(data.departureDate, 32)).getTime();
        const retTime = new Date(sanitize(data.returnDate, 32)).getTime();
        if (Number.isFinite(depTime) && Number.isFinite(retTime) && retTime < depTime) {
          return res.status(422).json({
            success: false,
            message: 'Return date cannot be earlier than departure date.',
          });
        }
      }
      if (data.passengers !== undefined && data.passengers !== '') {
        const pax = Number(data.passengers);
        if (!Number.isInteger(pax) || pax < 1 || pax > 9) {
          return res.status(422).json({
            success: false,
            message: 'Number of passengers must be between 1 and 9.',
          });
        }
      }
    } else {
      const name = sanitize(data.fullName, 120);
      const phone = sanitize(data.phone, 32);
      const email = sanitize(data.email, 254);

      if (!SERVICE_IDS.includes(service) || service === 'business-partnership') {
        return res.status(422).json({
          success: false,
          code: 'INVALID_SERVICE',
          message: 'Please select an approved service category.',
        });
      }

      if (!name || name.length < 2 || !hasValidPhone(phone)) {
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

      if (targetCountry && !isCountryAllowedForService(service, targetCountry)) {
        return res.status(422).json({
          success: false,
          code: 'INCOMPATIBLE_DESTINATION',
          message: 'The selected destination is not available for this service. Please choose a listed destination or Other Destination.',
        });
      }

      if (rawUniSlug) {
        if (Object.prototype.hasOwnProperty.call(INACTIVE_INSTITUTIONS_BY_SLUG, rawUniSlug)) {
          const inactive = INACTIVE_INSTITUTIONS_BY_SLUG[rawUniSlug];
          return res.status(422).json({
            success: false,
            code: 'INACTIVE_INSTITUTION',
            ...(inactive?.successorSlug ? { successorSlug: inactive.successorSlug } : {}),
            message: 'This institution is not currently available for new enquiries. Please select an active institution or submit a general enquiry without an institution selected.',
          });
        }
        const activeMatch = Object.prototype.hasOwnProperty.call(ACTIVE_INSTITUTIONS_BY_SLUG, rawUniSlug)
          ? ACTIVE_INSTITUTIONS_BY_SLUG[rawUniSlug]
          : null;
        if (!activeMatch) {
          return res.status(422).json({
            success: false,
            code: 'UNKNOWN_INSTITUTION',
            message: 'We could not verify the selected institution in our active directory. Please re-select it from the directory or clear the selection.',
          });
        }
        if (targetCountry && targetCountry !== activeMatch.countrySlug) {
          return res.status(422).json({
            success: false,
            code: 'INSTITUTION_COUNTRY_MISMATCH',
            message: 'The selected institution does not match the selected destination country. Please re-select your destination and institution.',
          });
        }
        resolvedUniversity = activeMatch;
        if (rawCampus) {
          const validCampuses = Array.isArray(activeMatch.campuses) ? activeMatch.campuses : [];
          const campusMatch = validCampuses.find((c) => c.toLowerCase() === rawCampus.toLowerCase());
          if (!campusMatch) {
            return res.status(422).json({
              success: false,
              code: 'INVALID_CAMPUS',
              ...(validCampuses.length > 0 ? { allowedCampuses: validCampuses } : {}),
              message: validCampuses.length > 0
                ? `The selected campus does not belong to ${activeMatch.name}. Valid campuses: ${validCampuses.join(', ')}.`
                : `No verified campus list is recorded for ${activeMatch.name}. Please submit without a specific campus selected.`,
            });
          }
          resolvedCampus = campusMatch;
        }
      } else if (rawCampus) {
        return res.status(422).json({
          success: false,
          code: 'CAMPUS_REQUIRES_INSTITUTION',
          message: 'Please select an active institution for the chosen campus, or clear the campus selection.',
        });
      }
    }

    // 3. Build sanitized payload with collision-resistant backend-generated reference
    const leadPrefix =
      submissionType === 'flight'
        ? 'VC-FLT'
        : submissionType === 'business'
          ? 'VC-B2B'
          : submissionType === 'service' || submissionType === 'minimal'
            ? 'VC-SRV'
            : 'VC-LEAD';
    const uniqueToken = crypto.randomUUID().replace(/-/g, '').slice(0, 8).toUpperCase();
    const leadId = `${leadPrefix}-${uniqueToken}`;
    const timestamp = new Date().toISOString();

    const customerNotes = sanitize(data.notes) || sanitize(data.message);
    const contextParts = [];
    if (service) contextParts.push(`Service: ${service}`);
    const resolvedCountry = submissionType === 'business'
      ? ''
      : (resolvedUniversity ? resolvedUniversity.countrySlug : targetCountry);
    if (resolvedCountry) contextParts.push(`Country: ${resolvedCountry}`);
    const resolvedUniName = isStudySvc
      ? (resolvedUniversity ? resolvedUniversity.name : sanitizeUniversityName(data.targetUniversity))
      : '';
    if (resolvedUniName) contextParts.push(`Institution: ${resolvedUniName}`);
    if (isStudySvc && resolvedCampus) contextParts.push(`Campus: ${resolvedCampus}`);
    const resolvedDegree = isStudySvc ? sanitize(data.targetDegreeLevel, 64) : '';
    if (resolvedDegree) contextParts.push(`Degree Level: ${resolvedDegree}`);
    if (rawOccupation) contextParts.push(`Occupation: ${rawOccupation}`);
    if (rawApplicantCategory) contextParts.push(`Applicant Category: ${rawApplicantCategory}`);
    const contextSummary = contextParts.join(' | ');
    const composedMessage = contextSummary
      ? (customerNotes ? `[${contextSummary}]\n\n${customerNotes}` : `[${contextSummary}]`)
      : customerNotes;

    const sanitizedLead = {
      leadId,
      submissionType,
      service,
      fullName: submissionType === 'business' ? '' : sanitize(data.fullName, 120),
      organizationName: submissionType === 'business' ? sanitize(data.organizationName, 160) : '',
      contactPerson: submissionType === 'business' ? sanitize(data.contactPerson, 120) : '',
      phone: sanitize(data.phone, 32),
      email: sanitize(data.email, 254),
      targetCountry: resolvedCountry,
      targetUniversityId: isStudySvc ? (resolvedUniversity ? rawUniSlug : '') : '',
      targetUniversity: resolvedUniName,
      targetCampus: isStudySvc ? resolvedCampus : '',
      targetDegreeLevel: resolvedDegree,
      occupation: rawOccupation,
      applicantCategory: rawApplicantCategory,
      proposedScope: submissionType === 'business' ? sanitize(data.proposedScope, 2000) : '',
      notes: customerNotes,
      message: customerNotes,
      contextSummary,
      composedMessage,
      departureCity: (submissionType === 'flight' || submissionType === 'service' || submissionType === 'minimal') ? sanitize(data.departureCity, 100) : '',
      destinationCity: (submissionType === 'flight' || submissionType === 'service' || submissionType === 'minimal') ? sanitize(data.destinationCity, 100) : '',
      departureDate: (submissionType === 'flight' || submissionType === 'service' || submissionType === 'minimal') ? sanitize(data.departureDate, 32) : '',
      returnDate: (submissionType === 'flight' || submissionType === 'service' || submissionType === 'minimal') ? sanitize(data.returnDate, 32) : '',
      tripType: submissionType === 'flight' ? sanitize(data.tripType, 24) : '',
      passengers: (submissionType === 'flight' || submissionType === 'service' || submissionType === 'minimal') && data.passengers !== undefined && data.passengers !== ''
        ? Math.min(Math.max(parseInt(data.passengers, 10) || 1, 1), 9)
        : undefined,
      travelClass: submissionType === 'flight' ? sanitize(data.travelClass, 32) : '',
      passengerCategory: submissionType === 'flight' ? sanitize(data.passengerCategory, 32) : '',
      specialNotes: submissionType === 'flight' ? sanitize(data.specialNotes, 2000) : '',
      ...(rawIdempotencyKey ? { idempotencyKey: rawIdempotencyKey } : {}),
      receivedAt: timestamp,
    };

    // 3b. Deduplicate retries / concurrent duplicates sharing the same Idempotency-Key
    const payloadHash = rawIdempotencyKey ? hashPayloadForIdempotency(sanitizedLead) : '';
    const nowMs = Date.now();
    if (rawIdempotencyKey) {
      const existing = idempotencyStore.get(rawIdempotencyKey);
      if (existing && nowMs < existing.expiresAt) {
        if (existing.payloadHash !== payloadHash) {
          return res.status(409).json({
            success: false,
            code: 'IDEMPOTENCY_KEY_REUSED',
            message: 'This submission reference was already used for a different enquiry. Please refresh and submit again.',
          });
        }
        return res.status(200).json({ ...existing.body, deduplicated: true });
      }
      if (existing) idempotencyStore.delete(rawIdempotencyKey);

      const inFlight = idempotencyInFlight.get(rawIdempotencyKey);
      if (inFlight) {
        if (inFlight.payloadHash !== payloadHash) {
          return res.status(409).json({
            success: false,
            code: 'IDEMPOTENCY_KEY_REUSED',
            message: 'This submission reference is already in progress for a different enquiry.',
          });
        }
        const sharedResult = await inFlight.promise;
        return res.status(sharedResult.status).json(
          sharedResult.status === 200
            ? { ...sharedResult.body, deduplicated: true }
            : sharedResult.body
        );
      }
    }

    // 4. Forward to webhook (with Idempotency-Key header for durable cross-instance deduplication)
    const executeDelivery = async () => {
      const webhookUrl = (process.env.NOTIFICATION_WEBHOOK || process.env.LEAD_WEBHOOK_URL || '').trim();
      let webhookDelivered = false;
      let webhookAttempted = false;
      let finalLeadId = leadId;
      let upstreamDeduplicated = false;

      if (webhookUrl) {
        webhookAttempted = true;
        try {
          const controller = new AbortController();
          const timeout = setTimeout(() => controller.abort(), 8000);
          const webhookHeaders = { 'Content-Type': 'application/json' };
          if (rawIdempotencyKey) webhookHeaders['Idempotency-Key'] = rawIdempotencyKey;
          const webhookRes = await fetch(webhookUrl, {
            method: 'POST',
            headers: webhookHeaders,
            body: JSON.stringify(sanitizedLead),
            signal: controller.signal,
          });
          clearTimeout(timeout);
          if (webhookRes.ok) {
            webhookDelivered = true;
            try {
              const ct = String(webhookRes.headers?.get?.('content-type') || '');
              if (ct.includes('application/json')) {
                const ack = await webhookRes.json();
                const upstreamLeadId = typeof ack?.storedLeadId === 'string'
                  ? ack.storedLeadId.trim()
                  : (typeof ack?.leadId === 'string' ? ack.leadId.trim() : '');
                if (/^VC-(?:LEAD|FLT|B2B|SRV)-[A-Z0-9]{6,16}$/.test(upstreamLeadId)) {
                  finalLeadId = upstreamLeadId;
                }
                if (ack?.deduplicatedAtReceiver === true || ack?.deduplicated === true) {
                  upstreamDeduplicated = true;
                }
              }
            } catch {
              // Empty or non-JSON 2xx acknowledgement is fully valid
            }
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
        return {
          status: 502,
          body: {
            success: false,
            code: 'DELIVERY_FAILED',
            deliveryStatus: 'delivery_failed',
            message: 'We couldn’t send your enquiry right now. Your details are still on screen — please try again or contact us by phone or WhatsApp.',
          },
        };
      }

      if (!webhookDelivered && !persistedLocally) {
        console.error(`[Enquiry API] CRITICAL: Delivery sink unconfigured or unavailable in runtime for ${leadId}.`);
        return {
          status: 503,
          body: {
            success: false,
            code: 'DELIVERY_NOT_CONFIGURED',
            deliveryStatus: 'delivery_unconfigured',
            message: 'Online enquiry forwarding is currently unavailable. Please contact our Hanumangarh office directly on WhatsApp (+91 96803 95539) or telephone.',
          },
        };
      }

      console.log(`[Enquiry API] Accepted ${finalLeadId} (${submissionType}, stage=${webhookDelivered ? 'webhook' : 'local'})`);
      const body = {
        success: true,
        leadId: finalLeadId,
        service: sanitizedLead.service,
        deliveryStage: webhookDelivered ? 'webhook_accepted' : 'local_disk_recorded',
        deliveryStatus: webhookDelivered ? 'accepted_forwarded' : 'local_recorded',
        ...(upstreamDeduplicated ? { deduplicated: true } : {}),
        message: webhookDelivered
          ? 'Your enquiry has been accepted and forwarded to the Visa Convention team.'
          : 'Your enquiry has been recorded in local storage.',
      };
      if (rawIdempotencyKey) {
        idempotencyStore.set(rawIdempotencyKey, {
          payloadHash,
          body,
          expiresAt: Date.now() + IDEMPOTENCY_TTL_MS,
        });
        pruneIdempotencyStore(Date.now());
      }
      return { status: 200, body };
    };

    let deliveryResult;
    if (rawIdempotencyKey) {
      const promise = executeDelivery();
      idempotencyInFlight.set(rawIdempotencyKey, { payloadHash, promise });
      try {
        deliveryResult = await promise;
      } finally {
        idempotencyInFlight.delete(rawIdempotencyKey);
      }
    } else {
      deliveryResult = await executeDelivery();
    }

    return res.status(deliveryResult.status).json(deliveryResult.body);
  } catch {
    console.error('[Enquiry API] Unexpected server error.');
    return res.status(500).json({
      success: false,
      message: 'Unable to process enquiry right now. Please try again or contact us directly.',
    });
  }
}
