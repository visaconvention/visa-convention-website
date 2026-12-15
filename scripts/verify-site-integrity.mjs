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
  { name: 'malformed institution name (Graguate/Iit/etc.)', re: /\bgraguate\b|\biit chicago\b|\bcourses only\b|\bUG, Master of Finance\b|\(UC Leuven-Limburg\)\)|Te Pukenga.*Comprising|University of California, Riverside UCR|\bBaylor -|\bDayton -|\bMCPHS -|\bAUC -|\bManitoba ICM\b|Acadia.*ACIC|Omni.*BC\b|Canadore.*Stanford|Waterloo.*Wilfrid|Toronto Metropolitan.*RUIC|SETU.*Waterford|\bIAAD.*Italy\b|\bAIS.*NZ\b|Technological University of the Shannon.*Midlands/i },
  { name: 'lowercase "Campus spain" typo', re: /\bCampus spain\b/ },
];

for (const { name, re } of FORBIDDEN_UNI_PATTERNS) {
  const hits = pubUnis.filter((u) => re.test([u.id, u.slug, u.name, u.description || ''].join(' | ')));
  check(`Dataset free of ${name}`, hits.length === 0, hits.map((h) => `${h.id} (${h.name})`).slice(0, 5).join(', '));
}

// Exact cleaned counts (954 published, 39 drafts, 13 archived, 8 hold = 1,014 total)
check('Published university count matches cleaned dataset (954)', pubUnis.length === 954, `found ${pubUnis.length}`);
check('Total university records match cleaned dataset (1014)', uniRaw.universities.length === 1014, `found ${uniRaw.universities.length}`);
check('Campus Spain intermediary drafted', !pubUnis.some((u) => u.id === 'uni-campus-spain'));
check('Closed Niagara College Toronto drafted', !pubUnis.some((u) => u.id === 'uni-niagara-college-toronto'));
check('Suncrest College canonical merger published with blank city', Boolean(pubUnis.find((u) => u.id === 'uni-suncrest-college' && !u.city && u.officialWebsite === 'https://suncrestcollege.ca/')));
check('Niagara College has multi-campus selector and blank single city', (() => {
  const nc = pubUnis.find((u) => u.id === 'uni-niagara-college');
  return Boolean(nc && !nc.city && Array.isArray(nc.campusLocations) && nc.campusLocations.includes('Welland') && nc.campusLocations.includes('Niagara-on-the-Lake'));
})());
check('ISC Paris uses www URL and blank multi-campus city', (() => {
  const isc = pubUnis.find((u) => u.id === 'uni-isc-paris');
  return Boolean(isc && !isc.city && isc.officialWebsite === 'https://www.iscparis.com/');
})());
check('Northeastern USA classified as Private Research University', pubUnis.find((u) => u.id === 'uni-northeastern-university-usa')?.institutionType === 'Private Research University');
const priorityExcludedIds = [
  'uni-fontbonne-university', 'uni-iowa-wesleyan-university', 'uni-brescia-university-college',
  'uni-parkland-college', 'uni-cumberland-college-saskatchewan',
  'uni-pacific-link-college', 'uni-international-european-university',
  'uni-manitoba-institute-of-trades-and-technology-mitt',
  'uni-academic-english-undergraduate', 'uni-omnes-education-ium', 'uni-te-pukenga-nzist',
  'uni-queens-college', 'uni-umass-boston-umb',
  'uni-university-of-north-carolina-at-greensboro-unc-greensboro',
  'uni-rome-business-school-srl-rbs-italy',
  'uni-cambridge-ruskin-international-college-cric-ta-aru-college',
  'uni-plymouth-university-international-college',
  'uni-birmingham-city-international-college',
];
check('Great Plains College has verified multi-campus DLI selector', (() => {
  const gpc = pubUnis.find((u) => u.id === 'uni-great-plains-college');
  return Boolean(gpc && !gpc.city && Array.isArray(gpc.campusLocations) && gpc.campusLocations.includes('Swift Current') && gpc.campusLocations.includes('Kindersley') && gpc.campusLocations.includes('Warman'));
})());
check('Algebra Bernays University rename applied with former alias preserved', (() => {
  const alg = pubUnis.find((u) => u.id === 'uni-algebra-university-college-croatia');
  return Boolean(alg && alg.name === 'Algebra Bernays University' && Array.isArray(alg.aliases) && alg.aliases.includes('Algebra University College'));
})());
check('All 21 archived/held/consolidated priority records excluded from published list', (() => {
  const ext = [...priorityExcludedIds, 'uni-loyalist-college-toronto', 'uni-st-clair-college-ace-acumen-academy-toronto', 'uni-cambridge-education-group-ceg-oncampus-usa'];
  return pubUnis.filter((u) => ext.includes(u.id)).length === 0;
})());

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

// Non-university aggregators, closed colleges & misclassified offshore campuses excluded from published list
const excludedIds = [
  'uni-shorelight-usa', 'uni-kaplan-usa', 'uni-into-usa', 'uni-study-group-usa',
  'uni-oxford-international-education-group', 'uni-edunation-pathway',
  'uni-presentation-college-msqaure', 'uni-english-as-second-language-program-esl',
  'uni-gobritanya-education-travel-leisure-limited', 'uni-university-bridge-collegesolved-llc',
  'uni-american-university-of-the-caribbean-school-of-medicine',
  'uni-american-university-of-barbados-school-of-medicine',
  'uni-st-georges-university-grenada-west-indies',
];
const leakedExcluded = pubUnis.filter((u) => excludedIds.includes(u.id));
check('Excluded/closed/misclassified records absent from published list', leakedExcluded.length === 0, leakedExcluded.map((u) => u.id).join(', '));

// Medicine Hat College & Technical University of Moldova must NOT carry MBBS classification
const mhc = pubUnis.find((u) => u.id === 'uni-medicine-hat-college');
const utm = pubUnis.find((u) => u.id === 'uni-technical-university-of-moldova');
check('Medicine Hat College preserved without MBBS', Boolean(mhc) && !(mhc.studyLevels || []).includes('MBBS'));
check('Technical University of Moldova preserved without MBBS', Boolean(utm) && !(utm.studyLevels || []).includes('MBBS'));

// Zero synthetic default ["Bachelors","Masters"] remaining on non-detailed published records
const syntheticDefaults = pubUnis.filter((u) => !u.hasDetailedProfile && Array.isArray(u.studyLevels) && u.studyLevels.length === 2 && u.studyLevels[0] === 'Bachelors' && u.studyLevels[1] === 'Masters');
check('Zero synthetic default [Bachelors, Masters] on non-detailed records', syntheticDefaults.length === 0, `found ${syntheticDefaults.length}`);

// Approved 11 Lithuanian institutions preserved & study levels explicitly kept on verified records
const ltUnis = pubUnis.filter((u) => u.countrySlug === 'lithuania');
check('All 11 Lithuanian institutions preserved', ltUnis.length === 11, `found ${ltUnis.length}`);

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
    check('Public JSON omits tuition (tu), ranking (rk), studyLevels (lv), subjects (sb)', parsedIdx.every((r) => !('tu' in r) && !('rk' in r) && !('lv' in r) && !('sb' in r)));
    check('Public JSON contains no Medicine Hat MBBS or Presentation College', !/presentation college|collegesolved|gobritanya|english as second language program/i.test(rawIdx));
    const idxSlugs = new Set(parsedIdx.map((r) => r.s));
    const leakedIdxSlugs = ['fontbonne-university', 'iowa-wesleyan-university', 'brescia-university-college', 'parkland-college', 'cumberland-college-saskatchewan', 'pacific-link-college', 'international-european-university', 'manitoba-institute-of-trades-and-technology-mitt', 'academic-english-undergraduate', 'omnes-education-ium', 'te-pukenga-nzist', 'queens-college', 'loyalist-college-toronto', 'st-clair-college-ace-acumen-academy-toronto', 'cambridge-education-group-ceg-oncampus-usa'].filter((s) => idxSlugs.has(s));
    check('Public JSON excludes all archived/held priority slugs', leakedIdxSlugs.length === 0, leakedIdxSlugs.join(', '));
  }
  check('Private audit CSV/JSON excluded from dist/', !fs.existsSync('dist/VC-974.csv') && !fs.existsSync('dist/VC-974-updated.csv') && !fs.existsSync('dist/VC-974-final-verified.csv') && !fs.existsSync('dist/VC-unresolved-institutions.csv') && !fs.existsSync('dist/VC-Antigravity.json'));
  check('Private audit CSV/JSON excluded from public/', !fs.existsSync('public/VC-974.csv') && !fs.existsSync('public/VC-974-updated.csv') && !fs.existsSync('public/VC-974-final-verified.csv') && !fs.existsSync('public/VC-unresolved-institutions.csv') && !fs.existsSync('public/VC-Antigravity.json'));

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
  check('Flight Booking heading is concise', /<h1[^>]*>\s*Flight Booking\s*<\/h1>/i.test(fbHtml));
  check('Flight Booking uses "Flight Reservations (Dummy Tickets)" heading', fbHtml.includes('Flight Reservations (Dummy Tickets)'));

  const uniDirHtml = fs.readFileSync('dist/universities/index.html', 'utf8');
  check('University directory uses inclusive heading', uniDirHtml.includes('University &amp; College Directory') || uniDirHtml.includes('University & College Directory'));
  check('University directory has mobile collapsible filters toggle', uniDirHtml.includes('id="mobile-filters-toggle"'));
  check('University directory has concise search placeholder', uniDirHtml.includes('Search by university, college or city'));
  check('University directory completely removes subject filter UI', !/filter-subject|All Disciplines|Computer Science &amp; IT|Computer Science & IT/i.test(uniDirHtml));
  check('University directory completely removes study-level filter UI', !/id="filter-degree"|All Study Levels|country-uni-level/i.test(uniDirHtml));
  check('University directory hides generic "Higher Education Institution"', !uniDirHtml.includes('Higher Education Institution'));

  const mbbsHtml = fs.readFileSync('dist/services/mbbs/index.html', 'utf8');
  check('MBBS page excludes Technical University of Moldova', !mbbsHtml.includes('Technical University of Moldova'));

  const studyVisaHtml = fs.readFileSync('dist/services/study-visa/index.html', 'utf8');
  check('Study Visa page uses simplified terminology',
    studyVisaHtml.includes('Application Document Review') &&
    studyVisaHtml.includes('Visa Application Assistance') &&
    studyVisaHtml.includes('Interview Preparation') &&
    studyVisaHtml.includes('Pre-departure Guidance') &&
    !/SOP &amp; Documentation Refinement|Visa Petition Filing|Financial Setup|Mock Interview Briefing|Graduate Route|\bIRCC\b|\bUSCIS\b/i.test(studyVisaHtml));

  const tvSizeKB = Math.round(fs.statSync('dist/services/tourist-visa/index.html').size / 1024);
  console.log(`Tourist Visa HTML size: ${tvSizeKB} KB`);
  check('Tourist Visa HTML size reduced below 200 KB', tvSizeKB < 200, `${tvSizeKB} KB`);

  const workHtml = fs.readFileSync('dist/services/work-visa/index.html', 'utf8');
  check('Work Visa preserves non-recruitment disclosure', workHtml.includes('Visa Convention does not provide overseas jobs or recruitment services.'));

  const apostillePath = 'dist/services/document-apostille/index.html';
  if (fs.existsSync(apostillePath)) {
    const apoHtml = fs.readFileSync(apostillePath, 'utf8');
    const apoTerms = ['birth certificate', 'police clearance', 'marriage', 'divorce', 'single-status', 'medical fitness', 'affidavit', 'power of attorney', 'degree', 'diploma', 'mark sheet', 'transcript', 'class 10', 'class 12', 'transfer certificate'];
    const missingApo = apoTerms.filter((t) => !new RegExp(t, 'i').test(apoHtml));
    check('Document Apostille preserves full approved checklist', missingApo.length === 0, missingApo.join(', '));
  }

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

  // Check reviews count (16), subtitle cleanup, and absence of visaconvention.com across sitemap & robots
  const revHtml = fs.readFileSync('dist/success-stories/index.html', 'utf8');
  const reviewRowCount = (revHtml.match(/class="review-accordion-trigger/g) || []).length;
  check('Client Reviews preserves all 16 reviews', reviewRowCount === 16, `found ${reviewRowCount}`);
  check('Client Reviews removes redundant self-submitted subtitle', !/Self-submitted client reviews shared with Visa Convention/i.test(revHtml));

  // Check no customer-facing form placeholder leaks internal phone number or example names
  const publicHtmlCheck = (fp) => !fp.includes(`${path.sep}design-system${path.sep}`);
  const badPlaceholderFiles = allHtmlForPlaceholders(fs.existsSync('dist') ? 'dist' : '').filter(publicHtmlCheck);
  function allHtmlForPlaceholders(rootDir) {
    const hits = [];
    const walkP = (d) => {
      for (const ent of fs.readdirSync(d, { withFileTypes: true })) {
        const fp = path.join(d, ent.name);
        if (ent.isDirectory()) walkP(fp);
        else if (ent.name.endsWith('.html')) {
          const content = fs.readFileSync(fp, 'utf8');
          if (/placeholder="[^"]*(?:96803|Rahul Sharma|Manpreet Singh|Priya Verma|rahul\.sharma|Global Pathways)/i.test(content)) {
            hits.push(fp);
          }
        }
      }
    };
    walkP(rootDir);
    return hits;
  }
  check('All public HTML forms use neutral placeholders', badPlaceholderFiles.length === 0, badPlaceholderFiles.slice(0, 5).join(', '));

  const badFilterFiles = (() => {
    const hits = [];
    const walkS = (d) => {
      for (const ent of fs.readdirSync(d, { withFileTypes: true })) {
        const fp = path.join(d, ent.name);
        if (ent.isDirectory()) walkS(fp);
        else if (ent.name.endsWith('.html')) {
          const content = fs.readFileSync(fp, 'utf8');
          if (/id="filter-subject"|id="filter-degree"|id="country-uni-level"|All Disciplines|All Study Levels/i.test(content)) hits.push(fp);
        }
      }
    };
    walkS('dist');
    return hits;
  })();
  check('Zero built HTML files contain subject or study-level filter', badFilterFiles.length === 0, badFilterFiles.slice(0, 5).join(', '));

  const badConfirmWaFiles = (() => {
    const hits = [];
    const walkW = (d) => {
      for (const ent of fs.readdirSync(d, { withFileTypes: true })) {
        const fp = path.join(d, ent.name);
        if (ent.isDirectory()) walkW(fp);
        else if (ent.name.endsWith('.html') && /Confirm on WhatsApp/i.test(fs.readFileSync(fp, 'utf8'))) hits.push(fp);
      }
    };
    walkW('dist');
    return hits;
  })();
  check('Zero built HTML files contain "Confirm on WhatsApp"', badConfirmWaFiles.length === 0, badConfirmWaFiles.slice(0, 5).join(', '));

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

  // Automated ALL-39-country count reconciliation across source JSON, public JSON, and rendered #filter-country dropdown
  if (fs.existsSync(indexJsonPath)) {
    const idxData = JSON.parse(fs.readFileSync(indexJsonPath, 'utf8'));
    const pubByCountry = new Map();
    const idxByCountry = new Map();
    for (const u of pubUnis) pubByCountry.set(u.countrySlug, (pubByCountry.get(u.countrySlug) || 0) + 1);
    for (const r of idxData) idxByCountry.set(r.cs, (idxByCountry.get(r.cs) || 0) + 1);
    const selectMatch = uniDirHtml.match(/<select[^>]*id="filter-country"[^>]*>([\s\S]*?)<\/select>/i);
    const optByCountry = new Map();
    if (selectMatch) {
      for (const m of selectMatch[1].matchAll(/<option value="([^"]+)"[^>]*>[\s\S]*?\((\d+)\)\s*<\/option>/gi)) {
        if (m[1] !== 'all') optByCountry.set(m[1], Number(m[2]));
      }
    }
    const mismatches = [];
    for (const slug of new Set([...pubByCountry.keys(), ...idxByCountry.keys(), ...optByCountry.keys()])) {
      const p = pubByCountry.get(slug) || 0;
      const ix = idxByCountry.get(slug) || 0;
      const op = optByCountry.get(slug) || 0;
      if (p !== ix || p !== op) mismatches.push(`${slug}: pub=${p} idx=${ix} opt=${op}`);
    }
    check(`All ${pubByCountry.size} country counts reconcile across source, JSON, and dropdown`, mismatches.length === 0, mismatches.slice(0, 5).join('; '));
  }

  // Verify .env.example uses approved origin
  if (fs.existsSync('.env.example')) {
    const envEx = fs.readFileSync('.env.example', 'utf8');
    check('.env.example uses approved production origin', !/visaconvention\.com/i.test(envEx) && envEx.includes('https://visa-convention-website.vercel.app'));
  }

  // Verify discrete carousel (no continuous marquee/clone) & raw HTTP errors removed from forms
  const homeHtmlCheck = fs.readFileSync('dist/index.html', 'utf8');
  check('Homepage carousel has zero marquee clone groups', !homeHtmlCheck.includes('marquee-group-clone') && !homeHtmlCheck.includes('marquee-rtl'));
  check('Homepage & contact use formatted Shop No. 115 / Street No. 04', homeHtmlCheck.includes('Shop No. 115') && homeHtmlCheck.includes('Street No. 04'));
  const contactHtmlCheck = fs.readFileSync('dist/contact/index.html', 'utf8');
  check('Contact form scripts free of raw Server returned HTTP text', !contactHtmlCheck.includes('Server returned HTTP'));
  check('Global university cards carry destination country + universityId', uniDirHtml.includes('universityId=') && uniDirHtml.includes('Enquire about '));
  check('Generic Canada Northeastern record does not use Vancouver-only URL', !String(pubUnis.find((u) => u.id === 'uni-northeastern-university')?.officialWebsite || '').includes('vancouver.'));
  check('CI workflow exists', fs.existsSync('.github/workflows/ci.yml'));
  check('vercel.json configures CSP report-only header', fs.readFileSync('vercel.json', 'utf8').includes('Content-Security-Policy-Report-Only'));
  check('Built university directory free of subject/level filters', !/id="(?:filter-subject|filter-degree|country-uni-level)"/.test(uniDirHtml));
  const proposedHtmlFiles = allHtml.filter((fp) => /proposed-artwork|-proposed\.jpg/i.test(fs.readFileSync(fp, 'utf8')));
  check('All built HTML files free of proposed artwork refs', proposedHtmlFiles.length === 0, proposedHtmlFiles.slice(0, 5).join(', '));
  const badRankingFiles = allHtml.filter((fp) => /top-ranked comprehensive research university|most international universities in North America|single-country quotas/i.test(fs.readFileSync(fp, 'utf8')));
  check('All built HTML files free of removed ranking/quota claims', badRankingFiles.length === 0, badRankingFiles.slice(0, 5).join(', '));
  check('Built HTML count logged', allHtml.length > 100, `count=${allHtml.length}`);
  // Broken internal link & canonical URL verification across all built HTML files
  const brokenLinks = [];
  const badCanonicals = [];
  for (const fp of allHtml) {
    const html = fs.readFileSync(fp, 'utf8');
    const relPage = path.relative('dist', fp).replace(/\\/g, '/');
    if (relPage !== '404.html' && relPage !== 'design-system/index.html') {
      const canon = html.match(/<link[^>]+rel="canonical"[^>]+href="([^"]+)"/i)?.[1] || '';
      if (!canon || !canon.startsWith('https://visa-convention-website.vercel.app/')) {
        badCanonicals.push(`${relPage}: ${canon || 'MISSING'}`);
      }
    }
    for (const m of html.matchAll(/href="(\/[^"#?]*)"/g)) {
      const target = decodeURIComponent(m[1]);
      if (target === '/' || target.startsWith('/_astro/') || target.startsWith('/assets/')) continue;
      if (/^\/(contact|universities|services|study-abroad|about|success-stories|privacy-policy|terms|partnerships)\/?/.test(target)) {
        const clean = target.replace(/^\/+/, '').replace(/\/+$/, '');
        const cand1 = path.join('dist', clean, 'index.html');
        const cand2 = path.join('dist', clean);
        if (!fs.existsSync(cand1) && !fs.existsSync(cand2)) {
          brokenLinks.push(`${relPage} -> ${target}`);
        }
      }
    }
  }
  check('Zero broken internal route links across built HTML', brokenLinks.length === 0, brokenLinks.slice(0, 8).join('; '));
  check('All indexable pages declare approved canonical URL', badCanonicals.length === 0, badCanonicals.slice(0, 8).join('; '));
  const tvHtmlCheck = fs.readFileSync('dist/services/tourist-visa/index.html', 'utf8');
  const tvUniqueCnt = new Set([...tvHtmlCheck.matchAll(/data-dest-slug="([^"]+)"/g)].map((m) => m[1])).size;
  const tvRegionalCnt = [...tvHtmlCheck.matchAll(/data-dest-slug="([^"]+)"/g)].length;
  check('Tourist Visa preserves 96 unique destinations & 97 regional entries', tvUniqueCnt === 96 && tvRegionalCnt === 97, `unique=${tvUniqueCnt} regional=${tvRegionalCnt}`);
  const homeRevCnt = (homeHtmlCheck.match(/data-review-slide/g) || []).length;
  check('Homepage preserves all 6 review slides', homeRevCnt === 6, `found ${homeRevCnt}`);
  console.log(`Built HTML pages: ${allHtml.length} | Sitemap URLs: ${(sitemap.match(/<loc>/g) || []).length}`);
}

console.log(`PASSES: ${passes.length} | FAILURES: ${failures.length}`);
if (failures.length) {
  console.error('FAILURES:\n' + failures.map((f) => '  - ' + f).join('\n'));
  process.exit(1);
}
console.log('ALL SITE & DATA INTEGRITY CHECKS PASSED.');
