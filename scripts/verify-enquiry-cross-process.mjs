/**
 * Cross-process enquiry idempotency test (simulates two separate serverless instances
 * sharing a single durable downstream receiver that enforces atomic Idempotency-Key dedup).
 *
 * Also simulates TEST G: downstream accepts and stores the lead, connection drops / response
 * is lost before caller confirms, then retry hits a DIFFERENT worker process with the same
 * Idempotency-Key -> downstream returns the original stored leadId without creating a duplicate.
 *
 * Zero external network, zero live inbox/WhatsApp contact.
 */
import http from 'node:http';
import { spawn } from 'node:child_process';
import path from 'node:path';
import assert from 'node:assert/strict';

const workerScript = `
import handler from ${JSON.stringify(new URL('../api/enquiry.js', import.meta.url).href)};
const chunks = [];
process.stdin.on('data', (c) => chunks.push(c));
process.stdin.on('end', async () => {
  const { body, headers } = JSON.parse(Buffer.concat(chunks).toString('utf8'));
  const res = {
    statusCode: 200,
    headers: {},
    body: null,
    setHeader(k, v) { this.headers[k.toLowerCase()] = v; },
    status(code) { this.statusCode = code; return this; },
    json(obj) { this.body = obj; return this; },
  };
  await handler({ method: 'POST', headers, body, socket: { remoteAddress: '127.0.0.1' } }, res);
  process.stdout.write('\\n__VC_RES__:' + JSON.stringify({ statusCode: res.statusCode, body: res.body }) + '\\n');
});
`;

function runInFreshProcess(payload, headers, env) {
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, ['--input-type=module', '-e', workerScript], {
      cwd: path.resolve('.'),
      env: { ...process.env, ...env },
      stdio: ['pipe', 'pipe', 'pipe'],
    });
    let out = '';
    let err = '';
    child.stdout.on('data', (d) => { out += d.toString(); });
    child.stderr.on('data', (d) => { err += d.toString(); });
    child.on('close', (code) => {
      if (code !== 0) return reject(new Error(`Worker exited ${code}: ${err}`));
      try {
        const line = out.split(/\r?\n/).find((l) => l.startsWith('__VC_RES__:'));
        if (!line) throw new Error('Missing sentinel line');
        resolve(JSON.parse(line.slice('__VC_RES__:'.length)));
      } catch (e) {
        reject(new Error(`Invalid JSON from worker: ${out}\nStderr: ${err}`));
      }
    });
    child.stdin.end(JSON.stringify({ body: payload, headers }));
  });
}

// Simulated durable downstream receiver enforcing atomic Idempotency-Key uniqueness
const durableLeads = new Map();
let rawDeliveries = 0;
let dropFirstResponse = true;

const server = http.createServer((req, res) => {
  const chunks = [];
  req.on('data', (c) => chunks.push(c));
  req.on('end', () => {
    rawDeliveries++;
    const body = JSON.parse(Buffer.concat(chunks).toString('utf8'));
    const idemKey = String(req.headers['idempotency-key'] || body.idempotencyKey || '').trim();
    if (idemKey) {
      if (!durableLeads.has(idemKey)) {
        durableLeads.set(idemKey, body);
      }
    } else {
      durableLeads.set(`no-key-${rawDeliveries}`, body);
    }

    // TEST G: simulate accepted write whose HTTP response is lost/502 on attempt 1
    if (dropFirstResponse) {
      dropFirstResponse = false;
      res.statusCode = 502;
      res.end('Simulated lost response after durable commit');
      return;
    }

    const canonicalLead = idemKey ? durableLeads.get(idemKey) : body;
    res.setHeader('Content-Type', 'application/json');
    res.statusCode = 200;
    res.end(JSON.stringify({
      ok: true,
      storedLeadId: canonicalLead.leadId,
      deduplicatedAtReceiver: idemKey ? durableLeads.get(idemKey).leadId !== body.leadId : false,
    }));
  });
});

await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const webhookUrl = `http://127.0.0.1:${server.address().port}/durable-webhook`;
const env = { VERCEL: '1', NOTIFICATION_WEBHOOK: webhookUrl };

try {
  const sharedKey = 'cross-proc-test-key-0001';
  const payload = {
    submissionType: 'student',
    service: 'study-visa',
    fullName: 'Cross Process Tester',
    phone: '+919999999999',
    targetCountry: 'canada',
    targetUniversityId: 'niagara-college',
    targetCampus: 'Welland',
    notes: 'My own message stays untouched.',
    consentGiven: true,
  };

  // Process 1: downstream commits lead, then simulated lost response (502)
  const res1 = await runInFreshProcess(payload, { 'content-type': 'application/json', 'idempotency-key': sharedKey }, env);
  assert.equal(res1.statusCode, 502, `Expected 502 on simulated dropped response, got ${res1.statusCode}`);
  console.log('PASS: Process 1 received 502 after downstream accepted write (simulated lost response)');

  // Process 2 (COLD START / separate instance): retries with identical key
  const res2 = await runInFreshProcess(payload, { 'content-type': 'application/json', 'idempotency-key': sharedKey }, env);
  assert.equal(res2.statusCode, 200, `Expected 200 on retry, got ${res2.statusCode}`);
  assert.equal(durableLeads.size, 1, `Expected exactly 1 durable logical lead, got ${durableLeads.size}`);
  assert.equal(rawDeliveries, 2, `Expected 2 transport deliveries across 2 cold processes, got ${rawDeliveries}`);
  const stored = durableLeads.get(sharedKey);
  assert.equal(res2.body.leadId, stored.leadId, `Expected original leadId ${stored.leadId}, got ${res2.body.leadId}`);
  assert.equal(res2.body.deduplicated, true, 'Expected deduplicated=true when downstream replays stored lead');
  assert.equal(stored.targetCampus, 'Welland');
  assert.equal(stored.notes, 'My own message stays untouched.');
  console.log(`PASS: Process 2 retry succeeded with 1 durable logical lead & original leadId echoed (id=${stored.leadId}, deliveries=${rawDeliveries})`);

  console.log('ALL CROSS-PROCESS IDEMPOTENCY CONTRACT TESTS PASSED.');
  console.log('NOTE: Verifies api/enquiry.js forwarding contract with a durable mock receiver; production requires the configured webhook sink/DB to enforce atomic uniqueness on Idempotency-Key.');
} finally {
  server.close();
}
