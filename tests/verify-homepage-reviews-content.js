/**
 * tests/verify-homepage-reviews-content.js
 *
 * Verifies Visa Convention's homepage carousel ("Real Journeys, Verified Approvals"):
 * 1. Exact order and content of the 6 supplied client review cards on homepage (scoped to homepage)
 * 2. Plain text quote wrapping (no doubled quotation marks)
 * 3. Optional hometown & institution behavior (no empty "()" or carried-over universities)
 * 4. Strict non-attribution of unsupported hardcoded claims (no unsupported 5-star ratings or ✓ Verified badges)
 * 5. Preservation of heading, "All Case Studies (6) ->" link, RTL floating animation, pause/resume, left/right arrow controls
 * 6. Following "All Case Studies (6) ->" opens /success-stories/ with original 6 case study records intact
 * 7. Mobile (375px/390px) & Desktop (1440px) card cycle verification & screenshots
 */

import puppeteer from 'puppeteer-core';
import http from 'http';
import fs from 'fs';
import path from 'path';

const DIST = path.resolve('dist');
const EDGE_PATH = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const ARTIFACTS_ROOT = 'C:\\Users\\ACER\\.gemini\\antigravity\\brain\\7ca130ef-5e70-4578-88a2-0879acc42caa';
const ARTIFACTS_DIR = path.join(ARTIFACTS_ROOT, 'scratch');
const PORT = 4395;

if (!fs.existsSync(ARTIFACTS_DIR)) {
  fs.mkdirSync(ARTIFACTS_DIR, { recursive: true });
}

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

const EXPECTED_REVIEWS = [
  {
    author: 'Paramjeet Kaur',
    destination: 'Germany',
    hometown: 'Hanumangarh, Rajasthan',
    quote: 'Their team helped me with all the documentation and also prepared me for my embassy interview.',
  },
  {
    author: 'Sumit',
    destination: 'Singapore',
    hometown: 'Sirsa',
    quote: 'I got my Singapore study visa for a Diploma in Hospitality and Tourism Management with the help of Visa Convention.',
  },
  {
    author: 'Akshay Kumar',
    destination: 'Lithuania',
    hometown: 'Jaipur',
    quote: 'The team at Visa Convention guided me through the whole process, explained the documentation properly, and helped me at every step.',
  },
  {
    author: 'Aarush',
    destination: 'Dubai, UAE',
    hometown: null,
    quote: 'The process was easy, and I did not have to worry much about the paperwork.',
  },
  {
    author: 'Archna',
    destination: 'Latvia',
    hometown: null,
    quote: 'My name is Archna, and I recently received my Latvia study visa for a PhD programme with the help of Visa Convention.',
  },
  {
    author: 'Abhijeet Singh',
    destination: 'Portugal',
    hometown: null,
    quote: 'I got my Portugal Job Seeker Visa through Visa Convention.',
  },
];

const OLD_UNIVERSITIES = [
  'University of British Columbia',
  'University of Manchester',
  'Tashkent State Medical University',
  'Technical University of Munich',
  'Trinity College Dublin',
  'Family Visitor',
];

const server = http.createServer((req, res) => {
  let cleanUrl = decodeURIComponent(req.url.split('?')[0]);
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

function assert(condition, msg) {
  if (condition) {
    console.log(`  ✅ PASS: ${msg}`);
    passed++;
  } else {
    console.error(`  ❌ FAIL: ${msg}`);
    failed++;
  }
}

server.listen(PORT, async () => {
  console.log('================================================================');
  console.log('   VISA CONVENTION — HOMEPAGE REVIEWS CONTENT & PARITY AUDIT    ');
  console.log('================================================================\n');

  let browser;
  try {
    const launchOptions = fs.existsSync(EDGE_PATH)
      ? { executablePath: EDGE_PATH, headless: 'new', args: ['--no-sandbox', '--disable-setuid-sandbox'] }
      : { channel: 'chrome', headless: 'new', args: ['--no-sandbox', '--disable-setuid-sandbox'] };

    browser = await puppeteer.launch(launchOptions);
    const page = await browser.newPage();
    await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'no-preference' }]);

    // -----------------------------------------------------------------
    // 1. DESKTOP (1440px) HOMEPAGE AUDIT
    // -----------------------------------------------------------------
    console.log('--- 1. DESKTOP (1440px) CAROUSEL CONTENT & STRUCTURE ---');
    await page.setViewport({ width: 1440, height: 900 });
    await page.goto(`http://localhost:${PORT}/`, { waitUntil: 'networkidle0' });

    const desktopAudit = await page.evaluate(() => {
      const section = document.getElementById('reviews-section');
      const h2 = section?.querySelector('h2')?.innerText.trim() || '';
      const badge = section?.querySelector('.rounded-full')?.innerText.trim() || '';
      const allCaseLink = section?.querySelector('a[href="/success-stories/"]');
      const allCaseText = allCaseLink?.innerText.trim() || '';

      const primaryGroup = document.getElementById('marquee-group-primary');
      const cloneGroup = document.getElementById('marquee-group-clone');
      const cards = primaryGroup ? Array.from(primaryGroup.querySelectorAll('.review-card')) : [];
      const cloneCards = cloneGroup ? Array.from(cloneGroup.querySelectorAll('.review-card')) : [];

      const extractedCards = cards.map((card) => {
        const destination = card.querySelector('.rounded-full')?.textContent.trim() || '';
        const quote = card.querySelector('p')?.textContent.trim() || '';
        const author = card.querySelector('.border-t .font-bold span:first-child')?.textContent.trim() || '';
        const allSpansFooter = Array.from(card.querySelectorAll('.border-t span')).map((s) => s.textContent.trim());
        const starCount = card.querySelectorAll('svg.fill-current').length;
        const hasVerifiedBadge = card.innerText.includes('Verified');
        const hasEmptyParens = card.innerText.includes('()');
        const ariaLabel = card.getAttribute('aria-label') || '';
        const linksInsideCard = card.querySelectorAll('a').length;
        const text = card.innerText;
        return { destination, quote, author, allSpansFooter, starCount, hasVerifiedBadge, hasEmptyParens, ariaLabel, linksInsideCard, text };
      });

      const hasGridClass = Boolean(section?.querySelector('#homepage-reviews-grid'));
      const hasReadMoreBtn = Array.from(section?.querySelectorAll('button') || []).some((b) =>
        /read full review|read more/i.test(b.innerText)
      );
      const reviewsSectionsCount = document.querySelectorAll('[id*="reviews"]').length;

      return {
        exists: Boolean(section),
        h2,
        badge,
        allCaseText,
        cardCount: cards.length,
        cloneCount: cloneCards.length,
        cloneAriaHidden: cloneGroup?.getAttribute('aria-hidden') === 'true',
        extractedCards,
        hasGridClass,
        hasReadMoreBtn,
        reviewsSectionsCount,
        sectionHtml: section?.innerText || '',
      };
    });

    assert(desktopAudit.exists, 'Reviews section #reviews-section renders on homepage');
    assert(desktopAudit.h2 === 'Real Journeys, Verified Approvals', `Heading preserved: "${desktopAudit.h2}"`);
    assert(desktopAudit.badge.toUpperCase().includes('VERIFIED CLIENT OUTCOMES'), `Badge preserved: "${desktopAudit.badge}"`);
    assert(desktopAudit.allCaseText === 'All Case Studies (6) →', `"All Case Studies (6) →" link preserved (Actual: "${desktopAudit.allCaseText}")`);
    assert(!desktopAudit.hasGridClass && !desktopAudit.hasReadMoreBtn, 'No grid, accordion, or "Read more" button added');
    assert(desktopAudit.cardCount === 6 && desktopAudit.cloneCount === 6, 'Primary (6) + Clone (6) floating cards preserved');
    assert(desktopAudit.cloneAriaHidden, 'Clone group hidden from screen readers');

    EXPECTED_REVIEWS.forEach((exp, idx) => {
      const card = desktopAudit.extractedCards[idx];
      assert(card.author === exp.author, `Slot ${idx + 1}: Author matches "${exp.author}" (Actual: "${card.author}")`);
      assert(card.destination === exp.destination, `Slot ${idx + 1}: Destination matches "${exp.destination}" (Actual: "${card.destination}")`);
      const expectedWrapped = `"${exp.quote}"`;
      assert(card.quote === expectedWrapped, `Slot ${idx + 1}: Quotation matches plain wrapped text without doubled quotes`);
      assert(!card.quote.includes('""') && !card.quote.includes('“'), `Slot ${idx + 1}: No doubled or nested quotation marks`);
      if (exp.hometown) {
        assert(card.text.includes(`(${exp.hometown})`), `Slot ${idx + 1}: Displays hometown "(${exp.hometown})"`);
      } else {
        assert(!card.hasEmptyParens, `Slot ${idx + 1}: No empty "()" rendered for missing hometown`);
      }
      assert(card.starCount === 0, `Slot ${idx + 1}: No unsupported hardcoded star ratings rendered`);
      assert(!card.hasVerifiedBadge, `Slot ${idx + 1}: No unsupported "✓ Verified" badge rendered`);
      assert(card.linksInsideCard === 0, `Slot ${idx + 1}: No carried-over individual case-study link inside card`);
      const leakedOldUni = OLD_UNIVERSITIES.some((u) => card.text.includes(u));
      assert(!leakedOldUni, `Slot ${idx + 1}: Zero previous reviewer universities leaked`);
    });

    // Screenshot desktop initial state
    const desktopSection = await page.$('#reviews-section');
    await page.evaluate(() => document.getElementById('reviews-section')?.scrollIntoView({ block: 'center' }));
    await page.click('#reviews-pause-toggle-btn');
    await new Promise((r) => setTimeout(r, 200));
    const desktopPausedState = await page.evaluate(() => ({
      dataPaused: document.getElementById('reviews-marquee-wrapper')?.getAttribute('data-paused'),
      label: document.getElementById('reviews-pause-label')?.textContent?.trim(),
      cardDims: Array.from(document.querySelectorAll('#marquee-group-primary .review-card')).map((c) => {
        const r = c.getBoundingClientRect();
        return { w: Math.round(r.width), h: Math.round(r.height) };
      }),
    }));
    assert(desktopPausedState.dataPaused === 'true' && desktopPausedState.label === 'Resume', 'Desktop Pause toggles data-paused="true" and label "Resume"');
    assert(desktopPausedState.cardDims.every((d) => d.w === 380 && d.h === 390), `Desktop cards maintain exact 380x390px dimensions`);
    if (desktopSection) {
      await desktopSection.screenshot({
        path: path.join(ARTIFACTS_ROOT, 'reviews-updated-desktop-1440px.png'),
      });
    }

    // Test Previous/Next controls & cycling through cards on desktop
    console.log('\n--- 2. DESKTOP INTERACTIVE CONTROLS (PAUSE/RESUME + LEFT/RIGHT ARROWS) ---');
    await page.click('#reviews-pause-toggle-btn'); // resume
    await new Promise((r) => setTimeout(r, 150));

    const playBeforeArrow = await page.evaluate(() => {
      const w = document.getElementById('reviews-marquee-wrapper');
      return {
        paused: w?.getAttribute('data-paused'),
        scrollLeft: w?.scrollLeft || 0,
      };
    });
    assert(playBeforeArrow.paused === 'false', 'Resume button sets data-paused="false"');

    // Click Right arrow to advance through cards
    await page.click('#reviews-nudge-right-btn');
    await new Promise((r) => setTimeout(r, 500));
    const afterRight1 = await page.evaluate(() => {
      const w = document.getElementById('reviews-marquee-wrapper');
      return { paused: w?.getAttribute('data-paused'), scrollLeft: w?.scrollLeft || 0 };
    });
    assert(afterRight1.scrollLeft > playBeforeArrow.scrollLeft, `Right arrow scrolls carousel forward (scrollLeft: ${afterRight1.scrollLeft})`);

    await page.click('#reviews-nudge-right-btn');
    await new Promise((r) => setTimeout(r, 500));
    await page.click('#reviews-nudge-right-btn');
    await new Promise((r) => setTimeout(r, 500));
    if (desktopSection) {
      await desktopSection.screenshot({
        path: path.join(ARTIFACTS_DIR, 'updated-reviews-desktop-nudged-1440px.png'),
      });
    }

    const afterRight3 = await page.evaluate(() => document.getElementById('reviews-marquee-wrapper')?.scrollLeft || 0);
    assert(afterRight3 > afterRight1.scrollLeft, `Clicking right arrow cycles further across remaining cards (scrollLeft: ${afterRight3})`);

    // Click Left arrow to move back
    await page.click('#reviews-nudge-left-btn');
    await new Promise((r) => setTimeout(r, 500));
    const afterLeft1 = await page.evaluate(() => document.getElementById('reviews-marquee-wrapper')?.scrollLeft || 0);
    assert(afterLeft1 < afterRight3, `Left arrow scrolls carousel backward (scrollLeft: ${afterLeft1} < ${afterRight3})`);

    // Test "All Case Studies (6) ->" navigation opens /success-stories/ with untouched records
    console.log('\n--- 3. "ALL CASE STUDIES (6)" DESTINATION ISOLATION AUDIT ---');
    await Promise.all([
      page.waitForNavigation({ waitUntil: 'networkidle0' }),
      page.click('#reviews-section a[href="/success-stories/"]'),
    ]);
    const storiesAudit = await page.evaluate(() => ({
      pathname: window.location.pathname,
      h1: document.querySelector('h1')?.innerText.trim(),
      cardCount: document.querySelectorAll('.story-card').length,
      bodyText: document.body.innerText,
    }));
    assert(storiesAudit.pathname === '/success-stories/', `"All Case Studies (6)" navigates to /success-stories/ (Actual: ${storiesAudit.pathname})`);
    assert(storiesAudit.h1 === 'Verified Outcomes', 'Verified Outcomes page H1 unchanged');
    assert(storiesAudit.cardCount === 6, `Verified Outcomes page retains all 6 case studies (Actual: ${storiesAudit.cardCount})`);
    assert(
      storiesAudit.bodyText.includes('M. S.') &&
      storiesAudit.bodyText.includes('University of British Columbia') &&
      storiesAudit.bodyText.includes('Trinity College Dublin'),
      'Verified Outcomes retains its own original candidate & university records'
    );
    const leakedHomepageNameOnOutcomes = ['Paramjeet Kaur', 'Akshay Kumar', 'Abhijeet Singh', 'Aarush', 'Archna'].some((n) =>
      storiesAudit.bodyText.includes(n)
    );
    assert(!leakedHomepageNameOnOutcomes, 'Homepage-only reviews do NOT overwrite Verified Outcomes records');

    // -----------------------------------------------------------------
    // 4. MOBILE (390px) AUDIT & SCREENSHOTS
    // -----------------------------------------------------------------
    console.log('\n--- 4. MOBILE (390px) CAROUSEL & CYCLING AUDIT ---');
    await page.setViewport({ width: 390, height: 844 });
    await page.goto(`http://localhost:${PORT}/`, { waitUntil: 'networkidle0' });

    const mobileAudit = await page.evaluate(() => {
      const primaryGroup = document.getElementById('marquee-group-primary');
      const cards = primaryGroup ? Array.from(primaryGroup.querySelectorAll('.review-card')) : [];
      const docOverflow = document.documentElement.scrollWidth > document.documentElement.clientWidth;
      return {
        cardCount: cards.length,
        docOverflow,
        cardWidths: cards.map((c) => Math.round(c.getBoundingClientRect().width)),
        cardHeights: cards.map((c) => Math.round(c.getBoundingClientRect().height)),
      };
    });

    assert(!mobileAudit.docOverflow, 'Mobile 390px has 0px horizontal overflow');
    assert(mobileAudit.cardCount === 6, 'Mobile renders all 6 review cards');
    assert(mobileAudit.cardWidths.every((w) => w === 285) && mobileAudit.cardHeights.every((h) => h === 370), 'Mobile cards maintain exact 285x370px dimensions');

    const mobileSection = await page.$('#reviews-section');
    await page.evaluate(() => document.getElementById('reviews-section')?.scrollIntoView({ block: 'center' }));
    await page.click('#reviews-pause-toggle-btn'); // pause on Card 1
    await new Promise((r) => setTimeout(r, 200));
    const mobilePaused = await page.evaluate(() => ({
      dataPaused: document.getElementById('reviews-marquee-wrapper')?.getAttribute('data-paused'),
      label: document.getElementById('reviews-pause-label')?.textContent?.trim(),
    }));
    assert(mobilePaused.dataPaused === 'true' && mobilePaused.label === 'Resume', 'Mobile Pause button pauses carousel cleanly');
    if (mobileSection) {
      await mobileSection.screenshot({
        path: path.join(ARTIFACTS_ROOT, 'reviews-updated-mobile-390px.png'),
      });
    }

    await page.click('#reviews-pause-toggle-btn'); // resume
    await new Promise((r) => setTimeout(r, 150));
    const mobileResumed = await page.evaluate(() => document.getElementById('reviews-marquee-wrapper')?.getAttribute('data-paused'));
    assert(mobileResumed === 'false', 'Mobile Resume button resumes carousel cleanly');

    // Cycle right & left on mobile to verify arrow controls across all cards
    await page.click('#reviews-nudge-right-btn');
    await new Promise((r) => setTimeout(r, 450));
    const mobRight1 = await page.evaluate(() => document.getElementById('reviews-marquee-wrapper')?.scrollLeft || 0);
    assert(mobRight1 > 0, `Mobile Right arrow advances carousel (scrollLeft: ${mobRight1})`);

    await page.click('#reviews-nudge-right-btn');
    await new Promise((r) => setTimeout(r, 450));
    await page.click('#reviews-nudge-right-btn');
    await new Promise((r) => setTimeout(r, 450));
    if (mobileSection) {
      await mobileSection.screenshot({
        path: path.join(ARTIFACTS_DIR, 'updated-reviews-mobile-390px-later-cards.png'),
      });
    }
    const mobRight3 = await page.evaluate(() => document.getElementById('reviews-marquee-wrapper')?.scrollLeft || 0);
    await page.click('#reviews-nudge-left-btn');
    await new Promise((r) => setTimeout(r, 450));
    const mobLeft1 = await page.evaluate(() => document.getElementById('reviews-marquee-wrapper')?.scrollLeft || 0);
    assert(mobLeft1 < mobRight3, `Mobile Left arrow rewinds carousel (${mobLeft1} < ${mobRight3})`);

    // Also test 320px and 375px zero overflow
    for (const w of [320, 360, 375, 430, 768, 1024, 1366, 1440]) {
      await page.setViewport({ width: w, height: 800 });
      await new Promise((r) => setTimeout(r, 80));
      const ov = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
      assert(!ov, `Viewport ${w}px: 0px horizontal overflow`);
    }
  } catch (err) {
    console.error('Error:', err);
    failed++;
  } finally {
    if (browser) await browser.close();
    server.close();
  }

  console.log('\n=======================================================');
  console.log(`TOTAL CHECKS: ${passed + failed}`);
  console.log(`PASSED: ${passed}`);
  console.log(`FAILED: ${failed}`);
  console.log('=======================================================');
  process.exit(failed > 0 ? 1 : 0);
});
