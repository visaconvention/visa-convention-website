import puppeteer from 'puppeteer-core';
import http from 'http';
import fs from 'fs';
import path from 'path';
import enquiryHandler from '../api/enquiry.js';

const DIST_DIR = path.resolve('dist');
const LEADS_FILE = path.resolve('client-content/leads/enquiries.json');
const ARTIFACTS_DIR = 'C:/Users/ACER/.gemini/antigravity/brain/6a0361a6-ccbe-4f53-a463-b2d5ee259bd4/tourist-visa-regions';
const PORT = 4401;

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

const EXPECTED_REGIONS = [
  {
    name: 'Asia',
    countries: [
      'Afghanistan', 'Armenia', 'Azerbaijan', 'Bahrain', 'Bangladesh', 'Bhutan', 'Brunei', 'Cambodia', 'China', 'Cyprus',
      'Georgia', 'Indonesia', 'Iran', 'Iraq', 'Israel', 'Japan', 'Jordan', 'Kazakhstan', 'Kuwait', 'Kyrgyzstan',
      'Laos', 'Malaysia', 'Maldives', 'Mongolia', 'Myanmar', 'Nepal', 'North Korea', 'Oman', 'Philippines', 'Qatar',
      'Russia', 'Saudi Arabia', 'Singapore', 'South Korea', 'Sri Lanka', 'Syria', 'Tajikistan', 'Thailand', 'Turkey', 'Turkmenistan',
      'United Arab Emirates (Dubai, Abu Dhabi)', 'Uzbekistan', 'Vietnam', 'Yemen',
    ],
  },
  {
    name: 'Europe',
    countries: [
      'Albania', 'Andorra', 'Austria', 'Belarus', 'Belgium', 'Bosnia and Herzegovina', 'Bulgaria', 'Croatia', 'Czechia', 'Denmark',
      'Estonia', 'Finland', 'France', 'Germany', 'Greece', 'Hungary', 'Iceland', 'Ireland', 'Italy', 'Latvia',
      'Liechtenstein', 'Lithuania', 'Luxembourg', 'Malta', 'Moldova', 'Monaco', 'Montenegro', 'Netherlands', 'North Macedonia', 'Norway',
      'Poland', 'Portugal', 'Romania', 'Russia (transcontinental)', 'San Marino', 'Serbia', 'Slovakia', 'Slovenia', 'Spain', 'Sweden',
      'Switzerland', 'Ukraine', 'United Kingdom', 'Vatican City',
    ],
  },
  {
    name: 'North America',
    countries: ['Canada', 'Mexico', 'United States'],
  },
  {
    name: 'South America',
    countries: ['Brazil', 'Argentina', 'Colombia', 'Peru'],
  },
  {
    name: 'Oceania',
    countries: ['Australia', 'New Zealand'],
  },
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
  console.log('=== Tourist Visa Regional Directory Verification ===\n');

  const originalLeads = fs.existsSync(LEADS_FILE) ? fs.readFileSync(LEADS_FILE, 'utf8') : null;
  let capturedPayloads = [];

  const server = http.createServer(async (req, res) => {
    const cleanUrl = (req.url || '/').split('?')[0];

    if (cleanUrl === '/api/enquiry') {
      let body = '';
      req.on('data', (chunk) => { body += chunk; });
      req.on('end', async () => {
        try {
          const parsed = body ? JSON.parse(body) : {};
          capturedPayloads.push(parsed);
          const mockReq = { method: req.method, body: parsed };
          const mockRes = {
            _status: 200,
            setHeader: (k, v) => res.setHeader(k, v),
            status(code) { this._status = code; return this; },
            json(obj) {
              res.writeHead(this._status, { 'Content-Type': 'application/json' });
              res.end(JSON.stringify(obj));
              return res;
            },
          };
          await enquiryHandler(mockReq, mockRes);
        } catch (err) {
          res.writeHead(500, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ success: false, message: err.message }));
        }
      });
      return;
    }

    // Serve minimal stub for Vercel Analytics on local static server if requested
    if (cleanUrl.startsWith('/_vercel/')) {
      res.writeHead(200, { 'Content-Type': 'text/javascript; charset=utf-8' });
      res.end('/* vercel analytics stub */');
      return;
    }

    let reqPath = decodeURI(cleanUrl);
    if (reqPath.endsWith('/')) reqPath += 'index.html';
    let filePath = path.join(DIST_DIR, reqPath);
    if (!fs.existsSync(filePath) && fs.existsSync(filePath + '.html')) {
      filePath += '.html';
    } else if (!fs.existsSync(filePath) && fs.existsSync(path.join(filePath, 'index.html'))) {
      filePath = path.join(filePath, 'index.html');
    }

    if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
      const ext = path.extname(filePath).toLowerCase();
      res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
      fs.createReadStream(filePath).pipe(res);
    } else {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('404 Not Found');
    }
  });

  await new Promise((resolve) => server.listen(PORT, resolve));
  console.log(`Server running at http://localhost:${PORT}`);

  const edgePath = findEdgeBinary();
  if (!edgePath) throw new Error('Edge executable not found');

  const browser = await puppeteer.launch({
    executablePath: edgePath,
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  const page = await browser.newPage();

  const consoleErrors = [];
  const pageErrors = [];
  const failedRequests = [];

  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      consoleErrors.push(msg.text());
    }
  });
  page.on('pageerror', (err) => {
    pageErrors.push(err.message);
  });
  page.on('requestfailed', (req) => {
    failedRequests.push(`${req.url()} (${req.failure()?.errorText || 'failed'})`);
  });
  page.on('response', (res) => {
    if (res.status() >= 400 && !res.url().includes('/api/enquiry')) {
      failedRequests.push(`${res.url()} (HTTP ${res.status()})`);
    }
  });

  try {
    // -------------------------------------------------------------------------
    // 1. Open Tourist Visa through existing navigation (1280px Desktop)
    // -------------------------------------------------------------------------
    console.log('\n--- 1. Navigating to Tourist Visa via Existing Navigation (1280px) ---');
    await page.setViewport({ width: 1280, height: 800 });
    await page.goto(`http://localhost:${PORT}/`, { waitUntil: 'networkidle0' });

    const navHref = await page.evaluate(() => {
      const link = document.querySelector('header nav a[href="/services/tourist-visa/"]');
      return link ? link.getAttribute('href') : null;
    });
    assert(navHref === '/services/tourist-visa/', 'Header navigation contains Tourist Visa link');

    await Promise.all([
      page.waitForNavigation({ waitUntil: 'networkidle0' }),
      page.click('header nav a[href="/services/tourist-visa/"]'),
    ]);
    assert(page.url().endsWith('/services/tourist-visa/'), `Navigated cleanly to ${page.url()}`);

    // -------------------------------------------------------------------------
    // 2. Compare rendered region headings, display names, order & counts
    // -------------------------------------------------------------------------
    console.log('\n--- 2. Verifying Region Headings, Exact Names, Order & Counts ---');
    const domRegions = await page.evaluate(() => {
      return Array.from(document.querySelectorAll('.tourist-region-section')).map((sec) => {
        const heading = sec.querySelector('h3')?.textContent?.trim() || '';
        const listEl = sec.querySelector('ul');
        const items = Array.from(sec.querySelectorAll('.tourist-entry-item')).map((li) => ({
          label: li.querySelector('.tourist-entry-label')?.textContent?.trim() || '',
          interactive: li.getAttribute('data-interactive') === 'true',
          slug: li.getAttribute('data-country-slug') || '',
          canonical: li.getAttribute('data-canonical-name') || '',
          hasAnchor: Boolean(li.querySelector('a')),
          hasButton: Boolean(li.querySelector('button')),
        }));
        return { heading, hasSemanticList: Boolean(listEl), items };
      });
    });

    assert(domRegions.length === 5, `Exactly 5 region sections rendered (actual: ${domRegions.length})`);
    assert(domRegions.every((r) => r.hasSemanticList), 'Every region renders a semantic <ul> list');

    let displayedTotal = 0;
    const distinctCanon = new Set();

    EXPECTED_REGIONS.forEach((exp, idx) => {
      const actual = domRegions[idx];
      assert(actual && actual.heading === exp.name, `Region ${idx + 1} heading is exact: "${exp.name}"`, `Actual: "${actual?.heading}"`);
      const actualNames = (actual?.items || []).map((i) => i.label);
      const orderMatch = JSON.stringify(actualNames) === JSON.stringify(exp.countries);
      assert(orderMatch, `${exp.name}: ${exp.countries.length} countries match exact names & order`);
      displayedTotal += actualNames.length;
      (actual?.items || []).forEach((it) => distinctCanon.add(it.canonical || it.label));
    });

    assert(displayedTotal === 97, `Total displayed entries === 97 (actual: ${displayedTotal})`);
    assert(distinctCanon.size === 96, `Total distinct countries === 96 (actual: ${distinctCanon.size})`);

    // Check unrepresented countries render as text (no anchor/button, no speculative href)
    const sampleTextOnly = ['Afghanistan', 'Thailand', 'Mexico', 'Argentina', 'Ukraine', 'Vatican City'];
    const textOnlyOk = domRegions.flatMap((r) => r.items).filter((i) => sampleTextOnly.includes(i.label));
    assert(
      textOnlyOk.length === sampleTextOnly.length && textOnlyOk.every((i) => !i.hasAnchor && !i.hasButton && !i.interactive),
      'Unlisted destinations render cleanly as plain text with zero speculative URLs'
    );

    // -------------------------------------------------------------------------
    // 3. Russia, Russia (transcontinental), UAE & Czechia Country Selection + Enquiry Flow
    // -------------------------------------------------------------------------
    console.log('\n--- 3. Verifying Country Selection & Enquiry Form Sync ---');

    // 3A. Russia in Asia
    await page.click('.tourist-country-btn[data-display-name="Russia"]');
    await new Promise((r) => setTimeout(r, 150));
    const asiaRussiaState = await page.evaluate(() => {
      const select = document.getElementById('form-country');
      const selectedOpt = select?.options[select.selectedIndex]?.textContent?.trim();
      const bannerText = document.getElementById('context-banner-text')?.textContent?.trim() || '';
      const selectionStatus = document.getElementById('tourist-selection-name')?.textContent?.trim() || '';
      const detailsHidden = document.getElementById('tourist-details-panel')?.classList.contains('hidden');
      const activeBtns = Array.from(document.querySelectorAll('.tourist-country-btn[aria-pressed="true"]')).map((b) => b.getAttribute('data-display-name'));
      return { value: select?.value, selectedOpt, bannerText, selectionStatus, detailsHidden, activeBtns };
    });
    assert(
      asiaRussiaState.value === 'russia' && asiaRussiaState.selectedOpt === 'Russia',
      'Asia "Russia" selects "Russia" (slug: russia) in enquiry form',
      JSON.stringify(asiaRussiaState)
    );
    assert(
      asiaRussiaState.detailsHidden === true && asiaRussiaState.selectionStatus === 'Russia',
      'Russia selection avoids fabricated details card and updates selection confirmation'
    );

    // Clear selection, then click Russia (transcontinental) in Europe
    await page.click('#clear-context-btn');
    await new Promise((r) => setTimeout(r, 100));
    await page.click('.tourist-country-btn[data-display-name="Russia (transcontinental)"]');
    await new Promise((r) => setTimeout(r, 150));
    const europeRussiaState = await page.evaluate(() => {
      const select = document.getElementById('form-country');
      const selectedOpt = select?.options[select.selectedIndex]?.textContent?.trim();
      const bannerText = document.getElementById('context-banner-text')?.textContent?.trim() || '';
      return { value: select?.value, selectedOpt, bannerText };
    });
    assert(
      europeRussiaState.value === 'russia' && europeRussiaState.selectedOpt === 'Russia',
      'Europe "Russia (transcontinental)" selects "Russia" (slug: russia) in enquiry form',
      JSON.stringify(europeRussiaState)
    );

    // 3B. United Arab Emirates (Dubai, Abu Dhabi)
    await page.click('.tourist-country-btn[data-display-name="United Arab Emirates (Dubai, Abu Dhabi)"]');
    await new Promise((r) => setTimeout(r, 150));
    const uaeState = await page.evaluate(() => {
      const select = document.getElementById('form-country');
      const selectedOpt = select?.options[select.selectedIndex]?.textContent?.trim();
      const detailTitle = document.getElementById('detail-title')?.textContent?.trim() || '';
      const detailsVisible = !document.getElementById('tourist-details-panel')?.classList.contains('hidden');
      return { value: select?.value, selectedOpt, detailTitle, detailsVisible };
    });
    assert(
      uaeState.value === 'uae' && uaeState.selectedOpt === 'United Arab Emirates' && uaeState.detailsVisible && uaeState.detailTitle === 'United Arab Emirates',
      '"United Arab Emirates (Dubai, Abu Dhabi)" resolves to United Arab Emirates (uae) and shows UAE dossier panel',
      JSON.stringify(uaeState)
    );

    // 3C. Czechia resolves to czech-republic
    await page.click('.tourist-country-btn[data-display-name="Czechia"]');
    await new Promise((r) => setTimeout(r, 150));
    const czState = await page.evaluate(() => document.getElementById('form-country')?.value);
    assert(czState === 'czech-republic', '"Czechia" resolves to existing Czech Republic identifier (czech-republic)');

    // 3D. Select Russia (transcontinental) and submit the Tourist Visa Assessment enquiry form
    await page.click('.tourist-country-btn[data-display-name="Russia (transcontinental)"]');
    await new Promise((r) => setTimeout(r, 150));
    await page.type('#form-full-name', 'Test Applicant');
    await page.type('#form-phone', '+91 9876543210');
    await page.type('#form-email', 'applicant@example.com');
    await page.click('#form-consent');
    await page.click('#enquiry-submit-btn');
    await page.waitForFunction(() => !document.getElementById('enquiry-success-view')?.classList.contains('hidden'), { timeout: 5000 });

    const lastPayload = capturedPayloads[capturedPayloads.length - 1];
    assert(
      lastPayload && lastPayload.service === 'tourist-visa' && lastPayload.targetCountry === 'russia',
      'Full enquiry submission transmits service=tourist-visa and targetCountry=russia',
      JSON.stringify(lastPayload)
    );

    // Reset form for clean screenshots / filtering tests
    await page.click('#submit-another-btn');
    await page.click('#clear-context-btn');

    // -------------------------------------------------------------------------
    // 4. Search & Region Filtering with Grouped Results
    // -------------------------------------------------------------------------
    console.log('\n--- 4. Verifying Search & Region Filters ---');
    await page.click('.tourist-group-btn[data-group="europe"]');
    const europeOnlyStats = await page.evaluate(() => ({
      visibleSections: Array.from(document.querySelectorAll('.tourist-region-section:not(.hidden)')).map((s) => s.getAttribute('data-region-section')),
      visibleCount: document.getElementById('tourist-visible-count')?.textContent?.trim(),
    }));
    assert(
      JSON.stringify(europeOnlyStats.visibleSections) === JSON.stringify(['europe']) && europeOnlyStats.visibleCount === '44',
      'Region pill filter "Europe" displays only Europe with 44 entries'
    );

    await page.click('.tourist-group-btn[data-group="all"]');
    await page.type('#tourist-search-input', 'russia');
    const russiaSearch = await page.evaluate(() => ({
      visibleCount: document.getElementById('tourist-visible-count')?.textContent?.trim(),
      visibleLabels: Array.from(document.querySelectorAll('.tourist-entry-item:not(.hidden) .tourist-entry-label')).map((el) => el.textContent.trim()),
      visibleSections: Array.from(document.querySelectorAll('.tourist-region-section:not(.hidden)')).map((s) => s.getAttribute('data-region-section')),
    }));
    assert(
      russiaSearch.visibleCount === '2' &&
      JSON.stringify(russiaSearch.visibleLabels) === JSON.stringify(['Russia', 'Russia (transcontinental)']) &&
      JSON.stringify(russiaSearch.visibleSections) === JSON.stringify(['asia', 'europe']),
      'Searching "russia" displays both Russia entries across Asia and Europe'
    );

    // Clear search and test Thailand (text-only) & Dubai (UAE alias)
    await page.click('#tourist-search-clear');
    await page.type('#tourist-search-input', 'dubai');
    const dubaiMatch = await page.evaluate(() =>
      Array.from(document.querySelectorAll('.tourist-entry-item:not(.hidden) .tourist-entry-label')).map((el) => el.textContent.trim())
    );
    assert(
      JSON.stringify(dubaiMatch) === JSON.stringify(['United Arab Emirates (Dubai, Abu Dhabi)']),
      'Searching "dubai" matches United Arab Emirates (Dubai, Abu Dhabi)'
    );

    await page.click('#tourist-search-clear');
    await page.type('#tourist-search-input', 'thailand');
    const thaiMatch = await page.evaluate(() =>
      Array.from(document.querySelectorAll('.tourist-entry-item:not(.hidden) .tourist-entry-label')).map((el) => el.textContent.trim())
    );
    assert(JSON.stringify(thaiMatch) === JSON.stringify(['Thailand']), 'Searching "thailand" finds text-only Thailand entry');

    await page.click('#tourist-search-clear');

    // -------------------------------------------------------------------------
    // 5. Responsive Layout, Long Label Wrapping & Overflow (360px, 768px, 1280px)
    // -------------------------------------------------------------------------
    console.log('\n--- 5. Checking Responsive Layout, Wrapping & Zero Horizontal Overflow ---');
    const viewportsToCheck = [
      { width: 360, height: 800, expectedCols: 1, file: 'tourist-visa-360px.png' },
      { width: 768, height: 1024, expectedCols: 2, file: 'tourist-visa-768px.png' },
      { width: 1280, height: 800, expectedCols: 3, file: 'tourist-visa-1280px.png' },
    ];

    for (const vp of viewportsToCheck) {
      await page.setViewport({ width: vp.width, height: vp.height });
      await page.goto(`http://localhost:${PORT}/services/tourist-visa/`, { waitUntil: 'networkidle0' });
      await new Promise((r) => setTimeout(r, 150));

      const metrics = await page.evaluate(() => {
        const overflow = document.documentElement.scrollWidth > window.innerWidth;
        const asiaItems = Array.from(document.querySelectorAll('[data-region-section="asia"] .tourist-entry-item'));
        const leftCoords = new Set(asiaItems.map((el) => Math.round(el.getBoundingClientRect().left)));

        const longNames = ['United Arab Emirates (Dubai, Abu Dhabi)', 'Russia (transcontinental)', 'Bosnia and Herzegovina'];
        const labelChecks = longNames.map((name) => {
          const item = Array.from(document.querySelectorAll('.tourist-entry-item')).find(
            (el) => el.getAttribute('data-display-name') === name
          );
          const span = item?.querySelector('.tourist-entry-label');
          if (!span) return { name, ok: false };
          const style = window.getComputedStyle(span);
          const rect = span.getBoundingClientRect();
          return {
            name,
            scrollW: Math.round(span.scrollWidth),
            clientW: Math.round(span.clientWidth),
            clipped: style.textOverflow === 'ellipsis' || style.webkitLineClamp !== 'none',
            visible: rect.width > 0 && rect.height > 0,
          };
        });

        return {
          scrollWidth: document.documentElement.scrollWidth,
          innerWidth: window.innerWidth,
          overflow,
          colCount: leftCoords.size,
          labelChecks,
        };
      });

      assert(
        !metrics.overflow,
        `Viewport ${vp.width}px: zero horizontal overflow (${metrics.scrollWidth} <= ${metrics.innerWidth})`
      );
      assert(
        metrics.colCount === vp.expectedCols,
        `Viewport ${vp.width}px: directory column count is ${vp.expectedCols} (actual: ${metrics.colCount})`
      );
      assert(
        metrics.labelChecks.every((l) => l.visible && !l.clipped && l.scrollW <= l.clientW + 2),
        `Viewport ${vp.width}px: long labels wrap without truncation`,
        JSON.stringify(metrics.labelChecks)
      );

      await page.screenshot({ path: path.join(ARTIFACTS_DIR, vp.file), fullPage: true });
    }

    // Also test mobile menu navigation link at 360px
    await page.setViewport({ width: 360, height: 800 });
    await page.goto(`http://localhost:${PORT}/`, { waitUntil: 'networkidle0' });
    await page.click('#open-mobile-menu-btn');
    await new Promise((r) => setTimeout(r, 250));
    await Promise.all([
      page.waitForNavigation({ waitUntil: 'networkidle0' }),
      page.click('#mobile-menu-drawer a[href="/services/tourist-visa/"]'),
    ]);
    assert(page.url().endsWith('/services/tourist-visa/'), 'Mobile navigation drawer navigates cleanly to Tourist Visa');

    // -------------------------------------------------------------------------
    // 6. Verify Shared Directories (Study Abroad) Retain Existing Contents
    // -------------------------------------------------------------------------
    console.log('\n--- 6. Verifying Shared Directories (Study Abroad) Remain Intact ---');
    await page.setViewport({ width: 1280, height: 800 });
    await page.goto(`http://localhost:${PORT}/study-abroad/`, { waitUntil: 'networkidle0' });
    const studyAbroadCheck = await page.evaluate(() => {
      const cards = document.querySelectorAll('[data-country-card]');
      const regionGroupedSections = document.querySelectorAll('.tourist-region-section');
      const russiaLink = document.querySelector('a[href="/study-abroad/russia/"]');
      return {
        countryCount: cards.length,
        hasTouristGrouping: regionGroupedSections.length > 0,
        hasRussiaLink: Boolean(russiaLink),
      };
    });
    assert(
      studyAbroadCheck.countryCount === 37 && !studyAbroadCheck.hasTouristGrouping && studyAbroadCheck.hasRussiaLink,
      'Study Abroad retains all 37 destination cards without regional Tourist Visa grouping',
      JSON.stringify(studyAbroadCheck)
    );

    // Follow an existing Study Abroad destination link
    await Promise.all([
      page.waitForNavigation({ waitUntil: 'networkidle0' }),
      page.click('a[href="/study-abroad/russia/"]'),
    ]);
    assert(page.url().endsWith('/study-abroad/russia/'), 'Existing destination link (/study-abroad/russia/) resolves cleanly');

    // Check runtime errors & failed requests
    console.log('\n--- 7. Console Errors & Failed Network Requests ---');
    assert(consoleErrors.length === 0, `Zero console errors (actual: ${consoleErrors.length})`, consoleErrors.join('; '));
    assert(pageErrors.length === 0, `Zero uncaught page errors (actual: ${pageErrors.length})`, pageErrors.join('; '));
    assert(failedRequests.length === 0, `Zero failed HTTP/network requests (actual: ${failedRequests.length})`, failedRequests.join('; '));

    fs.writeFileSync(
      path.join(ARTIFACTS_DIR, 'audit-results.json'),
      JSON.stringify({ totalTests, passedTests, failedTests, consoleErrors, pageErrors, failedRequests }, null, 2)
    );
  } finally {
    if (originalLeads !== null) {
      fs.writeFileSync(LEADS_FILE, originalLeads, 'utf8');
    }
    await browser.close();
    server.close();
  }

  console.log(`\n=== SUMMARY: ${passedTests}/${totalTests} checks passed, ${failedTests} failed ===`);
  if (failedTests > 0) process.exit(1);
}

main().catch((err) => {
  console.error('Fatal error:', err);
  process.exit(1);
});
