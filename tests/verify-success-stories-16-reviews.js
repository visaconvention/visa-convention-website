/**
 * tests/verify-success-stories-16-reviews.js
 *
 * Comprehensive QA verification for all 16 client reviews on /success-stories/
 * ("Verified Outcomes"), cross-checked directly against COMMENTS FOR WEBSITE.docx.
 */

import puppeteer from 'puppeteer-core';
import http from 'http';
import fs from 'fs';
import path from 'path';
import { execFileSync } from 'child_process';

const DIST = path.resolve('dist');
const EDGE_PATH = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const ARTIFACTS_ROOT =
  'C:\\Users\\ACER\\.gemini\\antigravity\\brain\\7ca130ef-5e70-4578-88a2-0879acc42caa';
const DOCX_PATH = path.join(
  ARTIFACTS_ROOT,
  '.user_uploaded',
  'media_1796455962125_710c78df.docx',
);
const PORT = 4398;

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

const EXPECTED_OUTCOMES_REVIEWS = [
  {
    id: 'review-manmeet-kaur-canada',
    author: 'Manmeet Kaur',
    destination: 'Canada',
    service: 'Study visa',
    serviceCategory: 'study',
    hometown: 'Bathinda',
  },
  {
    id: 'review-inderjeet-singh-south-korea',
    author: 'Inderjeet Singh',
    destination: 'South Korea',
    service: 'Tourist visa',
    serviceCategory: 'tourist',
    hometown: null,
  },
  {
    id: 'review-alok-united-kingdom',
    author: 'Alok',
    destination: 'United Kingdom',
    service: 'Study visa',
    serviceCategory: 'study',
    hometown: null,
  },
  {
    id: 'review-johnson-norway',
    author: 'Johnson',
    destination: 'Norway',
    service: 'Tourist visa',
    serviceCategory: 'tourist',
    hometown: 'Hyderabad',
  },
  {
    id: 'review-harpal-singh-latvia',
    author: 'Harpal Singh',
    destination: 'Latvia',
    service: 'Study visa',
    serviceCategory: 'study',
    hometown: null,
  },
  {
    id: 'review-jaspreet-italy',
    author: 'Jaspreet',
    destination: 'Italy',
    service: 'Study visa',
    serviceCategory: 'study',
    hometown: 'Pilibanga, Hanumangarh, Rajasthan',
  },
  {
    id: 'review-neeraj-australia',
    author: 'Neeraj',
    destination: 'Australia',
    service: 'Tourist visa',
    serviceCategory: 'tourist',
    hometown: 'Bathinda',
  },
  {
    id: 'review-deepshikha-germany',
    author: 'Deepshikha',
    destination: 'Germany',
    service: 'Study visa',
    serviceCategory: 'study',
    hometown: 'Rajasthan',
  },
  {
    id: 'review-raj-canada',
    author: 'Raj',
    destination: 'Canada',
    service: 'Tourist visa',
    serviceCategory: 'tourist',
    hometown: null,
  },
  {
    id: 'review-dharampreet-singapore',
    author: 'Dharampreet',
    destination: 'Singapore',
    service: 'Study visa',
    serviceCategory: 'study',
    hometown: 'Hanumangarh',
  },
  {
    id: 'review-paramjeet-kaur-germany',
    author: 'Paramjeet Kaur',
    destination: 'Germany',
    service: 'Tourist visa',
    serviceCategory: 'tourist',
    hometown: 'Hanumangarh, Rajasthan',
  },
  {
    id: 'review-sumit-singapore',
    author: 'Sumit',
    destination: 'Singapore',
    service: 'Study visa',
    serviceCategory: 'study',
    hometown: 'Sirsa',
  },
  {
    id: 'review-akshay-kumar-lithuania',
    author: 'Akshay Kumar',
    destination: 'Lithuania',
    service: 'Study residence permit (TRC)',
    serviceCategory: 'study',
    hometown: 'Jaipur',
  },
  {
    id: 'review-aarush-dubai-uae',
    author: 'Aarush',
    destination: 'Dubai, UAE',
    service: 'Tourist visa',
    serviceCategory: 'tourist',
    hometown: null,
  },
  {
    id: 'review-archna-latvia',
    author: 'Archna',
    destination: 'Latvia',
    service: 'PhD study visa',
    serviceCategory: 'study',
    hometown: null,
  },
  {
    id: 'review-abhijeet-singh-portugal',
    author: 'Abhijeet Singh',
    destination: 'Portugal',
    service: 'Job seeker visa',
    serviceCategory: 'work',
    hometown: null,
  },
];

function extractNormalizedDocxParagraphs(docxFilePath) {
  const psScript = `
    Add-Type -AssemblyName System.IO.Compression.FileSystem
    $zip = [System.IO.Compression.ZipFile]::OpenRead('${docxFilePath.replace(/'/g, "''")}')
    $entry = $zip.GetEntry('word/document.xml')
    $reader = New-Object System.IO.StreamReader($entry.Open())
    [xml]$xml = $reader.ReadToEnd()
    $reader.Close()
    $zip.Dispose()
    $ns = New-Object System.Xml.XmlNamespaceManager($xml.NameTable)
    $ns.AddNamespace('w', 'http://schemas.openxmlformats.org/wordprocessingml/2006/main')
    $paragraphs = @()
    foreach ($p in $xml.SelectNodes('//w:body/w:p', $ns)) {
      $text = ($p.SelectNodes('.//w:t', $ns) | ForEach-Object { $_.'#text' }) -join ''
      if (-not [string]::IsNullOrWhiteSpace($text)) {
        $paragraphs += $text
      }
    }
    $paragraphs | ConvertTo-Json -Compress
  `;
  const rawJson = execFileSync(
    'powershell',
    ['-NoProfile', '-Command', psScript],
    { encoding: 'utf8' },
  ).trim();
  const paragraphs = JSON.parse(rawJson);

  return paragraphs.map((raw) =>
    raw
      .replace(/\s*\([^)]+\)\s*$/g, '')
      .replace(/ParamjeetKaur/g, 'Paramjeet Kaur')
      .replace(/ManmeetKaur/g, 'Manmeet Kaur')
      .replace(/\bisHarpal\b/g, 'is Harpal')
      .replace(/ {2,}/g, ' ')
      .trim(),
  );
}

async function scrollToSelector(page, selector, block = 'start') {
  await page.evaluate(
    (sel, blk) => {
      const el = document.querySelector(sel);
      if (el) el.scrollIntoView({ behavior: 'instant', block: blk });
    },
    selector,
    block,
  );
}

function startStaticServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
      let filePath = path.join(DIST, urlPath === '/' ? 'index.html' : urlPath);
      if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
        filePath = path.join(filePath, 'index.html');
      }
      if (!fs.existsSync(filePath) && !path.extname(filePath)) {
        const idx = path.join(DIST, urlPath, 'index.html');
        if (fs.existsSync(idx)) filePath = idx;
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

async function run() {
  if (!fs.existsSync(DOCX_PATH)) {
    throw new Error(`Reference docx not found: ${DOCX_PATH}`);
  }
  const docxTexts = extractNormalizedDocxParagraphs(DOCX_PATH);
  console.log(`\nExtracted ${docxTexts.length} normalized paragraphs from COMMENTS FOR WEBSITE.docx.`);
  check('DOCX contains exact 16 non-empty paragraphs', docxTexts.length === 16, `count=${docxTexts.length}`);

  const docxTextSet = new Set(docxTexts);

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
    page.on('response', (res) => {
      if (res.status() >= 400) failedUrls.push(`${res.status()} ${res.url()}`);
    });
    page.on('pageerror', (err) => pageErrors.push(err.message));

    // =========================================================================
    // 1. Desktop (1280px) inspection on /success-stories/
    // =========================================================================
    console.log('\n[1/4] Inspecting /success-stories/ at 1280x900...');
    await page.setViewport({ width: 1280, height: 900 });
    await page.goto(`http://127.0.0.1:${PORT}/success-stories/`, {
      waitUntil: 'networkidle0',
    });

    const initialData = await page.evaluate(() => {
      const storiesCards = document.querySelectorAll('#stories-section .story-card');
      const section = document.querySelector('#client-reviews');
      const heading = document.querySelector('#client-reviews-heading')?.textContent?.trim();
      const filterBtns = Array.from(
        document.querySelectorAll('#client-reviews-filters .review-filter-btn'),
      ).map((btn) => ({
        text: btn.textContent?.trim(),
        filter: btn.getAttribute('data-filter'),
        ariaPressed: btn.getAttribute('aria-pressed'),
      }));
      const liveText = document.querySelector('#client-reviews-result-count')?.textContent?.trim();
      const rows = Array.from(
        document.querySelectorAll('#client-reviews-accordion .client-review-item'),
      ).map((item) => {
        const trigger = item.querySelector('.review-accordion-trigger');
        const preview = item.querySelector('.review-preview');
        const panel = item.querySelector('.review-accordion-panel');
        const previewStyle = preview ? getComputedStyle(preview) : null;
        return {
          id: item.getAttribute('data-review-id'),
          serviceCategory: item.getAttribute('data-service-category'),
          author: item.querySelector('.review-author')?.textContent?.trim() || null,
          destination: item.querySelector('.review-destination')?.textContent?.trim() || null,
          service: item.querySelector('.review-service')?.textContent?.trim() || null,
          hometown: item.querySelector('.review-hometown')?.textContent?.trim() || null,
          previewText: preview?.textContent?.trim() || '',
          panelText: panel?.querySelector('blockquote')?.textContent?.trim() || '',
          ariaExpanded: trigger?.getAttribute('aria-expanded'),
          panelHidden: panel ? panel.hasAttribute('hidden') : null,
          previewWhiteSpace: previewStyle?.whiteSpace,
          previewTextOverflow: previewStyle?.textOverflow,
          previewHeight: preview ? preview.getBoundingClientRect().height : 0,
        };
      });

      return {
        sectionExists: Boolean(section),
        storiesCardCount: storiesCards.length,
        heading,
        filterBtns,
        liveText,
        rows,
        overflowX: document.documentElement.scrollWidth > window.innerWidth,
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
      };
    });

    check('#stories-section keeps exact 6 documented case studies', initialData.storiesCardCount === 6);
    check('#client-reviews section exists', initialData.sectionExists);
    check('Section heading is "Client reviews"', initialData.heading === 'Client reviews');
    check(
      'Zero horizontal overflow at 1280px',
      !initialData.overflowX,
      `scrollWidth=${initialData.scrollWidth}, innerWidth=${initialData.innerWidth}`,
    );
    check(
      'Filter buttons match All (16), Study visas (9), Tourist visas (6)',
      initialData.filterBtns.length === 3 &&
        initialData.filterBtns[0].text === 'All (16)' &&
        initialData.filterBtns[0].ariaPressed === 'true' &&
        initialData.filterBtns[1].text === 'Study visas (9)' &&
        initialData.filterBtns[2].text === 'Tourist visas (6)',
      JSON.stringify(initialData.filterBtns),
    );
    check(
      'Initial live status reads "Showing 16 reviews"',
      initialData.liveText === 'Showing 16 reviews',
      initialData.liveText,
    );
    check('Accordion renders exactly 16 rows', initialData.rows.length === 16);

    const seenAuthors = new Set();
    const seenQuotes = new Set();
    initialData.rows.forEach((row, i) => {
      const exp = EXPECTED_OUTCOMES_REVIEWS[i];
      seenAuthors.add(row.author);
      seenQuotes.add(row.panelText);

      check(
        `Row ${i + 1} (${exp.author}) matches order, metadata & category`,
        row.id === exp.id &&
          row.author === exp.author &&
          row.destination === exp.destination &&
          row.service === exp.service &&
          row.serviceCategory === exp.serviceCategory &&
          row.hometown === exp.hometown,
        `${row.author} | ${row.destination} | ${row.service} | ${row.hometown}`,
      );
      check(
        `Row ${i + 1} (${exp.author}) text matches normalized DOCX paragraph verbatim`,
        docxTextSet.has(row.panelText) &&
          !/\((?:[^)]*(?:VISA|PERMIT)[^)]*)\)/i.test(row.panelText) &&
          !/ {2,}/.test(row.panelText),
        `length=${row.panelText.length}`,
      );
      check(
        `Row ${i + 1} (${exp.author}) starts collapsed with 1-line truncated preview`,
        row.ariaExpanded === 'false' &&
          row.panelHidden === true &&
          row.previewWhiteSpace === 'nowrap' &&
          row.previewTextOverflow === 'ellipsis' &&
          row.previewHeight > 0 &&
          row.previewHeight <= 30,
        `height=${row.previewHeight}px`,
      );
    });

    check('All 16 authors are unique (zero duplicates)', seenAuthors.size === 16);
    check('All 16 complete texts are unique (zero duplicates)', seenQuotes.size === 16);
    check('Every DOCX paragraph appears once on /success-stories/', seenQuotes.size === docxTextSet.size);

    // Screenshot collapsed state at 1280px
    await scrollToSelector(page, '#client-reviews', 'start');
    await page.screenshot({
      path: path.join(ARTIFACTS_ROOT, 'outcomes-16-reviews-1280px.png'),
      fullPage: false,
    });

    // Test single-open accordion expansion across ALL 16 rows
    console.log('\n[2/4] Verifying single-open accordion clicks on all 16 rows...');
    for (let i = 0; i < initialData.rows.length; i++) {
      const targetId = initialData.rows[i].id;
      await page.click(`#client-review-trigger-${targetId}`);
      const stateAfterClick = await page.evaluate((id) => {
        const allItems = Array.from(
          document.querySelectorAll('#client-reviews-accordion .client-review-item'),
        );
        const expandedIds = allItems
          .filter(
            (el) =>
              el.querySelector('.review-accordion-trigger')?.getAttribute('aria-expanded') === 'true',
          )
          .map((el) => el.getAttribute('data-review-id'));
        const activeEl = document.querySelector(`[data-review-id="${id}"]`);
        const panelVisible =
          activeEl && !activeEl.querySelector('.review-accordion-panel')?.hasAttribute('hidden');
        const previewHidden =
          activeEl && activeEl.querySelector('.review-preview')?.hasAttribute('hidden');
        return { expandedIds, panelVisible, previewHidden };
      }, targetId);

      check(
        `Expanding row ${i + 1} (${targetId}) opens only that row`,
        stateAfterClick.expandedIds.length === 1 &&
          stateAfterClick.expandedIds[0] === targetId &&
          stateAfterClick.panelVisible === true &&
          stateAfterClick.previewHidden === true,
      );
    }

    // Capture expanded screenshot on Abhijeet Singh (last clicked, wait — let's expand Akshay Kumar to show long multi-sentence review nicely, then capture)
    await page.click('#client-review-trigger-review-akshay-kumar-lithuania');
    await scrollToSelector(page, '#client-review-trigger-review-akshay-kumar-lithuania', 'center');
    await page.screenshot({
      path: path.join(ARTIFACTS_ROOT, 'outcomes-16-reviews-expanded-1280px.png'),
      fullPage: false,
    });

    // Click Akshay again to verify collapse on second click
    await page.click('#client-review-trigger-review-akshay-kumar-lithuania');
    const expandedAfterToggle = await page.evaluate(() =>
      document.querySelectorAll('[aria-expanded="true"]').length,
    );
    check('Clicking open row closes it (0 expanded rows)', expandedAfterToggle === 0);

    // Filter verification
    console.log('\n[3/4] Verifying Study / Tourist / All filters...');
    await page.click('#client-review-trigger-review-manmeet-kaur-canada');
    await page.click('button[data-filter="study"]');
    const studyState = await page.evaluate(() => ({
      live: document.querySelector('#client-reviews-result-count')?.textContent?.trim(),
      visibleAuthors: Array.from(
        document.querySelectorAll('#client-reviews-accordion .client-review-item:not([hidden])'),
      ).map((el) => el.querySelector('.review-author')?.textContent?.trim()),
      anyExpanded: document.querySelectorAll('#client-reviews-accordion [aria-expanded="true"]').length,
    }));
    check(
      'Study filter shows 9 study reviews and collapses open rows',
      studyState.live === 'Showing 9 study visa reviews' &&
        studyState.visibleAuthors.length === 9 &&
        studyState.anyExpanded === 0 &&
        !studyState.visibleAuthors.includes('Abhijeet Singh'),
      `${studyState.visibleAuthors.length} rows`,
    );

    await page.click('button[data-filter="tourist"]');
    const touristState = await page.evaluate(() => ({
      live: document.querySelector('#client-reviews-result-count')?.textContent?.trim(),
      visibleAuthors: Array.from(
        document.querySelectorAll('#client-reviews-accordion .client-review-item:not([hidden])'),
      ).map((el) => el.querySelector('.review-author')?.textContent?.trim()),
    }));
    check(
      'Tourist filter shows 6 tourist reviews',
      touristState.live === 'Showing 6 tourist visa reviews' &&
        touristState.visibleAuthors.length === 6 &&
        !touristState.visibleAuthors.includes('Abhijeet Singh'),
      `${touristState.visibleAuthors.length} rows`,
    );

    await page.click('button[data-filter="all"]');
    const allResetState = await page.evaluate(() => ({
      live: document.querySelector('#client-reviews-result-count')?.textContent?.trim(),
      visibleCount: document.querySelectorAll(
        '#client-reviews-accordion .client-review-item:not([hidden])',
      ).length,
      hasAbhijeet: Boolean(
        document.querySelector(
          '[data-review-id="review-abhijeet-singh-portugal"]:not([hidden])',
        ),
      ),
    }));
    check(
      'All filter restores all 16 reviews including Abhijeet Singh (Job seeker visa)',
      allResetState.live === 'Showing 16 reviews' &&
        allResetState.visibleCount === 16 &&
        allResetState.hasAbhijeet,
    );

    // =========================================================================
    // 4. Tablet (768px), Mobile (360px), & Homepage isolation check
    // =========================================================================
    console.log('\n[4/4] Verifying Tablet (768px), Mobile (360px) & Homepage isolation...');
    await page.setViewport({ width: 768, height: 1024 });
    await scrollToSelector(page, '#client-reviews', 'start');
    const overflow768 = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    check('Zero horizontal overflow at 768px', !overflow768);
    await page.screenshot({
      path: path.join(ARTIFACTS_ROOT, 'outcomes-16-reviews-768px.png'),
      fullPage: false,
    });

    await page.setViewport({ width: 360, height: 800 });
    await scrollToSelector(page, '#client-reviews', 'start');
    const overflow360 = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    check('Zero horizontal overflow at 360px', !overflow360);
    await page.screenshot({
      path: path.join(ARTIFACTS_ROOT, 'outcomes-16-reviews-360px.png'),
      fullPage: false,
    });

    await page.click('#client-review-trigger-review-archna-latvia');
    await scrollToSelector(page, '#client-review-trigger-review-archna-latvia', 'center');
    await page.screenshot({
      path: path.join(ARTIFACTS_ROOT, 'outcomes-16-reviews-expanded-360px.png'),
      fullPage: false,
    });

    // Homepage check
    await page.setViewport({ width: 1280, height: 900 });
    await page.goto(`http://127.0.0.1:${PORT}/`, { waitUntil: 'networkidle0' });
    const homeCheck = await page.evaluate(() => {
      const authors = Array.from(
        document.querySelectorAll('#marquee-group-primary .review-card > div.border-t span.font-bold'),
      ).map((el) => el.textContent?.trim());
      const section = document.querySelector('#marquee-group-primary')?.closest('section');
      const badgeHref = section?.querySelector('a[href="/success-stories/"]')?.textContent?.trim() || '';
      return { authors, badgeHref };
    });
    check(
      'Homepage preserves exact 6 reviews & All Case Studies (6) badge',
      homeCheck.authors.length === 6 &&
        JSON.stringify(homeCheck.authors) ===
          JSON.stringify([
            'Paramjeet Kaur',
            'Sumit',
            'Akshay Kumar',
            'Aarush',
            'Archna',
            'Abhijeet Singh',
          ]) &&
        homeCheck.badgeHref.includes('All Case Studies (6)'),
      `${JSON.stringify(homeCheck.authors)} | badge="${homeCheck.badgeHref}"`,
    );

    const nonVercel404s = failedUrls.filter(
      (u) => !u.endsWith('/_vercel/insights/script.js') && !u.endsWith('/favicon.ico'),
    );
    check(
      'Zero unexpected HTTP >=400 responses or uncaught page errors',
      nonVercel404s.length === 0 && pageErrors.length === 0,
      `nonVercel404s=${JSON.stringify(nonVercel404s)} | pageErrors=${JSON.stringify(pageErrors)}`,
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
