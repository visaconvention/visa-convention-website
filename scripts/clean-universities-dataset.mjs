/**
 * Visa Convention — One-Shot Auditable University Dataset Cleaner
 * Cleans internal commission/routing notes, merges confirmed duplicates,
 * fixes institutional typos/casing, moves non-university aggregators to draft,
 * removes superlative descriptions, and populates verified Lithuania fields.
 */
import fs from 'node:fs';

const DATASET_PATH = 'client-content/universities/universities.json';
const REPORT_PATH =
  'C:/Users/ACER/.gemini/antigravity/brain/7ca130ef-5e70-4578-88a2-0879acc42caa/scratch/uni_cleanup_report.json';

const raw = JSON.parse(fs.readFileSync(DATASET_PATH, 'utf8'));
const originalCount = raw.universities.length;

// Explicit aggregator / pathway-provider entries that are NOT universities themselves
const DRAFT_PROVIDER_IDS = new Set([
  'uni-shorelight-usa',
  'uni-kaplan-usa',
  'uni-into-usa',
  'uni-study-group-usa',
  'uni-oxford-international-education-group',
  'uni-navitas-singapore',
  'uni-navitas-usa-follow-on',
  'uni-navitas-professional-institute',
  'uni-navitas-college',
  'uni-edunation-pathway',
  'uni-edunation-master-direct-options',
  'uni-edunation-bachelor-direct-options',
]);

// Verified Lithuanian institutions with official websites & study levels
const LITHUANIA_VERIFIED = {
  'uni-vytautas-magnus-university': {
    officialWebsite: 'https://www.vdu.lt/en/',
    studyLevels: ['Bachelors', 'Masters', 'Doctorate'],
  },
  'uni-mykolas-romeris-university': {
    officialWebsite: 'https://www.mruni.eu/',
    studyLevels: ['Bachelors', 'Masters', 'Doctorate'],
  },
  'uni-klaipeda-university': {
    officialWebsite: 'https://www.ku.lt/',
    studyLevels: ['Bachelors', 'Masters', 'Doctorate'],
  },
  'uni-ism-university-of-management-and-economics': {
    officialWebsite: 'https://www.ism.lt/',
    studyLevels: ['Bachelors', 'Masters', 'Doctorate'],
  },
  'uni-kazimieras-simonavicius-university': {
    officialWebsite: 'https://www.ksu.lt/',
    studyLevels: ['Bachelors', 'Masters'],
  },
  'uni-lcc-international-university': {
    officialWebsite: 'https://www.lcc.lt/',
    studyLevels: ['Bachelors', 'Masters'],
  },
  'uni-smk-college-of-applied-sciences': {
    officialWebsite: 'https://smk.lt/',
    studyLevels: ['Bachelors'],
  },
};

// Exact overrides for complex/corrupted institution names & cities (zero invented data)
const EXACT_NAME_OVERRIDES = {
  'uni-camosun-college-commission-will-be-paid-for-students-recruited-by-geebee-branches-in-kerala-mp-and-maharashtra-only-no-commission-for-students-recruited-by-sub-agents':
    { name: 'Camosun College', slug: 'camosun-college', id: 'uni-camosun-college' },
  'uni-university-of-north-texas-commission-is-paid-for-denton-campus-only':
    { name: 'University of North Texas', slug: 'university-of-north-texas', id: 'uni-university-of-north-texas', city: 'Denton' },
  'uni-the-culinary-institute-of-america-commission-will-be-paid-for-hyde-park-ny-st-helena-california-campuses':
    { name: 'The Culinary Institute of America', slug: 'the-culinary-institute-of-america', id: 'uni-the-culinary-institute-of-america' },
  'uni-northeastern-university-college-of-professional-studies-cps-college-of-science-cos-damore-mckim-school-of-business-school-of-law-sub-agent-applications-not-accepted-wef-january-2020-intakes-no-commission-for-sub-agent-applications-wef-january-2020':
    { name: 'Northeastern University', slug: 'northeastern-university-usa', id: 'uni-northeastern-university-usa' },
  'uni-the-university-of-delaware-lerner-college-of-business-economics-commission-will-be-paid-for-the-following-programs-only-mba-ms-in-business-analytics-and-information-management-ms-in-baim-ms-in-hospitality-business-management-ms-in-hbm-ms-in-accounting-ms-in-acct-ms-in-finance-ms-in-international-business-ms-in-ib-ms-in-economics-and-applied-economtrics':
    { name: 'University of Delaware – Lerner College of Business & Economics', slug: 'university-of-delaware-lerner-college', id: 'uni-university-of-delaware-lerner-college' },
  'uni-university-of-charleston-msquare-no-commission-for-applications-sent-after-30th-may-2023':
    { name: 'University of Charleston', slug: 'university-of-charleston', id: 'uni-university-of-charleston' },
  'uni-the-university-of-north-carolina-greensboro-no-commission-for-applications-sent-after-1st-february-2022':
    { name: 'University of North Carolina at Greensboro', slug: 'university-of-north-carolina-greensboro', id: 'uni-university-of-north-carolina-greensboro' },
  'uni-john-hopkins-university-certain-graduate-programs-only-shorelight':
    { name: 'Johns Hopkins University', slug: 'johns-hopkins-university', id: 'uni-johns-hopkins-university' },
  'uni-lousiana-state-university-ug-shorelight':
    { name: 'Louisiana State University', slug: 'louisiana-state-university', id: 'uni-louisiana-state-university' },
  'uni-paul-smiths-college-msquare':
    { name: "Paul Smith's College", slug: 'paul-smiths-college', id: 'uni-paul-smiths-college' },
  'uni-up-education-formerly-known-as-academic-colleges-group-acg-senior-college-parnell-college-sunderland-strathallan-tauranga-new-zealand-international-college-norton-college':
    { name: 'UP Education', slug: 'up-education', id: 'uni-up-education' },
  'uni-srh-haarlem-university-of-applied-sciences-formerly-haarlem-campus-institute-for-higher-education-lg-lg':
    { name: 'SRH Haarlem University of Applied Sciences', slug: 'srh-haarlem-university-of-applied-sciences', id: 'uni-srh-haarlem-university-of-applied-sciences' },
  'uni-technological-university-dublin-tu-dublin-formerly-dublin-institute-of-technology-educo':
    { name: 'Technological University Dublin (TU Dublin)', slug: 'technological-university-dublin', id: 'uni-technological-university-dublin' },
  'uni-south-east-technological-university-ireland-it-carlow-and-wexford-campus-formerly-institute-of-technology-carlow-direct-tie-up':
    { name: 'South East Technological University (Carlow & Wexford)', slug: 'south-east-technological-university', id: 'uni-south-east-technological-university' },
  'uni-into-usa-university-of-arizona':
    { name: 'University of Arizona', slug: 'university-of-arizona', id: 'uni-university-of-arizona' },
  'uni-university-of-colorado-springs-educo':
    { name: 'University of Colorado Colorado Springs', slug: 'university-of-colorado-colorado-springs', id: 'uni-university-of-colorado-colorado-springs' },
  'uni-els-language-centers-els-educational-services-inc':
    { name: 'ELS Language Centers', slug: 'els-language-centers', id: 'uni-els-language-centers', institutionType: 'Language Education Provider' },
  'uni-direct-admissions-to-queens-college-undergraduate':
    { name: 'Queens College, City University of New York (CUNY)', slug: 'queens-college-cuny', id: 'uni-queens-college-cuny' },
  'uni-uc-international-college-ucic':
    { name: 'UC International College (UCIC)', slug: 'uc-international-college-ucic', id: 'uni-uc-international-college-ucic' },
  'uni-university-of-maryland-baltimore-county-educo-umbc-application-should-be-sent-to-geebee-only':
    { name: 'University of Maryland, Baltimore County (UMBC)', slug: 'university-of-maryland-baltimore-county', id: 'uni-university-of-maryland-baltimore-county' },
  'uni-duke-university-educo-master-of-international-development-policy':
    { name: 'Duke University', slug: 'duke-university', id: 'uni-duke-university' },
  'uni-university-of-pacific-ug-pathway':
    { name: 'University of the Pacific', slug: 'university-of-the-pacific', id: 'uni-university-of-the-pacific' },
  'uni-university-of-the-pacific-ug-pathway-direct-entry-ug-pg-and-map-shorelight':
    { name: 'University of the Pacific', slug: 'university-of-the-pacific', id: 'uni-university-of-the-pacific' },
  'uni-edunation-arcada-university-of-applied-sciences':
    { name: 'Arcada University of Applied Sciences', slug: 'arcada-university-of-applied-sciences', id: 'uni-arcada-university-of-applied-sciences' },
  'uni-edunation-kajaani-university-of-applied-sciences':
    { name: 'Kajaani University of Applied Sciences', slug: 'kajaani-university-of-applied-sciences', id: 'uni-kajaani-university-of-applied-sciences' },
  'uni-edunation-karelia-university-of-applied-sciences':
    { name: 'Karelia University of Applied Sciences', slug: 'karelia-university-of-applied-sciences', id: 'uni-karelia-university-of-applied-sciences' },
  'uni-edunation-seinäjoki-university-of-applied-sciences':
    { name: 'Seinäjoki University of Applied Sciences', slug: 'seinajoki-university-of-applied-sciences', id: 'uni-seinajoki-university-of-applied-sciences' },
  'uni-edunation-turku-university-of-applied-sciences':
    { name: 'Turku University of Applied Sciences', slug: 'turku-university-of-applied-sciences', id: 'uni-turku-university-of-applied-sciences' },
  'uni-edunation-edusampo':
    { name: 'Edusampo', slug: 'edusampo', id: 'uni-edusampo' },
  'uni-edunation-sasky-college':
    { name: 'Sasky College', slug: 'sasky-college', id: 'uni-sasky-college' },
  'uni-edunation-step-education-step-koulutus':
    { name: 'Step Education (STEP-Koulutus)', slug: 'step-education-step-koulutus', id: 'uni-step-education-step-koulutus' },
  'uni-sweden-admissions-dalarna-university-lg':
    { name: 'Dalarna University', slug: 'dalarna-university', id: 'uni-dalarna-university' },
  'uni-universidad-europea-valencia':
    { name: 'Universidad Europea – Valencia', slug: 'universidad-europea-valencia', id: 'uni-universidad-europea-valencia' },
  'uni-universidad-europea-spain-madrid':
    { name: 'Universidad Europea – Madrid', slug: 'universidad-europea-madrid', id: 'uni-universidad-europea-madrid' },
  'uni-glasgow-caledonian-new-york-collegegcnycmsquare':
    { name: 'Glasgow Caledonian New York College (GCNYC)', slug: 'glasgow-caledonian-new-york-college-gcnyc', id: 'uni-glasgow-caledonian-new-york-college-gcnyc' },
  'uni-notre-dame-de-namur-universityndnumsquare':
    { name: 'Notre Dame de Namur University (NDNU)', slug: 'notre-dame-de-namur-university-ndnu', id: 'uni-notre-dame-de-namur-university-ndnu' },
  'uni-avila-university-gus-inuni':
    { name: 'Avila University', slug: 'avila-university', id: 'uni-avila-university' },
  'uni-elmira-college-under-gus':
    { name: 'Elmira College', slug: 'elmira-college', id: 'uni-elmira-college' },
  'uni-northeastern-university-toronto-through-kaplan':
    { name: 'Northeastern University – Toronto', slug: 'northeastern-university-toronto', id: 'uni-northeastern-university-toronto' },
  'uni-navitas-germany-srh-international-college-lg':
    { name: 'SRH International College', slug: 'srh-international-college', id: 'uni-srh-international-college' },
  'uni-navitas-germany-lancaster-university-leipzig-college-lulc':
    { name: 'Lancaster University Leipzig College (LULC)', slug: 'lancaster-university-leipzig-college', id: 'uni-lancaster-university-leipzig-college' },
  'uni-navitas-netherlands-thpc-the-hague-university-of-applied-sciences-lg':
    { name: 'The Hague University of Applied Sciences (Pathway College)', slug: 'the-hague-university-of-applied-sciences-pathway', id: 'uni-the-hague-university-of-applied-sciences-pathway' },
  'uni-navitas-netherlands-tpc-university-of-twente-lg':
    { name: 'Twente Pathway College (University of Twente)', slug: 'twente-pathway-college', id: 'uni-twente-pathway-college' },
};

// Confirmed duplicate IDs to merge into the surviving record
const MERGE_INTO = {
  'uni-eka-latvia-virtual-class-to-be-checked-about-commission': 'uni-eka-latvia',
  'uni-uc-international-college-ucic-follow-on-commission': 'uni-uc-international-college-ucic',
  'uni-algoma-university-students-from-india-geebee-branches-only-applications-sent-through-associate': 'uni-algoma-university-direct-tie-up-for-rest-of-the-world-except-india',
  'uni-university-of-prince-edward-island-direct-tie-up': 'uni-university-of-prince-edward-island',
  'uni-montpellier-business-school-5-7-backlogs-acceptable-more-backlogs-difficult-for-visa': 'uni-montpellier-business-school',
  'uni-university-of-victoria-ug-only-all-new-applications-will-be-sent-through-kaplan': 'uni-university-of-victoria',
  'uni-coast-mountain-college-formerly-known-as-northwest-community-college-msquare': 'uni-coast-mountain-college',
  'uni-linnaeus-university-lg-except-india-bangladesh-pakistan-and-china': 'uni-linnaeus-university',
  'uni-university-of-oregon-ug-only-msquare': 'uni-university-of-oregon-msquare-ug-only',
  'uni-depaul-university-graduate-ug': 'uni-depaul-university-direct-tie-up',
  'uni-institute-of-technology-carlow-through-educo-wef-15th-march-2023-all-applications-from-india-should-be-sent-directly-to-south-east-technological-university-carlow':
    'uni-south-east-technological-university-ireland-it-carlow-and-wexford-campus-formerly-institute-of-technology-carlow-direct-tie-up',
};

const ACRONYMS = new Set([
  'USA', 'UK', 'UAE', 'NY', 'CA', 'NC', 'SC', 'TX', 'FL', 'IL', 'MA', 'PA', 'OH', 'NJ',
  'UMASS', 'TAMUSA', 'NYFA', 'MDH', 'NIT', 'SHMS', 'BSBI', 'MIUC', 'UEC', 'ESE', 'BHMS',
  'CUNY', 'UCIC', 'GCNYC', 'NDNU', 'LULC', 'SETU', 'VU', 'KTU', 'VMU', 'MRU', 'LSMU',
  'KU', 'KSU', 'LCC', 'SMK', 'VIVES', 'LUT', 'VAMK', 'LAB', 'ESSCA', 'CY', 'FOM', 'ESC',
  'HIM', 'IDEA', 'SAE', 'SRH', 'TU', 'UMBC', 'ELS', 'IT', 'MBA', 'CPS', 'COS', 'IB',
  'A&M', 'II', 'III', 'IV', 'ST', 'SUNY', 'CBU', 'DCU', 'UCC', 'UCD', 'TCD', 'TUM', 'UBC',
  'STEP', 'CEG', 'UP', 'GROUP', 'ESC',
]);
const MINOR_WORDS = new Set(['of', 'and', 'in', 'at', 'the', 'for', 'to', 'on', 'by', 'de', 'di', 'del', 'du', 'da', 'von', 'der', 'la', 'le', 'en']);

function smartTitleCase(str) {
  // Only convert if mostly ALL CAPS (>65% uppercase letters)
  const letters = str.replace(/[^A-Za-z]/g, '');
  const upper = str.replace(/[^A-Z]/g, '');
  if (letters.length < 6 || upper.length / letters.length < 0.72) return str;
  return str
    .toLowerCase()
    .split(/(\s+|\(|-|\/)/)
    .map((tok, idx) => {
      if (!/[a-z]/.test(tok)) return tok;
      const up = tok.toUpperCase();
      if (up === 'UMASS') return 'UMass';
      if (up === 'DEPAUL') return 'DePaul';
      if (ACRONYMS.has(up)) return up;
      if (idx > 0 && MINOR_WORDS.has(tok)) return tok;
      return tok.charAt(0).toUpperCase() + tok.slice(1);
    })
    .join('');
}

function cleanDisplayName(name) {
  let n = String(name || '').trim();
  // Remove GeeBee/application routing clauses
  n = n.replace(/\s*[-–—]*\s*application should be sent to geebee only.*$/i, '');
  n = n.replace(/\s*[-–—]*\s*\(commission.*$/i, '');
  n = n.replace(/\s*[-–—]*\s*commission (is|will be) paid.*$/i, '');
  n = n.replace(/\s*[-–—]*\s*no commission.*$/i, '');
  n = n.replace(/\s*[-–—]*\s*follow on commission.*$/i, '');
  // Remove provider/routing tags
  n = n.replace(/\s*\(EDUCO\)\s*/gi, ' ');
  n = n.replace(/\s*\(LG\)\s*/gi, ' ');
  n = n.replace(/\s*\(LG\s*$/gi, '');
  n = n.replace(/\s*\(Under Gus\)\s*/gi, ' ');
  n = n.replace(/\s*\(GUS\)\s*/gi, ' ');
  n = n.replace(/\s*\(InUni\)\s*/gi, ' ');
  n = n.replace(/\s*\(Kaplan\)\s*/gi, ' ');
  n = n.replace(/\s*\(Study Group\)\s*/gi, ' ');
  n = n.replace(/\s*\(Global Pathway\)\s*/gi, ' ');
  n = n.replace(/\s*[-–—]\s*Shorelight\s*$/gi, '');
  n = n.replace(/\s*\(Except India[^)]*\)\s*/gi, ' ');
  // Remove level/intake tags from institution names
  n = n.replace(/\s*\(\s*(UG|PG|Graduate)\s*(Only|and|&|,|\s|-)*\s*(UG|PG|Direct entry|MBA|MAP)*\s*\)\s*/gi, ' ');
  n = n.replace(/\s*[-–—]\s*(UG|PG|Graduate|Undergraduate)(\s*(&|and|,)\s*(UG|PG|MBA|MAP|Direct entry))*\s*(Only)?\s*$/gi, '');
  n = n.replace(/\s*[-–—]\s*UG\s*Only\s*$/gi, '');
  n = n.replace(/\s*[-–—]\s*Graduate\s*only\s*$/gi, '');
  // Fix spacing & double dashes
  n = n.replace(/\s*--\s*/g, ' – ');
  n = n.replace(/([a-z])\(([A-Z])/g, '$1 ($2');
  n = n.replace(/\s*,\s*,+/g, ', ');
  n = n.replace(/\s{2,}/g, ' ');
  n = n.replace(/\s*[-–—]\s*$/g, '');
  n = n.replace(/\s+,/g, ',');
  n = n.trim();
  // Clean ALL CAPS words
  n = smartTitleCase(n);
  // Restore well-known mixed casing
  n = n.replace(/\bDepaul\b/g, 'DePaul');
  n = n.replace(/\bUmass\b/gi, 'UMass');
  n = n.replace(/\bMdh\b/g, 'MDH');
  n = n.replace(/\bBsbi\b/g, 'BSBI');
  n = n.replace(/\bMiuc\b/g, 'MIUC');
  n = n.replace(/\bNyfa\b/g, 'NYFA');
  n = n.replace(/\bShms\b/g, 'SHMS');
  n = n.replace(/\bEse\b/g, 'ESE');
  n = n.replace(/\bBhms\b/g, 'BHMS');
  n = n.replace(/\bTamusa\b/g, 'TAMUSA');
  n = n.replace(/\bLulc\b/g, 'LULC');
  n = n.replace(/\bUec\b/g, 'UEC');
  n = n.replace(/\bSrh\b/g, 'SRH');
  n = n.replace(/\bUcic\b/g, 'UCIC');
  n = n.replace(/\bEduco\b/g, '');
  // Remove trailing redundant ", <CountryName>" if present before end? Keep clean punctuation only
  n = n.replace(/\s{2,}/g, ' ').replace(/\s*[-–—]\s*$/g, '').trim();
  return n;
}

function slugify(str) {
  return String(str || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

const byId = new Map(raw.universities.map((u) => [u.id, u]));
const changes = [];
const merged = [];
const drafted = [];
const kept = [];

// First merge confirmed duplicates into survivor records
for (const [dupId, targetId] of Object.entries(MERGE_INTO)) {
  const dup = byId.get(dupId);
  const target = byId.get(targetId);
  if (!dup || !target) continue;
  // Preserve any richer non-empty info from dup into target
  if ((!target.officialWebsite || !target.officialWebsite.trim()) && dup.officialWebsite) {
    target.officialWebsite = dup.officialWebsite;
  }
  if ((!target.studyLevels || !target.studyLevels.length) && dup.studyLevels?.length) {
    target.studyLevels = dup.studyLevels;
  }
  if ((!target.subjectAreas || !target.subjectAreas.length) && dup.subjectAreas?.length) {
    target.subjectAreas = dup.subjectAreas;
  }
  merged.push({ removedId: dupId, removedName: dup.name, mergedIntoId: targetId, mergedIntoName: target.name });
  byId.delete(dupId);
}

for (const u of raw.universities) {
  if (!byId.has(u.id)) continue;
  const orig = { id: u.id, slug: u.slug, name: u.name, status: u.publicationStatus };

  // Never touch slug/id of the 10 detailed profile pages (routes already exist)
  if (u.hasDetailedProfile) {
    // Strip unsupported ranking/superlative description copy
    if (u.description && u.description.trim()) {
      changes.push({ type: 'description_cleared', id: u.id, name: u.name, oldDesc: u.description });
      u.description = '';
    }
    kept.push(u);
    continue;
  }

  // Move aggregator / pathway providers to draft
  if (DRAFT_PROVIDER_IDS.has(u.id)) {
    u.publicationStatus = 'draft';
    drafted.push({ id: u.id, name: u.name, country: u.countrySlug });
    kept.push(u);
    continue;
  }

  // Verified Lithuania updates
  if (LITHUANIA_VERIFIED[u.id]) {
    Object.assign(u, LITHUANIA_VERIFIED[u.id]);
    changes.push({ type: 'lithuania_verified', id: u.id, name: u.name, added: LITHUANIA_VERIFIED[u.id] });
  }

  // Clear any non-empty superlative descriptions
  if (u.description && u.description.trim()) {
    changes.push({ type: 'description_cleared', id: u.id, name: u.name, oldDesc: u.description });
    u.description = '';
  }

  // Apply explicit overrides or automated cleanups
  if (EXACT_NAME_OVERRIDES[u.id]) {
    const ov = EXACT_NAME_OVERRIDES[u.id];
    u.name = ov.name;
    u.slug = ov.slug;
    u.id = ov.id;
    if (ov.city) u.city = ov.city;
    if (ov.institutionType) u.institutionType = ov.institutionType;
  } else if (u.publicationStatus !== 'draft') {
    const cleaned = cleanDisplayName(u.name);
    if (cleaned !== u.name) {
      u.name = cleaned;
    }
    // Clean dirty id/slug tokens
    const dirtySlug = /commission|geebee|educo|msquare|kaplan|shorelight|tcollegedayz|howell|market-entry|enrollment-advisory-group|applymalta|direct-tie-up|through-gus|through-els|through-global-education|-lg\b|lg-lg|backlogs|virtual-class|to-be-checked|follow-on|ug-only|graduate-only|ug-and-pg|ug-pg|graduate-ug|ug-shorelight|direct$|formerly-known|inuni|under-gus/i.test(
      `${u.id} ${u.slug}`
    );
    if (dirtySlug) {
      const cleanSlug = slugify(u.name);
      if (cleanSlug) {
        u.slug = cleanSlug;
        u.id = `uni-${cleanSlug}`;
      }
    }
  }

  // Clear country-name placeholders left in city field? Leave raw JSON untouched if consumers expect it, OR keep blank!
  if (u.city === u.countryName || u.city === 'United States') {
    u.city = '';
  }

  if (orig.id !== u.id || orig.slug !== u.slug || orig.name !== u.name) {
    changes.push({ type: 'cleaned', before: orig, after: { id: u.id, slug: u.slug, name: u.name } });
  }
  kept.push(u);
}

// Guarantee unique slugs and ids across published records (append countrySlug if needed)
const usedSlugs = new Map();
const usedIds = new Map();
for (const u of kept) {
  if (u.publicationStatus === 'draft') continue;
  let baseSlug = u.slug;
  if (usedSlugs.has(baseSlug)) {
    const candidate = `${baseSlug}-${u.countrySlug}`;
    u.slug = usedSlugs.has(candidate) ? `${candidate}-${usedSlugs.size}` : candidate;
    u.id = `uni-${u.slug}`;
  }
  usedSlugs.set(u.slug, u.id);
  usedIds.set(u.id, u.slug);
}

// Check residual normalized exact duplicates (same country + name)
const norm = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const pub = kept.filter((u) => u.publicationStatus === 'published');
const byKey = new Map();
for (const u of pub) {
  const k = `${u.countrySlug}::${norm(u.name)}`;
  if (!byKey.has(k)) byKey.set(k, []);
  byKey.get(k).push(u);
}
const residualDupes = [...byKey.entries()].filter(([, arr]) => arr.length > 1).map(([k, arr]) => ({ k, items: arr.map((x) => ({ id: x.id, name: x.name })) }));

// Check residual bad keywords in published records
const badRe = /commission|geebee|gee\s*bee|educo|shorelight|kaplan|msquare|tcollegedayz|howell|sub-?agent|tie-?up|backlog|virtual\s*class|to\s*be\s*check|application\s*should|follow[- ]on|\(lg\)|-lg\b|john\s+hopkins|lousiana|market[- ]entry|enrollment[- ]advisory|applymalta|through[- ]gus|under[- ]gus|inuni|ug[- ]only|graduate[- ]only|rest\s+of\s+the\s+world|except\s+india|formerly\s+known/i;
const residualBad = pub.filter((u) => badRe.test(`${u.id} | ${u.slug} | ${u.name} | ${u.description || ''}`));

raw.universities = kept;
raw.totalRecords = kept.length;
raw.publishedCount = pub.length;
raw.detailedProfilesCount = pub.filter((u) => u.hasDetailedProfile).length;

fs.writeFileSync(DATASET_PATH, JSON.stringify(raw, null, 2) + '\n', 'utf8');
const report = {
  originalCount,
  newTotalRecords: kept.length,
  newPublishedCount: pub.length,
  newDraftCount: kept.length - pub.length,
  mergedCount: merged.length,
  draftedProvidersCount: drafted.length,
  changedCount: changes.length,
  residualDupes,
  residualBad: residualBad.map((u) => ({ id: u.id, slug: u.slug, name: u.name, country: u.countrySlug })),
  merged,
  drafted,
  changes,
};
fs.writeFileSync(REPORT_PATH, JSON.stringify(report, null, 2));
console.log(JSON.stringify({
  originalCount,
  newTotalRecords: kept.length,
  newPublishedCount: pub.length,
  newDraftCount: kept.length - pub.length,
  mergedCount: merged.length,
  draftedProvidersCount: drafted.length,
  changedCount: changes.length,
  residualDupes,
  residualBadCount: residualBad.length,
  residualBadSample: residualBad.slice(0, 10).map((u) => ({ id: u.id, name: u.name })),
}, null, 2));
