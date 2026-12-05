import puppeteer from 'puppeteer-core';
import http from 'http';
import fs from 'fs';
import path from 'path';
import enquiryHandler from '../api/enquiry.js';

const DIST_DIR = path.resolve('dist');
const LEADS_FILE = path.resolve('client-content/leads/enquiries.json');
const ARTIFACTS_DIR = 'C:/Users/ACER/.gemini/antigravity/brain/6a0361a6-ccbe-4f53-a463-b2d5ee259bd4/lithuania-study-visa';
const PORT = 4405;

if (!fs.existsSync(ARTIFACTS_DIR)) {
  fs.mkdirSync(ARTIFACTS_DIR, { recursive: true });
}

function findEdgeBinary() {
  const edgePaths = [
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  ];
  for (const p of edgePaths) {
    if (fs.existsSync(p)) return p;
  }
  return null;
}

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
};

const EXPECTED_INSTITUTIONS = [
  { name: 'Vilnius University (VU)', city: 'Vilnius', levels: ['Doctorate', 'Masters', 'Bachelors'] },
  { name: 'Kaunas University of Technology (KTU)', city: 'Kaunas', levels: ['Doctorate', 'Masters'] },
  { name: 'Vilnius Gediminas Technical University (VILNIUS TECH)', city: 'Vilnius', levels: ['Doctorate', 'Masters'] },
  { name: 'Vytautas Magnus University (VMU)', city: 'Kaunas', levels: [] },
  { name: 'Mykolas Romeris University (MRU)', city: 'Vilnius, Kaunas', levels: [] },
  { name: 'Lithuanian University of Health Sciences (LSMU)', city: 'Kaunas', levels: ['MBBS', 'Masters', 'Doctorate'] },
  { name: 'Klaipėda University (KU)', city: 'Klaipėda', levels: [] },
  { name: 'ISM University of Management and Economics', city: 'Vilnius', levels: [] },
  { name: 'Kazimieras Simonavičius University (KSU)', city: 'Vilnius', levels: [] },
  { name: 'LCC International University', city: 'Klaipėda', levels: [] },
  { name: 'SMK College of Applied Sciences', city: 'Vilnius, Kaunas, Klaipėda', levels: [] },
];

let totalTests = 0;
let passedTests = 0;
let failedTests = 0;

function assert(condition, message, detail = '') {
  totalTests++;
  if (condition) {
    passedTests++;
    console.log(`  [PASS] ${message}`);
  } else {
    failedTests++;
    console.error(`  [FAIL] ${message}${detail ? ' — ' + detail : ''}`);
  }
}

async function main() {
  console.log('=== Lithuania Bachelor’s / Master’s Study Visa Verification ===\n');

  const originalLeads = fs.existsSync(LEADS_FILE) ? fs.readFileSync(LEADS_FILE, 'utf8') : null;
  const capturedPayloads = [];

  const server = http.createServer(async (req, res) => {
    const reqUrl = (req.url || '/').split('?')[0];
    if (reqUrl === '/api/enquiry' && req.method === 'POST') {
      let body = '';
      req.on('data', (chunk) => { body += chunk; });
      req.on('end', async () => {
        try {
          req.body = JSON.parse(body);
          capturedPayloads.push(req.body);
          const mockRes = {
            statusCode: 200,
            headers: {},
            setHeader(k, v) { this.headers[k] = v; },
            status(code) { this.statusCode = code; return this; },
            json(obj) {
              res.writeHead(this.statusCode, { 'Content-Type': 'application/json', ...this.headers });
              res.end(JSON.stringify(obj));
            },
          };
          await enquiryHandler(req, mockRes);
        } catch (err) {
          res.writeHead(500, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ success: false, message: err.message }));
        }
      });
      return;
    }

    if (reqUrl === '/_vercel/insights/script.js') {
      res.writeHead(200, { 'Content-Type': 'text/javascript; charset=utf-8' });
      res.end('/* local test stub */');
      return;
    }

    let cleanUrl = decodeURIComponent(reqUrl);
    if (cleanUrl.endsWith('/')) cleanUrl += 'index.html';
    let filePath = path.join(DIST_DIR, cleanUrl);
    if (!fs.existsSync(filePath) && fs.existsSync(filePath + '.html')) {
      filePath += '.html';
    }
    if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
      const ext = path.extname(filePath).toLowerCase();
      res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
      res.end(fs.readFileSync(filePath));
    } else {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('Not Found: ' + cleanUrl);
    }
  });

  await new Promise((resolve) => server.listen(PORT, resolve));

  const edgePath = findEdgeBinary();
  if (!edgePath) throw new Error('Microsoft Edge binary not found.');
  const browser = await puppeteer.launch({
    executablePath: edgePath,
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  const consoleErrors = [];
  const pageErrors = [];
  const failedRequests = [];

  try {
    const page = await browser.newPage();
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });
    page.on('pageerror', (err) => pageErrors.push(err.message));
    page.on('requestfailed', (req) => failedRequests.push(`${req.url()}: ${req.failure()?.errorText || 'failed'}`));

    // -----------------------------------------------------------------------
    // 1. NORMAL NAVIGATION: Homepage -> Study Abroad -> Bachelor's & Master's Abroad
    // -----------------------------------------------------------------------
    console.log('--- 1. Entry Point A: Nav -> Study Abroad -> Bachelor’s & Master’s Abroad ---');
    await page.setViewport({ width: 1366, height: 800 });
    await page.goto(`http://localhost:${PORT}/`, { waitUntil: 'networkidle0' });

    await Promise.all([
      page.waitForNavigation({ waitUntil: 'networkidle0' }),
      page.evaluate(() => {
        const link = document.querySelector('a[href="/study-abroad/"]');
        if (!link) throw new Error('Study Abroad dropdown link missing');
        link.click();
      }),
    ]);
    assert(page.url().includes('/study-abroad/'), 'Navigated to /study-abroad/ via Bachelor’s and Master’s Abroad');

    const studyAbroadDir = await page.evaluate(() => {
      const cards = Array.from(document.querySelectorAll('#countries-grid a[href^="/study-abroad/"]'));
      const lithuaniaLinks = cards.filter((a) => a.getAttribute('href') === '/study-abroad/lithuania/');
      const optionLithuania = Array.from(document.querySelectorAll('#form-country option')).filter((o) => o.value === 'lithuania');
      const serviceOptions = Array.from(document.querySelectorAll('#form-service option')).map((o) => o.value);
      const tileHeights = cards.slice(-4).map((a) => Math.round(a.closest('[data-country-card]')?.getBoundingClientRect().height || 0));
      const lithTile = lithuaniaLinks[0]?.closest('[data-country-card]');
      const flagImg = lithTile?.querySelector('img');
      return {
        totalCountries: cards.length,
        lithuaniaCount: lithuaniaLinks.length,
        lithuaniaLabel: lithuaniaLinks[0]?.querySelector('.country-name')?.textContent?.trim(),
        flagSrc: flagImg?.getAttribute('src'),
        flagOk: Boolean(flagImg && flagImg.complete && flagImg.naturalWidth > 0),
        dropdownCount: optionLithuania.length,
        serviceOptions,
        tileHeights,
      };
    });

    assert(studyAbroadDir.totalCountries === 37, `Study Abroad shows 37 published destinations (actual: ${studyAbroadDir.totalCountries})`);
    assert(studyAbroadDir.lithuaniaCount === 1 && studyAbroadDir.lithuaniaLabel === 'Lithuania', 'Lithuania appears once in Study Abroad directory');
    assert(studyAbroadDir.flagOk && studyAbroadDir.flagSrc === '/assets/flags/lt.svg', `Lithuania flag SVG renders cleanly (${studyAbroadDir.flagSrc})`);
    assert(studyAbroadDir.dropdownCount === 1, 'Lithuania appears once in Bachelor’s/Master’s consultation country dropdown');
    assert(
      studyAbroadDir.serviceOptions.includes('bachelors-abroad') && studyAbroadDir.serviceOptions.includes('masters-abroad'),
      'Study Abroad consultation form includes Bachelor’s Abroad and Master’s Abroad options'
    );
    assert(
      studyAbroadDir.tileHeights.every((h) => h >= 52 && h <= 60),
      `Lithuania tile matches neighbouring tile heights (${studyAbroadDir.tileHeights.join(', ')}px)`
    );

    // Search filter check on /study-abroad/
    await page.type('#country-search-input', 'Lithuania');
    const searchMatch = await page.evaluate(() => {
      const visible = Array.from(document.querySelectorAll('[data-country-card]')).filter((el) => !el.classList.contains('hidden'));
      return visible.map((el) => el.getAttribute('data-country-name'));
    });
    assert(searchMatch.length === 1 && searchMatch[0] === 'lithuania', 'Typing "Lithuania" isolates Lithuania destination card');

    await page.screenshot({ path: path.join(ARTIFACTS_DIR, 'study-abroad-lithuania-1366px.png') });

    // Click Lithuania card to navigate to /study-abroad/lithuania/
    await Promise.all([
      page.waitForNavigation({ waitUntil: 'networkidle0' }),
      page.click('a[href="/study-abroad/lithuania/"]'),
    ]);
    assert(page.url().endsWith('/study-abroad/lithuania/'), 'Clicking Lithuania card opens /study-abroad/lithuania/');

    // -----------------------------------------------------------------------
    // 2. VERIFY ALL 11 INSTITUTIONS, DIACRITICS, ABBREVIATIONS & ORDER
    // -----------------------------------------------------------------------
    console.log('\n--- 2. Verifying Lithuania Country Page & All 11 Institutions ---');
    // Scroll down and back up so below-the-fold lazy images load cleanly for verification
    await page.evaluate(async () => {
      window.scrollTo(0, document.body.scrollHeight);
      await new Promise((r) => setTimeout(r, 350));
      window.scrollTo(0, 0);
    });
    await page.waitForFunction(() => Array.from(document.querySelectorAll('img')).every((i) => i.complete && i.naturalWidth > 0), { timeout: 5000 }).catch(() => {});

    const lithPageAudit = await page.evaluate(() => {
      const h1Text = document.querySelector('h1')?.textContent?.replace(/\s+/g, ' ').trim() || '';
      const imgs = Array.from(document.querySelectorAll('img'));
      const brokenImgs = imgs.filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.getAttribute('src'));
      const cards = Array.from(document.querySelectorAll('#universities [data-university-card]'));
      const rendered = cards.map((card) => {
        const title = card.querySelector('.uni-toggle-btn h3')?.textContent?.trim() || '';
        const pillText = card.querySelector('.uni-drawer span')?.textContent?.replace(/\s+/g, ' ').trim() || '';
        const badges = Array.from(card.querySelectorAll('.uni-drawer .pt-1 > span')).map((s) => s.textContent?.trim());
        const cta = card.querySelector('.uni-drawer a[href*="/contact/"]')?.getAttribute('href') || '';
        const officialPortal = card.querySelector('.uni-drawer a[href^="http"]')?.getAttribute('href') || '';
        return { title, pillText, badges, cta, officialPortal };
      });
      const selectedService = document.getElementById('form-service')?.value;
      const selectedCountry = document.getElementById('form-country')?.value;
      const fullCatalogLink = document.querySelector('a[href="/universities/?country=lithuania"]')?.getAttribute('href');
      return { h1Text, brokenImgs, rendered, selectedService, selectedCountry, fullCatalogLink };
    });

    assert(lithPageAudit.h1Text.includes('Study in Lithuania'), `Hero H1 renders cleanly: "${lithPageAudit.h1Text}"`);
    assert(lithPageAudit.brokenImgs.length === 0, 'All images (flag & Vilnius skyline) loaded without broken images', lithPageAudit.brokenImgs.join(', '));
    assert(lithPageAudit.selectedService === 'study-visa' && lithPageAudit.selectedCountry === 'lithuania', `Sidebar enquiry form pre-selects study-visa + lithuania (${lithPageAudit.selectedService}, ${lithPageAudit.selectedCountry})`);
    assert(lithPageAudit.fullCatalogLink === '/universities/?country=lithuania', 'Full catalog link points to /universities/?country=lithuania');
    assert(lithPageAudit.rendered.length === 11, `Rendered all 11 Lithuania institutions (actual: ${lithPageAudit.rendered.length})`);

    EXPECTED_INSTITUTIONS.forEach((exp, idx) => {
      const actual = lithPageAudit.rendered[idx];
      const expectedPill = `Lithuania • ${exp.city}`.toLowerCase();
      assert(
        actual && actual.title === exp.name && actual.pillText.toLowerCase() === expectedPill,
        `#${idx + 1} matches exact name, diacritics, omission & city: "${exp.name}" [${exp.city}]`,
        actual ? `Got name="${actual.title}", pill="${actual.pillText}"` : 'Missing card'
      );
      if (exp.levels.length === 0) {
        assert(actual && actual.badges.length === 0, `#${idx + 1} does not infer unverified study level badges`, `Got: ${JSON.stringify(actual?.badges)}`);
      }
      assert(!actual?.title.includes('—'), `#${idx + 1} has no dash placeholder rendered in name`);
    });

    // Test Accordion Expand/Collapse, Single Open Policy & Keyboard Focus on Vilnius Tech & SMK
    const btns = await page.$$('#universities .uni-toggle-btn');
    await btns[2].focus();
    await page.keyboard.press('Enter'); // Expand Vilnius Gediminas Technical University (VILNIUS TECH)
    const afterEnter = await page.evaluate(() => {
      const b = document.querySelectorAll('#universities .uni-toggle-btn');
      return {
        focusedTag: document.activeElement?.tagName,
        vtuExpanded: b[2]?.getAttribute('aria-expanded'),
        drawerVisible: !document.querySelectorAll('#universities .uni-drawer')[2]?.classList.contains('hidden'),
      };
    });
    assert(afterEnter.vtuExpanded === 'true' && afterEnter.drawerVisible, 'Keyboard Enter expands VILNIUS TECH accordion cleanly');

    await btns[10].click(); // Expand SMK College of Applied Sciences
    const afterSmkClick = await page.evaluate(() => {
      const b = document.querySelectorAll('#universities .uni-toggle-btn');
      return {
        vtuExpandedNow: b[2]?.getAttribute('aria-expanded'),
        smkExpandedNow: b[10]?.getAttribute('aria-expanded'),
      };
    });
    assert(afterSmkClick.vtuExpandedNow === 'false' && afterSmkClick.smkExpandedNow === 'true', 'Expanding another institution closes previous accordion');

    await page.screenshot({ path: path.join(ARTIFACTS_DIR, 'lithuania-country-desktop-1366px.png'), fullPage: false });

    // Scroll to universities section and capture full section view
    await page.evaluate(() => document.getElementById('universities')?.scrollIntoView({ behavior: 'instant', block: 'start' }));
    await page.screenshot({ path: path.join(ARTIFACTS_DIR, 'lithuania-universities-desktop-1366px.png') });

    // Exercise "Get Application Guidance" enquiry action & return navigation
    const ksuBtn = btns[8]; // Kazimieras Simonavičius University (KSU)
    await ksuBtn.click();
    const ksuGuidanceHref = await page.evaluate(() => {
      const card = document.querySelectorAll('#universities [data-university-card]')[8];
      return card.querySelector('a[href*="/contact/"]')?.getAttribute('href');
    });
    assert(
      ksuGuidanceHref && decodeURIComponent(ksuGuidanceHref).includes('country=lithuania') && decodeURIComponent(ksuGuidanceHref).includes('Kazimieras Simonavičius University (KSU)'),
      `Institution CTA carries Lithuania + university with diacritics (${ksuGuidanceHref})`
    );

    await Promise.all([
      page.waitForNavigation({ waitUntil: 'networkidle0' }),
      page.evaluate(() => {
        const card = document.querySelectorAll('#universities [data-university-card]')[8];
        card.querySelector('a[href*="/contact/"]').click();
      }),
    ]);
    const contactPrefill = await page.evaluate(() => ({
      url: window.location.href,
      service: document.getElementById('form-service')?.value,
      country: document.getElementById('form-country')?.value,
      university: document.getElementById('form-university')?.value,
      banner: document.getElementById('context-banner-text')?.textContent?.trim(),
    }));
    assert(
      contactPrefill.service === 'study-visa' &&
      contactPrefill.country === 'lithuania' &&
      contactPrefill.university === 'Kazimieras Simonavičius University (KSU)' &&
      contactPrefill.banner?.includes('LITHUANIA'),
      'Contact page EnquiryForm pre-fills study-visa, lithuania, and institution name',
      JSON.stringify(contactPrefill)
    );

    // Return navigation
    await Promise.all([
      page.waitForNavigation({ waitUntil: 'networkidle0' }),
      page.goBack(),
    ]);
    assert(page.url().endsWith('/study-abroad/lithuania/'), 'Return navigation returns cleanly to /study-abroad/lithuania/');

    // -----------------------------------------------------------------------
    // 3. ENTRY POINT B: /universities/ + Bachelor's & Master's Filtering + Enquiry Form Submissions
    // -----------------------------------------------------------------------
    console.log('\n--- 3. Entry Point B: Global University Directory (/universities/) ---');
    await Promise.all([
      page.waitForNavigation({ waitUntil: 'networkidle0' }),
      page.click('a[href="/universities/?country=lithuania"]'),
    ]);

    const uniAllCheck = await page.evaluate(() => {
      const options = Array.from(document.querySelectorAll('#filter-country option'));
      const lithOpts = options.filter((o) => o.value === 'lithuania').map((o) => o.textContent?.trim());
      const visibleCards = Array.from(document.querySelectorAll('.university-item')).filter((el) => el.style.display !== 'none');
      return {
        lithOpts,
        visibleCount: visibleCards.length,
        names: visibleCards.map((el) => el.querySelector('.uni-toggle-btn h3')?.textContent?.trim()),
      };
    });
    assert(uniAllCheck.lithOpts.length === 1 && uniAllCheck.lithOpts[0].includes('Lithuania (11)'), `Country filter lists Lithuania (11) once: ${uniAllCheck.lithOpts}`);
    assert(uniAllCheck.visibleCount === 11, `Filtering /universities/ to Lithuania displays all 11 institutions (actual: ${uniAllCheck.visibleCount})`);
    assert(
      EXPECTED_INSTITUTIONS.every((e, i) => uniAllCheck.names[i] === e.name),
      '/universities/?country=lithuania preserves exact supplied institution order 1..11'
    );

    await page.screenshot({ path: path.join(ARTIFACTS_DIR, 'universities-lithuania-1366px.png') });

    // Filter to Bachelors
    await page.select('#filter-degree', 'bachelors');
    const bachelorsCheck = await page.evaluate(() => {
      const visibleCards = Array.from(document.querySelectorAll('.university-item')).filter((el) => el.style.display !== 'none');
      return {
        url: window.location.search,
        names: visibleCards.map((el) => el.querySelector('.uni-toggle-btn h3')?.textContent?.trim()),
      };
    });
    assert(
      bachelorsCheck.url.includes('level=bachelors') &&
      bachelorsCheck.names.length === 1 &&
      bachelorsCheck.names[0] === 'Vilnius University (VU)',
      `Filtering Bachelors shows only verified Bachelor’s institution (VU) without inferring unverified ones (${JSON.stringify(bachelorsCheck)})`
    );

    // Filter to Masters
    await page.select('#filter-degree', 'masters');
    const mastersCheck = await page.evaluate(() => {
      const visibleCards = Array.from(document.querySelectorAll('.university-item')).filter((el) => el.style.display !== 'none');
      return {
        url: window.location.search,
        names: visibleCards.map((el) => el.querySelector('.uni-toggle-btn h3')?.textContent?.trim()),
      };
    });
    assert(
      mastersCheck.url.includes('level=masters') &&
      mastersCheck.names.length === 4 &&
      mastersCheck.names.includes('Vilnius University (VU)') &&
      mastersCheck.names.includes('Kaunas University of Technology (KTU)') &&
      mastersCheck.names.includes('Vilnius Gediminas Technical University (VILNIUS TECH)') &&
      mastersCheck.names.includes('Lithuanian University of Health Sciences (LSMU)'),
      `Filtering Masters shows all 4 verified Master’s institutions without inferring unverified ones (${JSON.stringify(mastersCheck)})`
    );

    // Submit real enquiry tests for Bachelor's Abroad + Lithuania and Master's Abroad + Lithuania
    for (const svc of ['bachelors-abroad', 'masters-abroad']) {
      await page.goto(`http://localhost:${PORT}/study-abroad/`, { waitUntil: 'networkidle0' });
      await page.select('#form-service', svc);
      await page.select('#form-country', 'lithuania');
      await page.type('#form-full-name', 'QA Test Applicant');
      await page.type('#form-phone', '9876543210');
      await page.type('#form-email', 'qa-test@visaconvention.com');
      await page.click('#form-consent');
      await page.click('#enquiry-submit-btn');
      await page.waitForFunction(() => !document.getElementById('enquiry-success-view')?.classList.contains('hidden'), { timeout: 5000 });
      const last = capturedPayloads[capturedPayloads.length - 1];
      assert(last?.service === svc && last?.targetCountry === 'lithuania', `Study Abroad enquiry carries ${svc} + lithuania`);
    }

    // -----------------------------------------------------------------------
    // 4. SIDE-BY-SIDE COMPARISON WITH EXISTING COUNTRIES + STUDY IN EUROPE
    // -----------------------------------------------------------------------
    console.log('\n--- 4. Side-by-Side Comparison (Lithuania vs Latvia/Canada) & Responsive Audit ---');
    await page.goto(`http://localhost:${PORT}/study-in-europe/`, { waitUntil: 'networkidle0' });
    const europeCheck = await page.evaluate(() => {
      const cards = document.querySelectorAll('[data-country-card] a[href^="/study-abroad/"]');
      const lithLinks = document.querySelectorAll('[data-country-card] a[href="/study-abroad/lithuania/"]');
      return {
        h1: document.querySelector('h1')?.textContent?.replace(/\s+/g, ' ').trim(),
        totalEuropeCards: cards.length,
        lithCount: lithLinks.length,
      };
    });
    assert(europeCheck.totalEuropeCards === 26 && europeCheck.lithCount === 1, `Study in Europe renders 26 nations including Lithuania once (${JSON.stringify(europeCheck)})`);
    assert(europeCheck.h1?.includes('26 Supported Nations'), `Study in Europe hero displays dynamic 26 count (${europeCheck.h1})`);

    // Existing Latvia & Canada pages remain healthy
    for (const slug of ['latvia', 'canada']) {
      await page.goto(`http://localhost:${PORT}/study-abroad/${slug}/`, { waitUntil: 'networkidle0' });
      const ok = await page.evaluate(() => ({
        h1: document.querySelector('h1')?.textContent?.trim(),
        uniCount: document.querySelectorAll('#universities [data-university-card]').length,
        overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
      }));
      assert(ok.uniCount > 0 && !ok.overflow, `Existing country /study-abroad/${slug}/ works cleanly (${ok.uniCount} universities, 0 overflow)`);
    }

    // Responsive check across Phone (360px), Tablet (768px), Desktop (1280px, 1366px)
    const viewports = [
      { label: 'phone-360px', width: 360, height: 740 },
      { label: 'tablet-768px', width: 768, height: 1024 },
      { label: 'desktop-1280px', width: 1280, height: 800 },
      { label: 'desktop-1366px', width: 1366, height: 768 },
    ];

    for (const vp of viewports) {
      await page.setViewport({ width: vp.width, height: vp.height });
      await page.goto(`http://localhost:${PORT}/study-abroad/lithuania/`, { waitUntil: 'networkidle0' });

      // Expand VILNIUS TECH (#3) and SMK (#11) to test long name wrapping + multi-city badge
      await page.evaluate(() => {
        const b = document.querySelectorAll('#universities .uni-toggle-btn');
        b[10]?.click();
      });

      const metrics = await page.evaluate(() => {
        const btns = Array.from(document.querySelectorAll('#universities .uni-toggle-btn'));
        const vtuBtn = btns[2];
        const vtuH3 = vtuBtn?.querySelector('h3');
        const vtuChevron = vtuBtn?.querySelector('.uni-chevron-circle');
        const vtuRect = vtuH3?.getBoundingClientRect();
        const chevRect = vtuChevron?.getBoundingClientRect();
        const vtuClipped = vtuH3 ? (vtuH3.scrollHeight > vtuH3.clientHeight + 2) : false;
        const smkBtn = btns[10];
        const smkHeight = smkBtn?.getBoundingClientRect().height || 0;
        const headerRect = document.querySelector('header')?.getBoundingClientRect();
        const breadcrumbRect = document.querySelector('main')?.parentElement ? document.querySelector('.page-header-gap')?.getBoundingClientRect() : null;
        return {
          overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
          scrollWidth: document.documentElement.scrollWidth,
          clientWidth: document.documentElement.clientWidth,
          vtuText: vtuH3?.textContent?.trim(),
          vtuClipped,
          vtuOverlap: Boolean(vtuRect && chevRect && vtuRect.right > chevRect.left + 1),
          smkDrawerOverflow: Boolean(document.querySelectorAll('#universities .uni-drawer')[10]?.scrollWidth > document.querySelectorAll('#universities .uni-drawer')[10]?.clientWidth + 1),
          smkBtnHeight: Math.round(smkHeight),
          vtuBtnHeight: Math.round(vtuBtn?.getBoundingClientRect().height || 0),
          topGap: headerRect && breadcrumbRect ? Math.round(breadcrumbRect.top - headerRect.bottom) : null,
        };
      });

      assert(!metrics.overflow, `[${vp.label}] Zero horizontal overflow on /study-abroad/lithuania/ (${metrics.scrollWidth}/${metrics.clientWidth})`);
      assert(!metrics.vtuClipped && !metrics.vtuOverlap, `[${vp.label}] Long VILNIUS TECH title wraps cleanly without clipping or overlapping chevron`);
      assert(!metrics.smkDrawerOverflow, `[${vp.label}] Multi-city SMK drawer ("Vilnius, Kaunas, Klaipėda") has zero internal overflow`);
      assert(metrics.vtuBtnHeight >= 48 && metrics.smkBtnHeight >= 48, `[${vp.label}] Touch target height >= 48px (VTU=${metrics.vtuBtnHeight}px, SMK=${metrics.smkBtnHeight}px)`);

      if (vp.label === 'phone-360px' || vp.label === 'tablet-768px') {
        await page.evaluate(() => document.getElementById('universities')?.scrollIntoView({ behavior: 'instant', block: 'start' }));
        await page.screenshot({ path: path.join(ARTIFACTS_DIR, `lithuania-${vp.label}.png`) });
      }
    }

    // Side-by-side comparison capture of Latvia at 360px & 1366px
    await page.setViewport({ width: 360, height: 740 });
    await page.goto(`http://localhost:${PORT}/study-abroad/latvia/`, { waitUntil: 'networkidle0' });
    await page.evaluate(() => document.getElementById('universities')?.scrollIntoView({ behavior: 'instant', block: 'start' }));
    await page.screenshot({ path: path.join(ARTIFACTS_DIR, 'latvia-comparison-phone-360px.png') });

    assert(consoleErrors.length === 0, `Zero browser console errors (actual: ${consoleErrors.length})`, consoleErrors.join('; '));
    assert(pageErrors.length === 0, `Zero uncaught page errors (actual: ${pageErrors.length})`, pageErrors.join('; '));
    assert(failedRequests.length === 0, `Zero failed HTTP requests (actual: ${failedRequests.length})`, failedRequests.join('; '));

    fs.writeFileSync(
      path.join(ARTIFACTS_DIR, 'audit-results.json'),
      JSON.stringify({ totalTests, passedTests, failedTests, lithPageAudit, bachelorsCheck, mastersCheck }, null, 2)
    );
  } finally {
    if (originalLeads !== null) {
      fs.writeFileSync(LEADS_FILE, originalLeads, 'utf8');
    }
    await browser.close();
    server.close();
  }

  console.log(`\n=== SUMMARY: ${passedTests}/${totalTests} passed, ${failedTests} failed ===`);
  if (failedTests > 0) process.exit(1);
}

main().catch((err) => {
  console.error('Test failed:', err);
  process.exit(1);
});
