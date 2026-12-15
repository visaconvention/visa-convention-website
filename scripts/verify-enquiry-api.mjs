/**
 * Controlled local loopback regression tests for api/enquiry.js.
 * Zero external requests, zero production inbox contact, synthetic data only.
 */
import http from 'node:http';
import assert from 'node:assert/strict';
import handler, { __resetEnquiryCachesForTesting } from '../api/enquiry.js';

let passed = 0;
function check(label, cond, detail = '') {
  if (!cond) {
    console.error(`FAIL: ${label}${detail ? ` (${detail})` : ''}`);
    process.exitCode = 1;
    throw new Error(`Assertion failed: ${label}`);
  }
  console.log(`PASS: ${label}${detail ? ` (${detail})` : ''}`);
  passed++;
}

function makeMockRes() {
  const headers = {};
  let statusCode = 200;
  let body = null;
  return {
    setHeader(k, v) { headers[k.toLowerCase()] = v; },
    status(code) { statusCode = code; return this; },
    json(obj) { body = obj; return this; },
    get statusCode() { return statusCode; },
    get body() { return body; },
    get headers() { return headers; },
  };
}

let ipCounter = 1;
async function invoke(body, extraHeaders = {}, overrideIp) {
  const req = {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-forwarded-for': overrideIp || `203.0.113.${(ipCounter++ % 250) + 1}`,
      ...extraHeaders,
    },
    body,
    socket: { remoteAddress: '127.0.0.1' },
  };
  const res = makeMockRes();
  await handler(req, res);
  return res;
}

const origVercel = process.env.VERCEL;
const origWebhook = process.env.NOTIFICATION_WEBHOOK;
const origLeadWebhook = process.env.LEAD_WEBHOOK_URL;

process.env.VERCEL = '1';
delete process.env.LEAD_WEBHOOK_URL;

const received = [];
let nextWebhookStatus = 204;
let nextWebhookDelayMs = 0;

const server = http.createServer((req, res) => {
  const chunks = [];
  req.on('data', (c) => chunks.push(c));
  req.on('end', () => {
    const raw = Buffer.concat(chunks).toString('utf8');
    received.push({
      headers: req.headers,
      body: raw ? JSON.parse(raw) : null,
    });
    const send = () => {
      res.statusCode = nextWebhookStatus;
      res.end(nextWebhookStatus === 204 ? '' : 'status-' + nextWebhookStatus);
    };
    if (nextWebhookDelayMs > 0) setTimeout(send, nextWebhookDelayMs);
    else send();
  });
});

await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const port = server.address().port;
const loopbackUrl = `http://127.0.0.1:${port}/webhook`;

try {
  // 1. No receiver -> 503
  delete process.env.NOTIFICATION_WEBHOOK;
  __resetEnquiryCachesForTesting();
  let r = await invoke({ submissionType: 'student', service: 'study-visa', fullName: 'Test User', phone: '+919999999999', consentGiven: true });
  check('No receiver returns 503', r.statusCode === 503 && r.body?.code === 'DELIVERY_NOT_CONFIGURED');

  // 2. Missing consent -> 422 and zero forwards
  process.env.NOTIFICATION_WEBHOOK = loopbackUrl;
  received.length = 0;
  r = await invoke({ submissionType: 'student', service: 'study-visa', fullName: 'Test User', phone: '+919999999999', consentGiven: false });
  check('Missing consent returns 422 with zero forwards', r.statusCode === 422 && received.length === 0);

  // 3. Receiver 401 and 500 -> 502 (and NOT cached in idempotency store!)
  nextWebhookStatus = 401;
  r = await invoke(
    { submissionType: 'student', service: 'study-visa', fullName: 'Retry User', phone: '+919888888888', targetCountry: 'usa', consentGiven: true },
    { 'idempotency-key': 'retry-test-key-0001' }
  );
  check('Receiver 401 returns 502', r.statusCode === 502 && r.body?.code === 'DELIVERY_FAILED');

  nextWebhookStatus = 500;
  r = await invoke(
    { submissionType: 'student', service: 'study-visa', fullName: 'Retry User', phone: '+919888888888', targetCountry: 'usa', consentGiven: true },
    { 'idempotency-key': 'retry-test-key-0001' }
  );
  check('Receiver 500 returns 502 and failed key not poisoned', r.statusCode === 502 && r.body?.code === 'DELIVERY_FAILED');

  // 4. Retry after transient 502 with same key succeeds (204 -> 200) and forwards Idempotency-Key
  nextWebhookStatus = 204;
  received.length = 0;
  r = await invoke(
    { submissionType: 'student', service: 'study-visa', fullName: 'Retry User', phone: '+919888888888', targetCountry: 'usa', consentGiven: true },
    { 'idempotency-key': 'retry-test-key-0001' }
  );
  check('Retry with same key after 502 succeeds (204 -> 200)', r.statusCode === 200 && r.body?.success === true && received.length === 1);
  check('Idempotency-Key forwarded to webhook header & body', received[0].headers['idempotency-key'] === 'retry-test-key-0001' && received[0].body.idempotencyKey === 'retry-test-key-0001');
  const firstLeadId = r.body.leadId;

  // 5. Duplicate sequential request with same Idempotency-Key -> 1 total forward, same leadId, deduplicated=true
  r = await invoke(
    { submissionType: 'student', service: 'study-visa', fullName: 'Retry User', phone: '+919888888888', targetCountry: 'usa', consentGiven: true },
    { 'idempotency-key': 'retry-test-key-0001' }
  );
  check('Duplicate identical request deduplicated (no 2nd forward)', r.statusCode === 200 && r.body.leadId === firstLeadId && r.body.deduplicated === true && received.length === 1);

  // 6. Reusing same Idempotency-Key with different payload -> 409
  r = await invoke(
    { submissionType: 'student', service: 'study-visa', fullName: 'Different User', phone: '+919777777777', targetCountry: 'canada', consentGiven: true },
    { 'idempotency-key': 'retry-test-key-0001' }
  );
  check('Reused Idempotency-Key with different payload returns 409', r.statusCode === 409 && r.body?.code === 'IDEMPOTENCY_KEY_REUSED' && received.length === 1);

  // 7. Concurrent identical requests with same Idempotency-Key -> 1 forward, identical leadId
  received.length = 0;
  nextWebhookDelayMs = 80;
  const payloadConc = { submissionType: 'student', service: 'study-visa', fullName: 'Conc User', phone: '+919666666666', targetCountry: 'canada', consentGiven: true, idempotencyKey: 'concurrent-key-0002' };
  const [rc1, rc2] = await Promise.all([invoke(payloadConc), invoke(payloadConc)]);
  nextWebhookDelayMs = 0;
  check('Concurrent duplicate requests forward once with same leadId', rc1.statusCode === 200 && rc2.statusCode === 200 && rc1.body.leadId === rc2.body.leadId && received.length === 1);

  // 8. Invalid Idempotency-Key format -> 422
  r = await invoke(
    { submissionType: 'student', service: 'study-visa', fullName: 'Test User', phone: '+919999999999', consentGiven: true },
    { 'idempotency-key': 'bad key!' }
  );
  check('Invalid Idempotency-Key format rejected with 422', r.statusCode === 422 && r.body?.code === 'INVALID_IDEMPOTENCY_KEY');

  // 9. Country-university mismatch -> 422, zero forwards
  received.length = 0;
  r = await invoke({
    submissionType: 'student', service: 'study-visa', fullName: 'Test User', phone: '+919999999999',
    targetCountry: 'canada', targetUniversityId: 'northeastern-university-usa', targetUniversity: 'Northeastern University',
    consentGiven: true,
  });
  check('Mismatch canada + northeastern-university-usa rejected with 422', r.statusCode === 422 && r.body?.code === 'INSTITUTION_COUNTRY_MISMATCH' && received.length === 0);

  // 10. Archived & held priority records -> 422 INACTIVE_INSTITUTION, zero forwards
  for (const slug of [
    'fontbonne-university',
    'iowa-wesleyan-university',
    'brescia-university-college',
    'parkland-college',
    'cumberland-college-saskatchewan',
    'pacific-link-college',
    'international-european-university',
    'manitoba-institute-of-trades-and-technology-mitt',
    'academic-english-undergraduate',
    'omnes-education-ium',
    'te-pukenga-nzist',
    'queens-college',
    'loyalist-college-toronto',
    'st-clair-college-ace-acumen-academy-toronto',
    'cambridge-education-group-ceg-oncampus-usa',
  ]) {
    r = await invoke({
      submissionType: 'student', service: 'study-visa', fullName: 'Test User', phone: '+919999999999',
      targetUniversityId: slug, consentGiven: true,
    });
    check(`Inactive slug "${slug}" rejected with 422`, r.statusCode === 422 && r.body?.code === 'INACTIVE_INSTITUTION' && received.length === 0);
  }

  // 11. Unknown institution slug -> 422 UNKNOWN_INSTITUTION
  r = await invoke({
    submissionType: 'student', service: 'study-visa', fullName: 'Test User', phone: '+919999999999',
    targetCountry: 'usa', targetUniversityId: 'non-existent-fake-uni-xyz', consentGiven: true,
  });
  check('Unknown institution slug rejected with 422', r.statusCode === 422 && r.body?.code === 'UNKNOWN_INSTITUTION' && received.length === 0);

  // 12. Valid matching institution & missing-country normalization
  received.length = 0;
  r = await invoke({
    submissionType: 'student', service: 'study-visa', fullName: 'Test User', phone: '+919999999999',
    targetCountry: 'usa', targetUniversityId: 'northeastern-university-usa', targetUniversity: 'forged name',
    consentGiven: true,
  });
  check('Valid usa + northeastern-university-usa accepted with canonical name', r.statusCode === 200 && received.length === 1 && received[0].body.targetUniversity === 'Northeastern University' && received[0].body.targetCountry === 'usa');

  r = await invoke({
    submissionType: 'student', service: 'study-visa', fullName: 'Test User', phone: '+919999999999',
    targetUniversityId: 'suncrest-college', consentGiven: true,
  });
  check('Valid suncrest-college without country auto-resolves canonical Canada', r.statusCode === 200 && received.length === 2 && received[1].body.targetCountry === 'canada' && received[1].body.targetUniversity === 'Suncrest College');

  // 13. Free-text university (no slug) and generic enquiries remain accepted
  r = await invoke({
    submissionType: 'student', service: 'study-visa', fullName: 'Test User', phone: '+919999999999',
    targetCountry: 'canada', targetUniversity: 'Unlisted Custom College', consentGiven: true,
  });
  check('Free-text university without slug accepted', r.statusCode === 200 && received.length === 3 && received[2].body.targetUniversity === 'Unlisted Custom College');

  r = await invoke({
    submissionType: 'student', service: 'study-visa', fullName: 'Test User', phone: '+919999999999',
    consentGiven: true,
  });
  check('Generic study enquiry accepted', r.statusCode === 200 && received.length === 4);

  // 14. Structured campus validation (authoritative server-side checks)
  received.length = 0;
  r = await invoke({
    submissionType: 'student', service: 'study-visa', fullName: 'Campus Valid', phone: '+919999999999',
    targetCountry: 'canada', targetUniversityId: 'niagara-college', targetCampus: 'Welland',
    notes: 'Interested in autumn intake.', consentGiven: true,
  });
  check('Valid Niagara College + Canada + Welland accepted with clean notes & composedMessage',
    r.statusCode === 200 &&
    received.length === 1 &&
    received[0].body.targetCampus === 'Welland' &&
    received[0].body.notes === 'Interested in autumn intake.' &&
    /Campus: Welland/.test(received[0].body.composedMessage)
  );

  r = await invoke({
    submissionType: 'student', service: 'study-visa', fullName: 'Campus Valid 2', phone: '+919999999999',
    targetCountry: 'canada', targetUniversityId: 'niagara-college', targetCampus: 'niagara-on-the-lake',
    consentGiven: true,
  });
  check('Valid Niagara College + Canada + Niagara-on-the-Lake canonicalized',
    r.statusCode === 200 && received.length === 2 && received[1].body.targetCampus === 'Niagara-on-the-Lake'
  );

  r = await invoke({
    submissionType: 'student', service: 'study-visa', fullName: 'Campus Valid 3', phone: '+919999999999',
    targetCountry: 'canada', targetUniversityId: 'niagara-college',
    consentGiven: true,
  });
  check('Valid Niagara College without campus still accepted',
    r.statusCode === 200 && received.length === 3 && received[2].body.targetCampus === ''
  );

  received.length = 0;
  r = await invoke({
    submissionType: 'student', service: 'study-visa', fullName: 'Mismatch', phone: '+919999999999',
    targetCountry: 'usa', targetUniversityId: 'niagara-college', targetCampus: 'Welland',
    consentGiven: true,
  });
  check('Invalid Niagara College + United States + Welland rejected with 422',
    r.statusCode === 422 && r.body?.code === 'INSTITUTION_COUNTRY_MISMATCH' && received.length === 0
  );

  r = await invoke({
    submissionType: 'student', service: 'study-visa', fullName: 'Mismatch', phone: '+919999999999',
    targetCountry: 'canada', targetUniversityId: 'niagara-college', targetCampus: 'Vilnius',
    consentGiven: true,
  });
  check('Invalid Niagara College + Canada + Vilnius rejected with 422',
    r.statusCode === 422 && r.body?.code === 'INVALID_CAMPUS' && received.length === 0
  );

  r = await invoke({
    submissionType: 'student', service: 'study-visa', fullName: 'Mismatch', phone: '+919999999999',
    targetCountry: 'lithuania', targetUniversityId: 'smk-college-of-applied-sciences', targetCampus: 'Welland',
    consentGiven: true,
  });
  check('Invalid SMK + Lithuania + Welland rejected with 422',
    r.statusCode === 422 && r.body?.code === 'INVALID_CAMPUS' && received.length === 0
  );

  r = await invoke({
    submissionType: 'student', service: 'study-visa', fullName: 'Valid SMK', phone: '+919999999999',
    targetCountry: 'lithuania', targetUniversityId: 'smk-college-of-applied-sciences', targetCampus: 'Klaipėda',
    consentGiven: true,
  });
  check('Valid SMK + Lithuania + Klaipėda accepted',
    r.statusCode === 200 && received.length === 1 && received[0].body.targetCampus === 'Klaipėda'
  );

  r = await invoke({
    submissionType: 'student', service: 'study-visa', fullName: 'Valid MRU', phone: '+919999999999',
    targetCountry: 'lithuania', targetUniversityId: 'mykolas-romeris-university', targetCampus: 'Kaunas',
    consentGiven: true,
  });
  check('Valid MRU + Lithuania + Kaunas accepted',
    r.statusCode === 200 && received.length === 2 && received[1].body.targetCampus === 'Kaunas'
  );

  r = await invoke({
    submissionType: 'student', service: 'study-visa', fullName: 'Valid GPC', phone: '+919999999999',
    targetCountry: 'canada', targetUniversityId: 'great-plains-college', targetCampus: 'Kindersley',
    consentGiven: true,
  });
  check('Valid Great Plains College + Canada + Kindersley accepted',
    r.statusCode === 200 && received.length === 3 && received[2].body.targetCampus === 'Kindersley'
  );

  r = await invoke({
    submissionType: 'student', service: 'study-visa', fullName: 'Bad GPC', phone: '+919999999999',
    targetCountry: 'canada', targetUniversityId: 'great-plains-college', targetCampus: 'Macklin',
    consentGiven: true,
  });
  check('Invalid Great Plains College + Macklin rejected with 422',
    r.statusCode === 422 && r.body?.code === 'INVALID_CAMPUS' && received.length === 3
  );

  r = await invoke({
    submissionType: 'student', service: 'tourist-visa', fullName: 'Wrong Service', phone: '+919999999999',
    targetCountry: 'canada', targetCampus: 'Welland', consentGiven: true,
  });
  check('Tourist Visa with targetCampus rejected with 422 INCOMPATIBLE_CAMPUS',
    r.statusCode === 422 && r.body?.code === 'INCOMPATIBLE_CAMPUS' && received.length === 3
  );

  r = await invoke({
    submissionType: 'student', service: 'study-visa', fullName: 'No Uni', phone: '+919999999999',
    targetCountry: 'canada', targetCampus: 'Welland', consentGiven: true,
  });
  check('Campus without targetUniversityId rejected with 422 CAMPUS_REQUIRES_INSTITUTION',
    r.statusCode === 422 && r.body?.code === 'CAMPUS_REQUIRES_INSTITUTION' && received.length === 3
  );

  r = await invoke({
    submissionType: 'student', service: 'study-visa', fullName: 'Campus Idem', phone: '+919999999999',
    targetCountry: 'canada', targetUniversityId: 'niagara-college', targetCampus: 'Welland',
    consentGiven: true, idempotencyKey: 'campus-idem-key-0004',
  });
  const rDiffCampus = await invoke({
    submissionType: 'student', service: 'study-visa', fullName: 'Campus Idem', phone: '+919999999999',
    targetCountry: 'canada', targetUniversityId: 'niagara-college', targetCampus: 'Niagara-on-the-Lake',
    consentGiven: true, idempotencyKey: 'campus-idem-key-0004',
  });
  check('Reused Idempotency-Key with different campus returns 409',
    r.statusCode === 200 && rDiffCampus.statusCode === 409 && rDiffCampus.body?.code === 'IDEMPOTENCY_KEY_REUSED'
  );

  r = await invoke({
    submissionType: 'student', service: 'work-visa', fullName: 'Work User', phone: '+919999999999',
    targetCountry: 'poland', occupation: 'Welding Technician', notes: 'Have experience certificate.', consentGiven: true,
  });
  check('Structured work-visa occupation preserved separately from notes',
    r.statusCode === 200 && received.at(-1).body.occupation === 'Welding Technician' && received.at(-1).body.notes === 'Have experience certificate.' && /Occupation: Welding Technician/.test(received.at(-1).body.composedMessage)
  );

  // 15. Flight & Minimal forms support idempotency too
  received.length = 0;
  const flt = {
    submissionType: 'flight', service: 'reservation-hold', tripType: 'one-way',
    departureCity: 'Delhi', destinationCity: 'Toronto', departureDate: '2026-12-20',
    passengers: 1, fullName: 'Test Flyer', phone: '+919555555555', consentGiven: true,
    idempotencyKey: 'flight-idem-key-0003',
  };
  const rf1 = await invoke(flt);
  const rf2 = await invoke(flt);
  assert.equal(rf1.body.leadId, rf2.body.leadId);
  check('Flight form retry deduplicated (1 forward)', rf1.statusCode === 200 && rf2.statusCode === 200 && rf2.body.deduplicated === true && received.length === 1);

  console.log(`\nALL ${passed} ENQUIRY API REGRESSION TESTS PASSED.`);
} finally {
  server.close();
  if (origVercel === undefined) delete process.env.VERCEL; else process.env.VERCEL = origVercel;
  if (origWebhook === undefined) delete process.env.NOTIFICATION_WEBHOOK; else process.env.NOTIFICATION_WEBHOOK = origWebhook;
  if (origLeadWebhook === undefined) delete process.env.LEAD_WEBHOOK_URL; else process.env.LEAD_WEBHOOK_URL = origLeadWebhook;
}
