/**
 * Visa Convention — Permanent Site & Data Integrity Verification Gate
 * Run after `npm run build` (or standalone) via: node scripts/verify-site-integrity.mjs
 */
import fs from 'node:fs';
import path from 'node:path';

const failures = [];
const passes = [];
function check(label, ok, detail = '') {
  if (ok) passes.push(label);
  else failures.push(`${label}${detail ? `: ${detail}` : ''}`);
}

// 1. University dataset checks (internal notes, duplicates, providers, Lithuania, descriptions)
const uniRaw = JSON.parse(fs.readFileSync('client-content/universities/universities.json', 'utf8'));
const pubUnis = uniRaw.universities.filter((u) => (u.publicationStatus || 'published') === 'published');

const FORBIDDEN_UNI_PATTERNS = [
  { name: 'commission wording', re: /\bcommission\b/i },
  { name: 'GeeBee routing', re: /\bgeebee\b/i },
  { name: 'sub-agent note', re: /\bsub-?agent\b/i },
  { name: 'backlog restriction', re: /\bbacklogs?\b/i },
  { name: 'application should be sent', re: /application should be sent/i },
  { name: 'to be checked', re: /to be checked/i },
  { name: 'agent routing suffix (LG)', re: /\(lg\)|-lg\b/i },
  { name: 'EduCo/MSquare/Kaplan/Shorelight/ApplyMalta suffix', re: /\beduco\b|\bmsquare\b|\bkaplan\b|\bshorelight\b|\bapplymalta\b|\btcollegedayz\b|\bhowell\b/i },
  { name: 'John Hopkins typo', re: /\bjohn hopkins\b/i },
  { name: 'Lousiana typo', re: /\blousiana\b/i },
  { name: 'Tourisam typo', re: /\btourisam\b/i },
  { name: 'superlative ranking description', re: /top-ranked|most international|university of excellence|world-leading/i },
];

for (const { name, re } of FORBIDDEN_UNI_PATTERNS) {
  const hits = pubUnis.filter((u) => re.test([u.id, u.slug, u.name, u.description || ''].join(' | ')));
  check(`Dataset free of ${name}`, hits.length === 0, hits.map((h) => `${h.id} (${h.name})`).slice(0, 5).join(', '));
}

// Duplicate detection (same country + normalised name)
const norm = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const seenPairs = new Map();
const dupes = [];
for (const u of pubUnis) {
  const k = `${u.countrySlug}::${norm(u.name)}`;
  if (seenPairs.has(k)) dupes.push(`${k} (${seenPairs.get(k)} & ${u.id})`);
  else seenPairs.set(k, u.id);
}
check('Zero normalized duplicate institutions', dupes.length === 0, dupes.slice(0, 5).join('; '));

// Unique slugs across published records
const slugSet = new Set();
const dupSlugs = [];
for (const u of pubUnis) {
  if (slugSet.has(u.slug)) dupSlugs.push(u.slug);
  slugSet.add(u.slug);
}
check('Unique published institution slugs', dupSlugs.length === 0, dupSlugs.slice(0, 5).join(', '));

// Non-university aggregator providers isolated as draft
const aggregatorIds = ['uni-shorelight-usa', 'uni-kaplan-usa', 'uni-into-usa', 'uni-study-group-usa', 'uni-oxford-international-education-group', 'uni-edunation-pathway'];
const leakedAggregators = pubUnis.filter((u) => aggregatorIds.includes(u.id));
check('Non-university aggregators excluded from published list', leakedAggregators.length === 0, leakedAggregators.map((u) => u.id).join(', '));

// Approved 11 Lithuanian institutions preserved & study levels populated
const ltUnis = pubUnis.filter((u) => u.countrySlug === 'lithuania');
check('All 11 Lithuanian institutions preserved', ltUnis.length === 11, `found ${ltUnis.length}`);
check('Zero Lithuanian records with empty studyLevels', ltUnis.every((u) => Array.isArray(u.studyLevels) && u.studyLevels.length > 0));
check('Lithuania Bachelor’s filter returns verified set (>=8)', ltUnis.filter((u) => u.studyLevels.includes('Bachelors')).length >= 8);

// 2. Built dist/ verification (public JSON, HTML pages, canonicals, sitemap, robots)
if (fs.existsSync('dist')) {
  const indexJsonPath = 'dist/data/universities-index.json';
  check('Built universities-index.json exists', fs.existsSync(indexJsonPath));
  if (fs.existsSync(indexJsonPath)) {
    const rawIdx = fs.readFileSync(indexJsonPath, 'utf8');
    const parsedIdx = JSON.parse(rawIdx);
    check('universities-index.json matches published count', parsedIdx.length === pubUnis.length, `${parsedIdx.length} vs ${pubUnis.length}`);
    for (const term of ['commission', 'geebee', 'sub-agent', 'backlogs', 'application should be sent', 'to be checked', 'applymalta', 'shorelight', 'kaplan', 'msquare']) {
      check(`Public JSON free of "${term}"`, !new RegExp(term, 'i').test(rawIdx));
    }
    check('Public JSON omits tuition (tu) and ranking (rk) fields', parsedIdx.every((r) => !('tu' in r) && !('rk' in r)));
  }

  // Check Latvia HTML specifically
  const latviaHtml = fs.readFileSync('dist/study-abroad/latvia/index.html', 'utf8');
  check('Latvia page free of commission / virtual class notes', !/commission|to be checked|virtual class/i.test(latviaHtml));
  check('Latvia page retains clean EKA Latvia', /EKA Latvia/.test(latviaHtml));

  // Check homepage, services, work-visa, flight-booking, reviews
  const homeHtml = fs.readFileSync('dist/index.html', 'utf8');
  check('Homepage contains Work Visa documentation clarification', /Documentation assistance only\. We do not arrange jobs\./.test(homeHtml));
  check('Homepage preserves independent MBBS and PhD links', homeHtml.includes('href="/services/mbbs/"') && homeHtml.includes('href="/services/phd/"'));
  check('Homepage has zero proposed-artwork references', !/proposed-artwork|-proposed\./i.test(homeHtml));
  check('Homepage canonical uses approved domain', homeHtml.includes('rel="canonical" href="https://visa-convention-website.vercel.app/"'));
  check('Homepage has zero visaconvention.com', !/visaconvention\.com/i.test(homeHtml));

  const fbHtml = fs.readFileSync('dist/services/flight-booking/index.html', 'utf8');
  check('Flight Booking landing page contains zero forms', !/<form\b/i.test(fbHtml));

  const dummyHtml = fs.readFileSync('dist/services/dummy-tickets/index.html', 'utf8');
  const confirmedHtml = fs.readFileSync('dist/services/confirmed-flight-tickets/index.html', 'utf8');
  check('Dummy & Confirmed ticket pages include optional travel details', dummyHtml.includes('name="departureCity"') && confirmedHtml.includes('name="departureCity"'));

  // Check "For VISA" selective naming
  const addHtml = fs.readFileSync('dist/services/additional-services/index.html', 'utf8');
  check('Additional Services uses For VISA on ITR and Company Registration only',
    addHtml.includes('ITR Filing For VISA') &&
    addHtml.includes('Company Registration For VISA') &&
    !addHtml.includes('Passport Application Assistance For VISA') &&
    !addHtml.includes('Document Apostille For VISA') &&
    !addHtml.includes('Document Translation For VISA') &&
    !addHtml.includes('PCC) For VISA'));

  // Check reviews count (16) and absence of visaconvention.com across sitemap & robots
  const revHtml = fs.readFileSync('dist/success-stories/index.html', 'utf8');
  const reviewRowCount = (revHtml.match(/class="review-accordion-trigger/g) || []).length;
  check('Client Reviews preserves all 16 reviews', reviewRowCount === 16, `found ${reviewRowCount}`);

  const sitemap = fs.readFileSync('dist/sitemap.xml', 'utf8');
  check('Sitemap uses approved production origin only', sitemap.includes('https://visa-convention-website.vercel.app') && !/visaconvention\.com/i.test(sitemap));

  const robots = fs.readFileSync('dist/robots.txt', 'utf8');
  check('robots.txt references approved sitemap', robots.includes('https://visa-convention-website.vercel.app/sitemap.xml'));

  // Check no dist HTML contains visaconvention.com or proposed-artwork
  const walk = (dir) => {
    const out = [];
    for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
      const fp = path.join(dir, ent.name);
      if (ent.isDirectory()) out.push(...walk(fp));
      else if (ent.name.endsWith('.html')) out.push(fp);
    }
    return out;
  };
  const allHtml = walk('dist');
  const badDomainFiles = allHtml.filter((fp) => /visaconvention\.com/i.test(fs.readFileSync(fp, 'utf8')));
  check('All built HTML files free of visaconvention.com', badDomainFiles.length === 0, badDomainFiles.slice(0, 5).join(', '));
  const proposedHtmlFiles = allHtml.filter((fp) => /proposed-artwork|-proposed\.jpg/i.test(fs.readFileSync(fp, 'utf8')));
  check('All built HTML files free of proposed artwork refs', proposedHtmlFiles.length === 0, proposedHtmlFiles.slice(0, 5).join(', '));
  const badRankingFiles = allHtml.filter((fp) => /top-ranked comprehensive research university|most international universities in North America|single-country quotas/i.test(fs.readFileSync(fp, 'utf8')));
  check('All built HTML files free of removed ranking/quota claims', badRankingFiles.length === 0, badRankingFiles.slice(0, 5).join(', '));
  check('Built HTML count logged', allHtml.length > 100, `count=${allHtml.length}`);
  console.log(`Built HTML pages: ${allHtml.length} | Sitemap URLs: ${(sitemap.match(/<loc>/g) || []).length}`);
}

console.log(`PASSES: ${passes.length} | FAILURES: ${failures.length}`);
if (failures.length) {
  console.error('FAILURES:\n' + failures.map((f) => '  - ' + f).join('\n'));
  process.exit(1);
}
console.log('ALL SITE & DATA INTEGRITY CHECKS PASSED.');
