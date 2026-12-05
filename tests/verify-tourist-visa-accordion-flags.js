/**
 * tests/verify-tourist-visa-accordion-flags.js
 *
 * Comprehensive QA verification for expandable Tourist Visa continent panels,
 * 97 ISO-mapped decorative SVG flags, baseline dimension preservation at
 * 360px / 768px / 1280px, keyboard/focus/tab-order rules, and search state restoration.
 */

import puppeteer from 'puppeteer-core';
import http from 'http';
import fs from 'fs';
import path from 'path';

const DIST = path.resolve('dist');
const EDGE_PATH = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const ARTIFACTS_ROOT =
  'C:\\Users\\ACER\\.gemini\\antigravity\\brain\\7ca130ef-5e70-4578-88a2-0879acc42caa';
const BASELINE_PATH = path.join(ARTIFACTS_ROOT, 'scratch', 'tourist_baseline.json');
const PORT = 4412;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
};

const EXPECTED_REGIONS = [
  {
    id: 'asia',
    name: 'Asia',
    countries: [
      'Afghanistan', 'Armenia', 'Azerbaijan', 'Bahrain', 'Bangladesh', 'Bhutan', 'Brunei',
      'Cambodia', 'China', 'Cyprus', 'Georgia', 'Indonesia', 'Iran', 'Iraq', 'Israel', 'Japan',
      'Jordan', 'Kazakhstan', 'Kuwait', 'Kyrgyzstan', 'Laos', 'Malaysia', 'Maldives', 'Mongolia',
      'Myanmar', 'Nepal', 'North Korea', 'Oman', 'Philippines', 'Qatar', 'Russia', 'Saudi Arabia',
      'Singapore', 'South Korea', 'Sri Lanka', 'Syria', 'Tajikistan', 'Thailand', 'Turkey',
      'Turkmenistan', 'United Arab Emirates (Dubai, Abu Dhabi)', 'Uzbekistan', 'Vietnam', 'Yemen',
    ],
  },
  {
    id: 'europe',
    name: 'Europe',
    countries: [
      'Albania', 'Andorra', 'Austria', 'Belarus', 'Belgium', 'Bosnia and Herzegovina', 'Bulgaria',
      'Croatia', 'Czechia', 'Denmark', 'Estonia', 'Finland', 'France', 'Germany', 'Greece',
      'Hungary', 'Iceland', 'Ireland', 'Italy', 'Latvia', 'Liechtenstein', 'Lithuania',
      'Luxembourg', 'Malta', 'Moldova', 'Monaco', 'Montenegro', 'Netherlands', 'North Macedonia',
      'Norway', 'Poland', 'Portugal', 'Romania', 'Russia (transcontinental)', 'San Marino',
      'Serbia', 'Slovakia', 'Slovenia', 'Spain', 'Sweden', 'Switzerland', 'Ukraine',
      'United Kingdom', 'Vatican City',
    ],
  },
  {
    id: 'north-america',
    name: 'North America',
    countries: ['Canada', 'Mexico', 'United States'],
  },
  {
    id: 'south-america',
    name: 'South America',
    countries: ['Brazil', 'Argentina', 'Colombia', 'Peru'],
  },
  {
    id: 'oceania',
    name: 'Oceania',
    countries: ['Australia', 'New Zealand'],
  },
];

const capturedPayloads = [];

function startStaticServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
      if (urlPath === '/api/enquiry' && req.method === 'POST') {
        let body = '';
        req.on('data', (chunk) => { body += chunk; });
        req.on('end', () => {
          try {
            capturedPayloads.push(JSON.parse(body || '{}'));
          } catch {
            // ignore
          }
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ success: true, referenceId: 'TEST-123' }));
        });
        return;
      }
      if (urlPath.startsWith('/_vercel/')) {
        res.writeHead(200, { 'Content-Type': 'text/javascript; charset=utf-8' });
        res.end('');
        return;
      }
      let filePath = path.join(DIST, urlPath === '/' ? 'index.html' : urlPath);
      if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
        filePath = path.join(filePath, 'index.html');
      }
      if (!fs.existsSync(filePath) && fs.existsSync(path.join(DIST, urlPath, 'index.html'))) {
        filePath = path.join(DIST, urlPath, 'index.html');
      }
      if (!fs.existsSync(filePath)) {
        res.writeHead(404);
        res.end('Not found');
        return;
      }
      const ext = path.extname(filePath).toLowerCase();
      res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
      fs.createReadStream(filePath).pipe(res);
    });
    server.listen(PORT, '127.0.0.1', () => resolve(server));
  });
}

let passed = 0;
let failed = 0;

function check(label, condition, detail = '') {
  if (condition) {
    passed++;
    console.log(`  PASS: ${label}${detail ? ` (${detail})` : ''}`);
  } else {
    failed++;
    console.error(`  FAIL: ${label}${detail ? ` -> ${detail}` : ''}`);
  }
}

async function expandAllContinents(page) {
  for (const reg of EXPECTED_REGIONS) {
    const expanded = await page.evaluate(
      (id) =>
        document
          .querySelector(`.tourist-region-toggle[data-region-toggle="${id}"]`)
          ?.getAttribute('aria-expanded') === 'true',
      reg.id,
    );
    if (!expanded) {
      await page.click(`#region-toggle-${reg.id}`);
    }
  }
}

async function run() {
  if (!fs.existsSync(BASELINE_PATH)) {
    throw new Error(`Baseline file missing: ${BASELINE_PATH}`);
  }
  const baseline = JSON.parse(fs.readFileSync(BASELINE_PATH, 'utf8'));

  const server = await startStaticServer();
  const browser = await puppeteer.launch({
    executablePath: EDGE_PATH,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  try {
    const pageErrors = [];
    const failedUrls = [];
    const page = await browser.newPage();
    page.on('pageerror', (err) => pageErrors.push(err.message));
    page.on('response', (res) => {
      if (res.status() >= 400) failedUrls.push(`${res.status()} ${res.url()}`);
    });

    // =========================================================================
    // 1. Initial collapsed state, ARIA linkage & Tab-order exclusion
    // =========================================================================
    console.log('\n[1/5] Verifying initial collapsed state, ARIA attributes & keyboard tab order...');
    await page.setViewport({ width: 1280, height: 900 });
    await page.goto(`http://127.0.0.1:${PORT}/services/tourist-visa/`, {
      waitUntil: 'networkidle0',
    });

    const initAudit = await page.evaluate(() => {
      const sections = Array.from(document.querySelectorAll('.tourist-region-section'));
      return sections.map((sec) => {
        const id = sec.getAttribute('data-region-section');
        const h3 = sec.querySelector('h3');
        const toggle = sec.querySelector('.tourist-region-toggle');
        const panelId = toggle?.getAttribute('aria-controls');
        const panel = panelId ? document.getElementById(panelId) : null;
        const chevron = sec.querySelector('.tourist-region-chevron');
        const toggleRect = toggle ? toggle.getBoundingClientRect() : null;
        const h3Rect = h3 ? h3.getBoundingClientRect() : null;
        return {
          id,
          name: sec.querySelector('.tourist-region-title')?.textContent?.trim(),
          countText: sec.querySelector('.tourist-region-count')?.textContent?.trim(),
          isButton: toggle?.tagName === 'BUTTON',
          fullWidth:
            toggleRect && h3Rect ? Math.abs(toggleRect.width - h3Rect.width) <= 1 : false,
          ariaExpanded: toggle?.getAttribute('aria-expanded'),
          panelId,
          panelExists: Boolean(panel),
          panelHiddenAttr: panel ? panel.hasAttribute('hidden') : false,
          panelDisplay: panel ? getComputedStyle(panel).display : null,
          chevronRotated: chevron?.classList.contains('rotate-180') || false,
        };
      });
    });

    check('Five continents in exact order', JSON.stringify(initAudit.map((r) => r.name)) === JSON.stringify(EXPECTED_REGIONS.map((e) => e.name)));
    check(
      'Every heading is a full-width <button> starting collapsed with panel hidden & arrow downward',
      initAudit.every(
        (r) =>
          r.isButton &&
          r.fullWidth &&
          r.ariaExpanded === 'false' &&
          r.panelExists &&
          r.panelHiddenAttr &&
          r.panelDisplay === 'none' &&
          !r.chevronRotated,
      ),
      JSON.stringify(initAudit),
    );

    // Tab-order check: Tab through the region buttons while all 5 panels are collapsed
    await page.focus('#tourist-group-filters .tourist-group-btn:last-child');
    const tabbedIds = [];
    for (let i = 0; i < 6; i++) {
      await page.keyboard.press('Tab');
      const active = await page.evaluate(() => {
        const el = document.activeElement;
        const st = el ? getComputedStyle(el) : null;
        return {
          id: el?.id || '',
          cls: el?.className || '',
          matchesFocusVisible: el ? el.matches(':focus-visible') : false,
          boxShadow: st?.boxShadow || 'none',
          outlineStyle: st?.outlineStyle || 'none',
          outlineWidth: st?.outlineWidth || '0px',
        };
      });
      tabbedIds.push(active);
    }
    const regionTabs = tabbedIds.slice(0, 5);
    const landedOnCountryBtn = tabbedIds.some((t) => t.cls.includes('tourist-country-btn'));
    check(
      'Tab order visits all 5 continent heading buttons & skips collapsed country buttons',
      regionTabs.every((t, idx) => t.id === `region-toggle-${EXPECTED_REGIONS[idx].id}`) &&
        !landedOnCountryBtn,
      JSON.stringify(tabbedIds.map((t) => t.id)),
    );
    check(
      'Focused heading button shows visible keyboard focus indicator',
      regionTabs.every(
        (t) =>
          t.matchesFocusVisible &&
          (t.boxShadow !== 'none' || (t.outlineStyle !== 'none' && parseFloat(t.outlineWidth) > 0)),
      ),
      JSON.stringify(regionTabs[0]),
    );

    // =========================================================================
    // 2. Toggle via Name, Arrow, Keyboard (Enter/Space), Multi-Open & Second-Click Close
    // =========================================================================
    console.log('\n[2/5] Testing activation via continent name, arrow, Enter, Space & multi-open...');
    // Click Asia title text
    await page.click('[data-region-toggle="asia"] .tourist-region-title');
    // Click Europe arrow icon
    await page.click('[data-region-toggle="europe"] .tourist-region-chevron');
    // Keyboard Enter on North America
    await page.focus('#region-toggle-north-america');
    await page.keyboard.press('Enter');
    // Keyboard Space on South America
    await page.focus('#region-toggle-south-america');
    await page.keyboard.press('Space');
    // Click Oceania title text
    await page.click('[data-region-toggle="oceania"] .tourist-region-title');

    const multiOpenState = await page.evaluate(() =>
      Array.from(document.querySelectorAll('.tourist-region-section')).map((sec) => {
        const panel = sec.querySelector('.tourist-region-panel');
        const toggle = sec.querySelector('.tourist-region-toggle');
        const chevron = sec.querySelector('.tourist-region-chevron');
        const style = panel ? getComputedStyle(panel) : null;
        return {
          id: sec.getAttribute('data-region-section'),
          expanded: toggle?.getAttribute('aria-expanded') === 'true',
          panelVisible: panel ? !panel.hasAttribute('hidden') && style.display !== 'none' : false,
          chevronUpward: chevron?.classList.contains('rotate-180') || false,
          hasInternalScroll: panel ? panel.scrollHeight > panel.clientHeight + 2 : true,
          overflowY: style?.overflowY,
          hasShowMore: /show more/i.test(panel?.textContent || ''),
        };
      }),
    );

    check(
      'All 5 continents open simultaneously, turn arrows upward, and grow naturally with no scrollbar/Show more',
      multiOpenState.every(
        (s) =>
          s.expanded &&
          s.panelVisible &&
          s.chevronUpward &&
          !s.hasInternalScroll &&
          s.overflowY === 'visible' &&
          !s.hasShowMore,
      ),
      JSON.stringify(multiOpenState),
    );

    // Second activation closes via arrow click, name click, Enter, and Space
    await page.click('[data-region-toggle="asia"] .tourist-region-chevron');
    await page.click('[data-region-toggle="europe"] .tourist-region-title');
    await page.focus('#region-toggle-north-america');
    await page.keyboard.press('Enter');
    await page.focus('#region-toggle-south-america');
    await page.keyboard.press('Space');
    await page.click('[data-region-toggle="oceania"]');

    const recollapsed = await page.evaluate(() =>
      Array.from(document.querySelectorAll('.tourist-region-toggle')).every(
        (btn) => btn.getAttribute('aria-expanded') === 'false',
      ),
    );
    check('Second activation closes every continent again', recollapsed);

    // =========================================================================
    // 3. Complete country lists (97 entries / 96 unique) & Flag verification
    // =========================================================================
    console.log('\n[3/5] Verifying exact lists, Russia in Asia & Europe, and all 97 SVG flags...');
    await expandAllContinents(page);
    await new Promise((r) => setTimeout(r, 250));

    const listsAudit = await page.evaluate(() => {
      return Array.from(document.querySelectorAll('.tourist-region-section')).map((sec) => ({
        id: sec.getAttribute('data-region-section'),
        name: sec.querySelector('.tourist-region-title')?.textContent?.trim(),
        items: Array.from(sec.querySelectorAll('.tourist-entry-item')).map((li) => {
          const img = li.querySelector('img.tourist-country-flag');
          const label = li.querySelector('.tourist-entry-label');
          const isImgBeforeLabel =
            img && label ? Boolean(img.compareDocumentPosition(label) & Node.DOCUMENT_POSITION_FOLLOWING) : false;
          return {
            displayName: label?.textContent?.trim() || '',
            countryCode: li.getAttribute('data-country-code') || '',
            flagSrc: img?.getAttribute('src') || '',
            flagAlt: img?.getAttribute('alt'),
            flagAriaHidden: img?.getAttribute('aria-hidden'),
            flagWidthAttr: img?.getAttribute('width'),
            flagHeightAttr: img?.getAttribute('height'),
            flagComplete: img ? img.complete && img.naturalWidth > 0 : false,
            isImgBeforeLabel,
          };
        }),
      }));
    });

    EXPECTED_REGIONS.forEach((exp, idx) => {
      const actual = listsAudit[idx];
      check(
        `${exp.name} has exact ${exp.countries.length} countries in original order`,
        actual && JSON.stringify(actual.items.map((i) => i.displayName)) === JSON.stringify(exp.countries),
        `actual=${actual?.items.length}`,
      );
    });

    const allItemsFlat = listsAudit.flatMap((r) => r.items);
    const uaeEntry = listsAudit[0].items.find(
      (i) => i.displayName === 'United Arab Emirates (Dubai, Abu Dhabi)',
    );
    const russiaAsiaEntry = listsAudit[0].items.find((i) => i.displayName === 'Russia');
    const russiaEuropeEntry = listsAudit[1].items.find(
      (i) => i.displayName === 'Russia (transcontinental)',
    );

    check(
      'UAE uses /assets/flags/ae.svg',
      uaeEntry?.countryCode === 'AE' && uaeEntry?.flagSrc === '/assets/flags/ae.svg',
      JSON.stringify(uaeEntry),
    );
    check(
      'Both Russia entries use /assets/flags/ru.svg',
      russiaAsiaEntry?.countryCode === 'RU' &&
        russiaAsiaEntry?.flagSrc === '/assets/flags/ru.svg' &&
        russiaEuropeEntry?.countryCode === 'RU' &&
        russiaEuropeEntry?.flagSrc === '/assets/flags/ru.svg',
    );
    const brokenFlags = allItemsFlat.filter(
      (i) =>
        !i.flagComplete ||
        !i.isImgBeforeLabel ||
        i.flagAlt !== '' ||
        i.flagAriaHidden !== 'true' ||
        !i.flagWidthAttr ||
        !i.flagHeightAttr,
    );
    check(
      'All 97 flags load cleanly, sit before labels, have explicit width/height, and are decorative (alt="" aria-hidden="true")',
      brokenFlags.length === 0 && allItemsFlat.length === 97,
      `broken=${brokenFlags.length}`,
    );

    // =========================================================================
    // 4. Search auto-expand + prior state restoration & Enquiry selection
    // =========================================================================
    console.log('\n[4/5] Verifying search state restoration & country selection / enquiry sync...');
    await page.goto(`http://127.0.0.1:${PORT}/services/tourist-visa/`, {
      waitUntil: 'networkidle0',
    });

    // Visitor expands ONLY Europe and Oceania
    await page.click('#region-toggle-europe');
    await page.click('#region-toggle-oceania');

    await page.type('#tourist-search-input', 'dubai');
    const duringDubaiSearch = await page.evaluate(() => ({
      asiaExpanded: document.querySelector('[data-region-toggle="asia"]')?.getAttribute('aria-expanded'),
      asiaVisible: !document.querySelector('[data-region-section="asia"]')?.classList.contains('hidden'),
      visibleLabels: Array.from(
        document.querySelectorAll('.tourist-entry-item:not(.hidden) .tourist-entry-label'),
      ).map((el) => el.textContent?.trim()),
    }));
    check(
      'Search "dubai" auto-expands Asia and reveals UAE',
      duringDubaiSearch.asiaExpanded === 'true' &&
        duringDubaiSearch.asiaVisible &&
        JSON.stringify(duringDubaiSearch.visibleLabels) ===
          JSON.stringify(['United Arab Emirates (Dubai, Abu Dhabi)']),
      JSON.stringify(duringDubaiSearch),
    );

    // Select UAE during search -> confirms enquiry integration works even inside expanded search
    await page.click('.tourist-country-btn[data-display-name="United Arab Emirates (Dubai, Abu Dhabi)"]');
    const uaeSelection = await page.evaluate(() => ({
      countryVal: document.getElementById('form-country')?.value,
      detailsVisible: !document.getElementById('tourist-details-panel')?.classList.contains('hidden'),
      detailTitle: document.getElementById('detail-title')?.textContent?.trim(),
      contextBanner: document.getElementById('context-banner-text')?.textContent?.trim(),
    }));
    check(
      'Selecting UAE opens details panel and updates enquiry country dropdown',
      uaeSelection.countryVal === 'uae' &&
        uaeSelection.detailsVisible &&
        uaeSelection.detailTitle === 'United Arab Emirates',
      JSON.stringify(uaeSelection),
    );

    // Clear search -> must restore ONLY Europe & Oceania expanded; Asia, North America, South America collapsed!
    await page.click('#tourist-search-clear');
    const afterClear = await page.evaluate(() =>
      Object.fromEntries(
        Array.from(document.querySelectorAll('.tourist-region-toggle')).map((btn) => [
          btn.getAttribute('data-region-toggle'),
          btn.getAttribute('aria-expanded'),
        ]),
      ),
    );
    check(
      'Clearing search restores visitor prior open/collapsed state (Europe & Oceania open, others collapsed)',
      afterClear.asia === 'false' &&
        afterClear.europe === 'true' &&
        afterClear['north-america'] === 'false' &&
        afterClear['south-america'] === 'false' &&
        afterClear.oceania === 'true',
      JSON.stringify(afterClear),
    );

    // Follow enquiry anchor + test Russia (transcontinental) selection & full enquiry submission
    await page.click('.tourist-country-btn[data-display-name="Russia (transcontinental)"]');
    const russiaSel = await page.evaluate(() => ({
      countryVal: document.getElementById('form-country')?.value,
      bannerName: document.getElementById('tourist-selection-name')?.textContent?.trim(),
      enquiryAnchorHref: document
        .querySelector('#tourist-selection-banner a[href="#enquiry"]')
        ?.getAttribute('href'),
    }));
    check(
      'Selecting Russia (transcontinental) syncs form country=russia and enquiry anchor exists',
      russiaSel.countryVal === 'russia' &&
        russiaSel.bannerName === 'Russia' &&
        russiaSel.enquiryAnchorHref === '#enquiry',
      JSON.stringify(russiaSel),
    );

    await page.click('#tourist-selection-banner a[href="#enquiry"]');
    await page.type('#form-full-name', 'Test Applicant');
    await page.type('#form-phone', '+91 9876543210');
    await page.type('#form-email', 'applicant@example.com');
    await page.click('#form-consent');
    await page.click('#enquiry-submit-btn');
    await page.waitForFunction(
      () => !document.getElementById('enquiry-success-view')?.classList.contains('hidden'),
      { timeout: 5000 },
    );
    const lastPayload = capturedPayloads[capturedPayloads.length - 1];
    check(
      'Following Proceed to Assessment and submitting enquiry sends service=tourist-visa & targetCountry=russia',
      lastPayload?.service === 'tourist-visa' && lastPayload?.targetCountry === 'russia',
      JSON.stringify(lastPayload),
    );

    // =========================================================================
    // 5. Before-vs-After Dimension Preservation @ 360px, 768px & 1280px
    // =========================================================================
    console.log('\n[5/5] Comparing item dimensions vs baseline at 360px, 768px, and 1280px...');
    for (const vp of [
      { width: 360, height: 800, cols: 1 },
      { width: 768, height: 1024, cols: 2 },
      { width: 1280, height: 900, cols: 3 },
    ]) {
      await page.setViewport({ width: vp.width, height: vp.height });
      await page.goto(`http://127.0.0.1:${PORT}/services/tourist-visa/`, {
        waitUntil: 'networkidle0',
      });

      // Capture collapsed viewport screenshot first
      await page.evaluate(() => {
        document.getElementById('destinations')?.scrollIntoView({ behavior: 'instant', block: 'start' });
      });
      await page.screenshot({
        path: path.join(ARTIFACTS_ROOT, `tourist-collapsed-${vp.width}px.png`),
        fullPage: false,
      });

      // Expand all 5 continents
      await expandAllContinents(page);
      await new Promise((r) => setTimeout(r, 150));

      const afterMetrics = await page.evaluate(() => {
        const overflow = document.documentElement.scrollWidth > window.innerWidth;
        const asiaItems = Array.from(
          document.querySelectorAll('[data-region-section="asia"] .tourist-entry-item'),
        );
        const cols = new Set(asiaItems.map((el) => Math.round(el.getBoundingClientRect().left))).size;
        const items = Array.from(document.querySelectorAll('.tourist-entry-item')).map((li) => {
          const btn = li.querySelector('.tourist-country-btn');
          const stat = li.querySelector('.tourist-country-static');
          const containerEl = btn || stat;
          const label = li.querySelector('.tourist-entry-label');
          const liRect = li.getBoundingClientRect();
          const cRect = containerEl ? containerEl.getBoundingClientRect() : null;
          const lStyle = label ? getComputedStyle(label) : null;
          return {
            region: li.getAttribute('data-region'),
            displayName: li.getAttribute('data-display-name'),
            liWidth: Number(liRect.width.toFixed(2)),
            liHeight: Number(liRect.height.toFixed(2)),
            itemWidth: cRect ? Number(cRect.width.toFixed(2)) : 0,
            itemHeight: cRect ? Number(cRect.height.toFixed(2)) : 0,
            fontSize: lStyle?.fontSize,
            labelScrollW: label ? Math.round(label.scrollWidth) : 0,
            labelClientW: label ? Math.round(label.clientWidth) : 0,
          };
        });
        return {
          overflow,
          scrollWidth: document.documentElement.scrollWidth,
          innerWidth: window.innerWidth,
          cols,
          items,
        };
      });

      const baseList = baseline[vp.width];
      const mismatches = [];
      afterMetrics.items.forEach((act, idx) => {
        const base = baseList[idx];
        const wDiff = Math.abs(act.itemWidth - base.itemWidth);
        const hDiff = Math.abs(act.itemHeight - base.itemHeight);
        if (wDiff > 0.5 || hDiff > 0.5 || act.fontSize !== base.fontSize) {
          mismatches.push({
            name: act.displayName,
            base: `${base.itemWidth}x${base.itemHeight} (${base.fontSize})`,
            after: `${act.itemWidth}x${act.itemHeight} (${act.fontSize})`,
          });
        }
      });

      const uaeAfter = afterMetrics.items.find(
        (i) => i.displayName === 'United Arab Emirates (Dubai, Abu Dhabi)',
      );
      const uaeBase = baseList.find(
        (i) => i.displayName === 'United Arab Emirates (Dubai, Abu Dhabi)',
      );

      check(
        `@${vp.width}px: zero horizontal overflow (${afterMetrics.scrollWidth} <= ${afterMetrics.innerWidth}) & ${vp.cols} columns preserved`,
        !afterMetrics.overflow && afterMetrics.cols === vp.cols,
      );
      check(
        `@${vp.width}px: UAE preserves exact baseline dimensions (before ${uaeBase.itemWidth}x${uaeBase.itemHeight}, after ${uaeAfter.itemWidth}x${uaeAfter.itemHeight})`,
        Math.abs(uaeAfter.itemWidth - uaeBase.itemWidth) <= 0.5 &&
          Math.abs(uaeAfter.itemHeight - uaeBase.itemHeight) <= 0.5 &&
          uaeAfter.labelScrollW <= uaeAfter.labelClientW + 2,
      );
      check(
        `@${vp.width}px: all 97 items preserve outer width, height & font-size vs baseline`,
        mismatches.length === 0,
        mismatches.length ? JSON.stringify(mismatches.slice(0, 5)) : '97/97 exact match',
      );

      // Capture expanded Asia screenshot around UAE / full directory
      await page.evaluate(() => {
        document.querySelector('[data-display-name="United Arab Emirates (Dubai, Abu Dhabi)"]')?.scrollIntoView({ behavior: 'instant', block: 'center' });
      });
      await page.screenshot({
        path: path.join(ARTIFACTS_ROOT, `tourist-expanded-uae-${vp.width}px.png`),
        fullPage: false,
      });
    }

    const real404s = failedUrls.filter((u) => !u.endsWith('/favicon.ico'));
    check(
      'Zero unexpected HTTP >=400 responses or uncaught page errors',
      real404s.length === 0 && pageErrors.length === 0,
      `real404s=${JSON.stringify(real404s)} | pageErrors=${JSON.stringify(pageErrors)}`,
    );
  } finally {
    await browser.close();
    server.close();
  }

  console.log(`\nSUMMARY: ${passed} passed, ${failed} failed.`);
  if (failed > 0) process.exit(1);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
