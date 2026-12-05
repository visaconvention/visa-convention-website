/**
 * tests/verify-document-apostille-list.js
 *
 * Automated Verification Suite for /services/document-apostille/ "Documents for Apostille" list:
 * 1. Heading & spelling check ("Documents for Apostille", zero "Apostile" / misspellings)
 * 2. Exact order of 6 top-level entries & separate "Power of Attorney (PoA)" and "Educational documents"
 * 3. Semantic nested <ul>/<li> list of 6 educational document types beneath "Educational documents"
 * 4. Every supplied document appears exactly once (no duplicates)
 * 5. Unrelated sibling ServicePageLayout pages remain unaffected
 * 6. Zero horizontal overflow & readable nested list at 360px, 768px, and 1280px
 */

import puppeteer from 'puppeteer-core';
import http from 'http';
import fs from 'fs';
import path from 'path';

const DIST = path.resolve('dist');
const EDGE_PATH = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const ARTIFACTS_DIR =
  'C:\\Users\\ACER\\.gemini\\antigravity\\brain\\7ca130ef-5e70-4578-88a2-0879acc42caa';
const PORT = 4398;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
};

const EXPECTED_TOP_LEVEL = [
  'Birth certificate',
  'Police Clearance Certificate (PCC)',
  'Marriage, divorce, or single-status certificates',
  'Medical fitness certificates and personal affidavits',
  'Power of Attorney (PoA)',
  'Educational documents',
];

const EXPECTED_EDUCATIONAL = [
  'Degree certificates',
  'Diplomas',
  'Mark sheets',
  'Transcripts',
  'Class 10th and Class 12th certificates',
  'Transfer certificates',
];

const server = http.createServer((req, res) => {
  let cleanUrl = decodeURIComponent((req.url || '/').split('?')[0]);
  if (cleanUrl.endsWith('/')) cleanUrl += 'index.html';
  let file = path.join(DIST, cleanUrl);
  if (!path.extname(file)) {
    if (fs.existsSync(file + '.html')) file += '.html';
    else if (fs.existsSync(path.join(file, 'index.html'))) file = path.join(file, 'index.html');
  }
  if (fs.existsSync(file) && fs.statSync(file).isFile()) {
    const ext = path.extname(file).toLowerCase();
    res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
    fs.createReadStream(file).pipe(res);
  } else {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Not Found');
  }
});

let passed = 0;
let failed = 0;

function assert(cond, msg, detail = '') {
  if (cond) {
    console.log(`  ✅ PASS: ${msg}`);
    passed++;
  } else {
    console.error(`  ❌ FAIL: ${msg}${detail ? ` (${detail})` : ''}`);
    failed++;
  }
}

server.listen(PORT, async () => {
  console.log('==================================================================');
  console.log('    VISA CONVENTION — DOCUMENT APOSTILLE LIST VERIFICATION QA     ');
  console.log('==================================================================\n');

  let browser;
  const pageErrors = [];

  try {
    const launchOptions = fs.existsSync(EDGE_PATH)
      ? { executablePath: EDGE_PATH, headless: 'new', args: ['--no-sandbox', '--disable-setuid-sandbox'] }
      : { channel: 'chrome', headless: 'new', args: ['--no-sandbox', '--disable-setuid-sandbox'] };

    browser = await puppeteer.launch(launchOptions);
    const page = await browser.newPage();
    page.on('pageerror', (err) => pageErrors.push(err.message));

    await page.setViewport({ width: 1280, height: 900 });
    await page.goto(`http://localhost:${PORT}/services/document-apostille/`, { waitUntil: 'networkidle0' });

    const data = await page.evaluate(() => {
      const sec = document.getElementById('documents-list-section');
      const heading = sec?.querySelector('h2')?.textContent?.trim();
      const topList = sec?.querySelector(':scope > ul');
      const topItems = topList ? Array.from(topList.children) : [];

      const parsed = topItems.map((li) => {
        const label = li.querySelector(':scope > div > span')?.textContent?.trim();
        const nestedUl = li.querySelector(':scope > ul');
        const subItems = nestedUl
          ? Array.from(nestedUl.children).map((subLi) =>
              subLi.querySelector('span:last-child')?.textContent?.trim()
            )
          : [];
        return { label, subItems, hasNestedUl: Boolean(nestedUl) };
      });

      const bodyText = document.body.innerText;
      const hasMisspelling = /apostile|appostille|apostil\b/i.test(bodyText);
      const useCasesText = Array.from(document.querySelectorAll('h2')).map((h) => h.textContent?.trim());

      return {
        exists: Boolean(sec),
        heading,
        parsed,
        bodyText,
        hasMisspelling,
        useCasesText,
      };
    });

    assert(data.exists, '#documents-list-section exists on /services/document-apostille/');
    assert(data.heading === 'Documents for Apostille', `Section heading is "Documents for Apostille" (Found: "${data.heading}")`);
    assert(!data.hasMisspelling, 'Zero misspellings of "Apostille" anywhere on page');
    assert(
      data.useCasesText.includes('What Is Document Apostille Assistance?') &&
        data.useCasesText.includes('Who Can Benefit from This Service?'),
      'Existing Apostille explanation and use-cases sections preserved'
    );

    assert(
      data.parsed.length === 6,
      `Top-level list renders exact 6 entries (Found: ${data.parsed.length})`
    );
    assert(
      JSON.stringify(data.parsed.map((p) => p.label)) === JSON.stringify(EXPECTED_TOP_LEVEL),
      'Top-level entries appear in exact requested order ("Power of Attorney (PoA)" and "Educational documents" separate)'
    );

    const eduEntry = data.parsed[5];
    assert(eduEntry?.hasNestedUl === true, '"Educational documents" renders a semantic nested <ul> element');
    assert(
      JSON.stringify(eduEntry?.subItems) === JSON.stringify(EXPECTED_EDUCATIONAL),
      'Nested educational document list contains exact 6 entries in exact order'
    );

    // Ensure every supplied entry appears strictly once inside the section text
    const secText = await page.evaluate(() => document.getElementById('documents-list-section')?.innerText || '');
    for (const term of [...EXPECTED_TOP_LEVEL, ...EXPECTED_EDUCATIONAL]) {
      const count = secText.split(term).length - 1;
      assert(count === 1, `Entry "${term}" appears exactly once (Count: ${count})`);
    }

    // Check unread sibling page remains scoped without Documents for Apostille section
    await page.goto(`http://localhost:${PORT}/services/pcc-assistance/`, { waitUntil: 'networkidle0' });
    const pccHasDocSection = await page.evaluate(() => Boolean(document.getElementById('documents-list-section')));
    assert(!pccHasDocSection, 'Sibling service page (/services/pcc-assistance/) remains scoped and unaffected');

    // Responsive check at 360px, 768px, 1280px on /services/document-apostille/
    await page.goto(`http://localhost:${PORT}/services/document-apostille/`, { waitUntil: 'networkidle0' });
    for (const width of [360, 768, 1280]) {
      await page.setViewport({ width, height: 900 });
      await new Promise((r) => setTimeout(r, 80));

      const metrics = await page.evaluate(() => {
        const overflow = document.documentElement.scrollWidth > window.innerWidth;
        const sec = document.getElementById('documents-list-section');
        const subItems = Array.from(document.querySelectorAll('#documents-list-section ul ul li'));
        const nestedReadable = subItems.every((li) => {
          const rect = li.getBoundingClientRect();
          const span = li.querySelector('span:last-child');
          const cs = span ? window.getComputedStyle(span) : window.getComputedStyle(li);
          return rect.width > 120 && rect.height > 0 && parseFloat(cs.fontSize) >= 12;
        });
        const eduRect = document.querySelector('#documents-list-section > ul > li:nth-child(6)')?.getBoundingClientRect();
        const nestedRect = document.querySelector('#documents-list-section > ul > li:nth-child(6) > ul')?.getBoundingClientRect();
        const nestedIndented = eduRect && nestedRect ? nestedRect.left > eduRect.left + 12 : false;
        return {
          overflow,
          secVisible: sec ? sec.getBoundingClientRect().height > 100 : false,
          nestedReadable,
          nestedIndented,
        };
      });

      assert(!metrics.overflow, `/services/document-apostille/ @ ${width}px: Zero horizontal overflow`);
      assert(metrics.secVisible && metrics.nestedReadable && metrics.nestedIndented, `/services/document-apostille/ @ ${width}px: Nested list clearly indented and readable`);
    }

    // Capture 1280px and 360px evidence screenshots
    await page.setViewport({ width: 1280, height: 900 });
    await page.screenshot({ path: path.join(ARTIFACTS_DIR, 'apostille-desktop-1280px.png'), fullPage: true });
    await page.setViewport({ width: 360, height: 800 });
    await page.screenshot({ path: path.join(ARTIFACTS_DIR, 'apostille-mobile-360px.png'), fullPage: true });

    assert(pageErrors.length === 0, `Zero JS runtime errors (Errors: ${pageErrors.length})`);
  } catch (err) {
    console.error('Fatal error:', err);
    failed++;
  } finally {
    if (browser) await browser.close();
    server.close();
  }

  console.log('\n==================================================================');
  console.log(`TOTAL CHECKS: ${passed + failed}`);
  console.log(`PASSED      : ${passed}`);
  console.log(`FAILED      : ${failed}`);
  console.log('==================================================================');

  process.exit(failed > 0 ? 1 : 0);
});
