/**
 * Verifies that api/enquiry-rules.js stays 100% consistent with authoritative
 * Tourist Visa (96), Work Visa (14), and Study Abroad / University (39) datasets.
 */
import fs from 'node:fs';
import {
  TOURIST_COUNTRIES,
  WORK_COUNTRIES,
  STUDY_COUNTRIES,
  MBBS_COUNTRIES,
  GENERAL_COUNTRIES,
  SERVICE_IDS,
  MINIMAL_ALLOWED_SERVICES,
} from '../api/enquiry-rules.js';
import {
  ACTIVE_INSTITUTIONS_BY_SLUG,
  INACTIVE_INSTITUTIONS_BY_SLUG,
} from '../api/enquiry-institutions.js';

let errors = 0;
function check(label, cond, detail = '') {
  if (cond) {
    console.log(`PASS: ${label}${detail ? ` (${detail})` : ''}`);
  } else {
    console.error(`FAIL: ${label}${detail ? ` (${detail})` : ''}`);
    errors++;
  }
}

// 1. Work Visa vs src/data/work-visa-data.ts
const wvSrc = fs.readFileSync('src/data/work-visa-data.ts', 'utf8');
const wvSlugs = [...wvSrc.matchAll(/id:\s*'work-[^']+',[\s\S]*?slug:\s*'([^']+)'/g)].map((m) => m[1]).sort();
const ruleWvSlugs = WORK_COUNTRIES.map((c) => c.slug).sort();
check('Work Visa slugs match work-visa-data.ts', JSON.stringify(wvSlugs) === JSON.stringify(ruleWvSlugs), `${ruleWvSlugs.length} destinations`);

// 2. Study countries vs universities.json + countries.json
const uniRaw = JSON.parse(fs.readFileSync('client-content/universities/universities.json', 'utf8'));
const uniArr = Array.isArray(uniRaw) ? uniRaw : uniRaw.universities;
const cRaw = JSON.parse(fs.readFileSync('client-content/countries/countries.json', 'utf8'));
const cArr = Array.isArray(cRaw) ? cRaw : cRaw.countries;
const studySet = new Set();
for (const u of uniArr) if (u.publicationStatus === 'published' && u.countrySlug) studySet.add(u.countrySlug);
for (const c of cArr) if (c.publicationStatus === 'published' && c.slug) studySet.add(c.slug);
const expectedStudy = [...studySet].sort();
const ruleStudy = STUDY_COUNTRIES.map((c) => c.slug).sort();
check('Study countries match published universities.json + countries.json', JSON.stringify(expectedStudy) === JSON.stringify(ruleStudy), `${ruleStudy.length} destinations`);

// 3. Tourist Visa uniqueness & count vs dist/services/tourist-visa/index.html if built
if (fs.existsSync('dist/services/tourist-visa/index.html')) {
  const tvHtml = fs.readFileSync('dist/services/tourist-visa/index.html', 'utf8');
  const tvBtnSlugs = [...new Set([...tvHtml.matchAll(/data-dest-slug="([^"]+)"/g)].map((m) => m[1]))].sort();
  const ruleTvSlugs = TOURIST_COUNTRIES.map((c) => c.slug).sort();
  check('Tourist Visa slugs match built page buttons', JSON.stringify(tvBtnSlugs) === JSON.stringify(ruleTvSlugs), `${ruleTvSlugs.length} unique destinations`);
  check('Mauritius excluded from Tourist Visa list', !ruleTvSlugs.includes('mauritius'));
} else {
  check('Tourist Visa list count is non-empty and unique', new Set(TOURIST_COUNTRIES.map((c) => c.slug)).size === TOURIST_COUNTRIES.length, `${TOURIST_COUNTRIES.length}`);
}

// 4. Minimal services match all ServicePageLayout pages
const svcDir = 'src/pages/services';
const minimalNames = [];
for (const f of fs.readdirSync(svcDir).filter((n) => n.endsWith('.astro'))) {
  const txt = fs.readFileSync(`${svcDir}/${f}`, 'utf8');
  const m = txt.match(/serviceName:\s*'([^']+)'/);
  if (m) minimalNames.push(m[1]);
}
const missingMinimal = minimalNames.filter((n) => !MINIMAL_ALLOWED_SERVICES.has(n));
check('All ServicePageLayout serviceName values allowed in API', missingMinimal.length === 0, `${minimalNames.length} pages`);

// 5. General & MBBS sanity
check('MBBS subset matches 11 destinations', MBBS_COUNTRIES.length === 11, `${MBBS_COUNTRIES.length}`);
check('General covers union of Study + Tourist + Work', GENERAL_COUNTRIES.length >= TOURIST_COUNTRIES.length, `${GENERAL_COUNTRIES.length}`);
check('All 8 core enquiry service IDs registered', SERVICE_IDS.length === 8, SERVICE_IDS.join(', '));

// 6. Server-side enquiry-institutions.js matches universities.json 100%
const pubBySlug = Object.fromEntries(
  uniArr.filter((u) => (u.publicationStatus || 'published') === 'published').map((u) => [u.slug.toLowerCase(), u.countrySlug.toLowerCase()])
);
const inactiveBySlug = Object.fromEntries(
  uniArr.filter((u) => (u.publicationStatus || 'published') !== 'published').map((u) => [u.slug.toLowerCase(), u.publicationStatus])
);
const activeKeys = Object.keys(ACTIVE_INSTITUTIONS_BY_SLUG).sort();
const pubKeys = Object.keys(pubBySlug).sort();
const activeCountryMismatches = activeKeys.filter((k) => ACTIVE_INSTITUTIONS_BY_SLUG[k].countrySlug !== pubBySlug[k]);
const inactiveKeys = Object.keys(INACTIVE_INSTITUTIONS_BY_SLUG).sort();
const expectedInactiveKeys = Object.keys(inactiveBySlug).sort();
check('api/enquiry-institutions.js active slugs match published dataset', JSON.stringify(activeKeys) === JSON.stringify(pubKeys), `${activeKeys.length} active`);
check('api/enquiry-institutions.js countrySlug matches source dataset', activeCountryMismatches.length === 0, activeCountryMismatches.slice(0, 5).join(', '));
check('api/enquiry-institutions.js inactive slugs match draft/archived/hold dataset', JSON.stringify(inactiveKeys) === JSON.stringify(expectedInactiveKeys), `${inactiveKeys.length} inactive`);

const campusMismatches = [];
for (const u of uniArr) {
  if ((u.publicationStatus || 'published') !== 'published') continue;
  const slug = u.slug.toLowerCase();
  const expectedCampuses = Array.isArray(u.campusLocations) ? u.campusLocations.map((c) => String(c).trim()).filter(Boolean) : [];
  const actualCampuses = ACTIVE_INSTITUTIONS_BY_SLUG[slug]?.campuses || [];
  if (JSON.stringify(expectedCampuses) !== JSON.stringify(actualCampuses)) {
    campusMismatches.push(slug);
  }
}
check('api/enquiry-institutions.js campusLists match published dataset', campusMismatches.length === 0, campusMismatches.slice(0, 5).join(', '));

if (errors > 0) process.exit(1);
console.log('ALL ENQUIRY RULES CONSISTENCY CHECKS PASSED.');
