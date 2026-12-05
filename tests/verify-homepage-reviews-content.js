/**
 * tests/verify-homepage-reviews-content.js
 *
 * Comprehensive QA Suite for Visa Convention's Homepage Reviews Carousel
 * ("Real Journeys, Verified Approvals"):
 * 1. Complete full reviews from COMMENTS FOR WEBSITE.docx (no slicing, line-clamp, ellipsis, trailing tags, or double spaces)
 * 2. Exact 6 reviewers + destination labels + decorative SVG flags (DE, SG, LT, AE, LV, PT)
 * 3. Bold reviewer names & destination labels, single-line aligned footers, subtle divider
 * 4. Equal card height set dynamically to the tallest naturally rendered card at each width
 * 5. Cycling all 6 cards at 360px, 768px, 1280px, dynamic resize, and 200% browser zoom
 * 6. Pause/Resume, Left/Right arrows, mobile touch swipe, and "All Case Studies (6)" -> /success-stories/ isolation
 * 7. Zero internal scrollbars and zero horizontal page overflow
 */

import puppeteer from 'puppeteer-core';
import http from 'http';
import fs from 'fs';
import path from 'path';

const DIST = path.resolve('dist');
const EDGE_PATH = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const ARTIFACTS_ROOT = 'C:\\Users\\ACER\\.gemini\\antigravity\\brain\\7ca130ef-5e70-4578-88a2-0879acc42caa';
const SCRATCH_DIR = path.join(ARTIFACTS_ROOT, 'scratch');
const PORT = 4395;

if (!fs.existsSync(SCRATCH_DIR)) {
  fs.mkdirSync(SCRATCH_DIR, { recursive: true });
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
    flagCode: 'DE',
    hometown: 'Hanumangarh, Rajasthan',
    quote:
      'My name is Paramjeet Kaur, and I am from Hanumangarh, Rajasthan. I got my Germany tourist visa with the help of Visa Convention. Their team helped me with all the documentation and also prepared me for my embassy interview. They explained everything properly and guided me throughout the process. I am very happy with their support and thankful to the entire Visa Convention team for helping me get my visa. I would definitely recommend them to others.',
    finalSentence: 'I would definitely recommend them to others.',
  },
  {
    author: 'Sumit',
    destination: 'Singapore',
    flagCode: 'SG',
    hometown: 'Sirsa',
    quote:
      'My name is Sumit, and I am from Sirsa. I got my Singapore study visa for a Diploma in Hospitality and Tourism Management with the help of Visa Convention. The team guided me throughout the process and helped me with all the documentation. They made everything easy to understand and provided support whenever I needed it. I am very happy with my visa approval and thankful to the Visa Convention team. I highly recommend Visa Convention to students who want to study abroad.',
    finalSentence: 'I highly recommend Visa Convention to students who want to study abroad.',
  },
  {
    author: 'Akshay Kumar',
    destination: 'Lithuania',
    flagCode: 'LT',
    hometown: 'Jaipur',
    quote:
      'My name is Akshay Kumar, and I am from Jaipur. I recently received my Lithuania study TRC card from India with the help of Visa Convention. Before applying for Lithuania, I had faced one refusal from Ireland, so I was worried about my next visa application. The team at Visa Convention guided me through the whole process, explained the documentation properly, and helped me at every step. Their support and guidance made the process much easier for me. I am very happy that I received my Lithuania TRC card, and I would like to thank the entire Visa Convention team for their help and support. I would definitely recommend Visa Convention to students planning to study abroad.',
    finalSentence: 'I would definitely recommend Visa Convention to students planning to study abroad.',
  },
  {
    author: 'Aarush',
    destination: 'Dubai, UAE',
    flagCode: 'AE',
    hometown: null,
    quote:
      'I am Aarush. Visa Convention helped me get my Dubai tourist visa. The process was easy, and I did not have to worry much about the paperwork. I am happy with their service and really appreciate their help. Thank you, Visa Convention!',
    finalSentence: 'Thank you, Visa Convention!',
  },
  {
    author: 'Archna',
    destination: 'Latvia',
    flagCode: 'LV',
    hometown: null,
    quote:
      'My name is Archna, and I recently received my Latvia study visa for a PhD programme with the help of Visa Convention. The team guided me throughout the application process and helped me with the required documentation. They were supportive, professional, and always ready to answer my questions. I am thankful to the entire Visa Convention team for their guidance and support in making my dream of pursuing a PhD in Latvia possible.',
    finalSentence: 'I am thankful to the entire Visa Convention team for their guidance and support in making my dream of pursuing a PhD in Latvia possible.',
  },
  {
    author: 'Abhijeet Singh',
    destination: 'Portugal',
    flagCode: 'PT',
    hometown: null,
    quote:
      'My name is Abhijeet Singh. I got my Portugal Job Seeker Visa through Visa Convention. I had a good experience with their services. They helped me with the process and made the work easier for me. Thank you to the Visa Convention team for helping me get my visa.',
    finalSentence: 'Thank you to the Visa Convention team for helping me get my visa.',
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

async function auditLayoutAtViewport(page, label) {
  const metrics = await page.evaluate(() => {
    const primaryGroup = document.getElementById('marquee-group-primary');
    const cards = primaryGroup ? Array.from(primaryGroup.querySelectorAll('.review-card')) : [];
    const wrapper = document.getElementById('reviews-marquee-wrapper');

    const cardRects = cards.map((card) => {
      const rect = card.getBoundingClientRect();
      const quoteEl = card.querySelector('p');
      const quoteRect = quoteEl ? quoteEl.getBoundingClientRect() : null;
      const quoteCs = quoteEl ? window.getComputedStyle(quoteEl) : null;
      const footerEl = card.querySelector(':scope > div.border-t');
      const footerRect = footerEl ? footerEl.getBoundingClientRect() : null;
      const authorEl = footerEl ? footerEl.querySelector('span.font-bold') : null;
      const destLabelEl = card.querySelector('.rounded-full .font-bold');
      const flagEl = card.querySelector('.rounded-full img');
      const flagRect = flagEl ? flagEl.getBoundingClientRect() : null;

      // Measure natural height if flex stretching is neutralized momentarily
      const topContentRect = card.firstElementChild ? card.firstElementChild.getBoundingClientRect() : null;
      const cardCs = window.getComputedStyle(card);
      const padV = parseFloat(cardCs.paddingTop) + parseFloat(cardCs.paddingBottom);
      const gap = parseFloat(cardCs.rowGap) || 0;
      const naturalHeight = topContentRect && footerRect
        ? padV + topContentRect.height + gap + footerRect.height
        : rect.height;

      return {
        height: rect.height,
        width: rect.width,
        naturalHeight,
        cardScrollHeight: card.scrollHeight,
        cardClientHeight: card.clientHeight,
        quoteScrollHeight: quoteEl ? quoteEl.scrollHeight : 0,
        quoteClientHeight: quoteEl ? quoteEl.clientHeight : 0,
        quoteText: quoteEl ? quoteEl.textContent.trim() : '',
        lineClamp: quoteCs ? quoteCs.webkitLineClamp : null,
        footerTop: footerRect ? footerRect.top - rect.top : 0,
        footerBottom: footerRect ? rect.bottom - footerRect.bottom : 0,
        authorWeight: authorEl ? parseInt(window.getComputedStyle(authorEl).fontWeight, 10) : 0,
        destWeight: destLabelEl ? parseInt(window.getComputedStyle(destLabelEl).fontWeight, 10) : 0,
        flagWidth: flagRect ? Math.round(flagRect.width) : 0,
        flagHeight: flagRect ? Math.round(flagRect.height) : 0,
        flagSrc: flagEl ? flagEl.getAttribute('src') : '',
        flagAlt: flagEl ? flagEl.getAttribute('alt') : null,
        flagAriaHidden: flagEl ? flagEl.getAttribute('aria-hidden') : null,
        flagLoaded: flagEl ? flagEl.complete && flagEl.naturalWidth > 0 : false,
        quoteFits: quoteRect ? quoteEl.scrollHeight <= quoteEl.clientHeight + 2 : false,
      };
    });

    const heights = cardRects.map((c) => c.height);
    const maxH = Math.max(...heights);
    const minH = Math.min(...heights);
    const maxNaturalH = Math.max(...cardRects.map((c) => c.naturalHeight));
    const footerTops = cardRects.map((c) => c.footerTop);
    const maxFooterTop = Math.max(...footerTops);
    const minFooterTop = Math.min(...footerTops);

    return {
      cardCount: cards.length,
      maxH,
      minH,
      heightDiff: maxH - minH,
      maxNaturalH,
      tightFitDiff: Math.abs(maxH - maxNaturalH),
      footerAlignmentDiff: maxFooterTop - minFooterTop,
      cardRects,
      docOverflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
      wrapperScrollHeight: wrapper ? wrapper.scrollHeight : 0,
      wrapperClientHeight: wrapper ? wrapper.clientHeight : 0,
    };
  });

  assert(!metrics.docOverflow, `[${label}] Zero horizontal page overflow`);
  assert(metrics.cardCount === 6, `[${label}] All 6 review cards present`);
  assert(metrics.heightDiff <= 1.5, `[${label}] All 6 cards share equal height (min: ${metrics.minH.toFixed(1)}px, max: ${metrics.maxH.toFixed(1)}px)`);
  assert(metrics.tightFitDiff <= 6, `[${label}] Shared card height matches tallest card content without excess vertical space (shared: ${metrics.maxH.toFixed(1)}px, tallest natural: ${metrics.maxNaturalH.toFixed(1)}px)`);
  assert(metrics.footerAlignmentDiff <= 1.5, `[${label}] Footers and subtle dividers align horizontally across all 6 cards (variance: ${metrics.footerAlignmentDiff.toFixed(1)}px)`);
  assert(metrics.cardRects.every((c) => c.cardScrollHeight <= c.cardClientHeight + 2), `[${label}] No internal vertical overflow/scrollbars inside any card`);
  assert(metrics.cardRects.every((c) => c.quoteFits && (c.lineClamp === 'none' || c.lineClamp === '0' || !c.lineClamp)), `[${label}] No line-clamp truncation or cut-off text in any card`);
  assert(metrics.cardRects.every((c) => c.authorWeight >= 700 && c.destWeight >= 700), `[${label}] Reviewer name and destination label are bold on all 6 cards`);
  assert(metrics.cardRects.every((c) => c.flagLoaded && c.flagAlt === '' && c.flagAriaHidden === 'true'), `[${label}] All 6 flags load cleanly and are marked decorative (alt="" & aria-hidden="true")`);
  const uniqueFlagSizes = new Set(metrics.cardRects.map((c) => `${c.flagWidth}x${c.flagHeight}`));
  assert(uniqueFlagSizes.size === 1, `[${label}] Consistent flag dimensions across all 6 cards (${[...uniqueFlagSizes].join(', ')})`);

  // Verify every card has its final sentence and no ellipsis
  metrics.cardRects.forEach((c, idx) => {
    const exp = EXPECTED_REVIEWS[idx];
    assert(c.quoteText.includes(exp.finalSentence), `[${label}] Card ${idx + 1} (${exp.author}) shows final sentence: "${exp.finalSentence}"`);
  });

  return metrics;
}

server.listen(PORT, async () => {
  console.log('================================================================');
  console.log('   VISA CONVENTION — FULL REVIEWS, FLAGS & EQUAL HEIGHT SUITE   ');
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
    // 1. DESKTOP (1280px) CONTENT, FLAGS, EQUAL HEIGHT & CONTROLS
    // -----------------------------------------------------------------
    console.log('--- 1. DESKTOP (1280px) FULL CONTENT, FLAGS & EQUAL HEIGHT ---');
    await page.setViewport({ width: 1280, height: 900 });
    await page.goto(`http://localhost:${PORT}/`, { waitUntil: 'networkidle0' });
    await page.evaluate(() => document.fonts.ready);

    const desktopContent = await page.evaluate(() => {
      const section = document.getElementById('reviews-section');
      const h2 = section?.querySelector('h2')?.innerText.trim() || '';
      const allCaseText = section?.querySelector('a[href="/success-stories/"]')?.innerText.trim() || '';
      const primaryGroup = document.getElementById('marquee-group-primary');
      const cloneGroup = document.getElementById('marquee-group-clone');
      const cards = primaryGroup ? Array.from(primaryGroup.querySelectorAll('.review-card')) : [];
      const cloneCards = cloneGroup ? Array.from(cloneGroup.querySelectorAll('.review-card')) : [];

      const extracted = cards.map((card) => {
        const destination = card.querySelector('.rounded-full .font-bold')?.textContent.trim() || '';
        const flagSrc = card.querySelector('.rounded-full img')?.getAttribute('src') || '';
        const quote = card.querySelector('p')?.textContent.trim() || '';
        const author = card.querySelector(':scope > div.border-t span.font-bold')?.textContent?.trim() || '';
        const starCount = card.querySelectorAll('svg.fill-current').length;
        const hasVerifiedBadge = card.innerText.includes('Verified');
        const hasEmptyParens = card.innerText.includes('()');
        const linksInsideCard = card.querySelectorAll('a').length;
        const text = card.innerText;
        return { destination, flagSrc, quote, author, starCount, hasVerifiedBadge, hasEmptyParens, linksInsideCard, text };
      });

      return {
        exists: Boolean(section),
        h2,
        allCaseText,
        cardCount: cards.length,
        cloneCount: cloneCards.length,
        cloneAriaHidden: cloneGroup?.getAttribute('aria-hidden') === 'true',
        hasGridClass: Boolean(section?.querySelector('#homepage-reviews-grid')),
        hasReadMoreBtn: Array.from(section?.querySelectorAll('button') || []).some((b) => /read full review|read more/i.test(b.innerText)),
        extracted,
      };
    });

    assert(desktopContent.exists && desktopContent.h2 === 'Client Journeys & Shared Outcomes', 'Reviews section heading updated cleanly');
    assert(desktopContent.allCaseText === 'All Case Studies (6) →', '"All Case Studies (6) →" link preserved');
    assert(!desktopContent.hasGridClass && !desktopContent.hasReadMoreBtn, 'No grid, accordion, or "Read more" button added');
    assert(desktopContent.cardCount === 6 && desktopContent.cloneCount === 6 && desktopContent.cloneAriaHidden, '6 primary + 6 aria-hidden clone cards maintained');

    EXPECTED_REVIEWS.forEach((exp, idx) => {
      const card = desktopContent.extracted[idx];
      assert(card.author === exp.author, `Slot ${idx + 1}: Author exact match "${exp.author}" (Actual: "${card.author}")`);
      assert(card.destination === exp.destination, `Slot ${idx + 1}: Destination exact match "${exp.destination}"`);
      assert(card.flagSrc === `/assets/flags/${exp.flagCode.toLowerCase()}.svg`, `Slot ${idx + 1}: Uses flag /assets/flags/${exp.flagCode.toLowerCase()}.svg`);
      assert(card.quote === `"${exp.quote}"`, `Slot ${idx + 1}: Complete quote matches Word document (no trailing label, no doubled quotes)`);
      assert(!/\s{2,}/.test(card.quote), `Slot ${idx + 1}: Zero accidental double spaces`);
      if (exp.hometown) {
        assert(card.text.includes(`(${exp.hometown})`), `Slot ${idx + 1}: Displays hometown "(${exp.hometown})"`);
      } else {
        assert(!card.hasEmptyParens, `Slot ${idx + 1}: No empty "()" rendered`);
      }
      assert(card.starCount === 0 && !card.hasVerifiedBadge && card.linksInsideCard === 0, `Slot ${idx + 1}: Zero unsupported stars, Verified badges, or case-study links`);
      assert(!OLD_UNIVERSITIES.some((u) => card.text.includes(u)), `Slot ${idx + 1}: Zero leaked universities`);
    });

    await auditLayoutAtViewport(page, 'Desktop 1280px');

    // Cycle cards via Pause & Arrow buttons on 1280px desktop and capture screenshots
    await page.evaluate(() => document.getElementById('reviews-section')?.scrollIntoView({ block: 'center' }));
    await page.click('#reviews-pause-toggle-btn');
    await new Promise((r) => setTimeout(r, 200));
    const sectionHandle = await page.$('#reviews-section');
    if (sectionHandle) {
      await sectionHandle.screenshot({ path: path.join(ARTIFACTS_ROOT, 'reviews-full-desktop-1280px.png') });
    }

    await page.click('#reviews-pause-toggle-btn'); // resume
    await new Promise((r) => setTimeout(r, 150));
    const scroll0 = await page.evaluate(() => document.getElementById('reviews-marquee-wrapper')?.scrollLeft || 0);
    await page.click('#reviews-nudge-right-btn');
    await new Promise((r) => setTimeout(r, 450));
    await page.click('#reviews-nudge-right-btn');
    await new Promise((r) => setTimeout(r, 450));
    await page.click('#reviews-nudge-right-btn');
    await new Promise((r) => setTimeout(r, 450));
    const scrollRight = await page.evaluate(() => document.getElementById('reviews-marquee-wrapper')?.scrollLeft || 0);
    assert(scrollRight > scroll0, `Desktop right arrow cycles to cards 4–6 (${scrollRight} > ${scroll0})`);
    if (sectionHandle) {
      await sectionHandle.screenshot({ path: path.join(SCRATCH_DIR, 'reviews-full-desktop-1280px-cards4-6.png') });
    }
    await page.click('#reviews-nudge-left-btn');
    await new Promise((r) => setTimeout(r, 450));
    const scrollLeftBack = await page.evaluate(() => document.getElementById('reviews-marquee-wrapper')?.scrollLeft || 0);
    assert(scrollLeftBack < scrollRight, `Desktop left arrow rewinds (${scrollLeftBack} < ${scrollRight})`);

    // -----------------------------------------------------------------
    // 2. TABLET (768px) DYNAMIC RESIZE & EQUAL HEIGHT AUDIT
    // -----------------------------------------------------------------
    console.log('\n--- 2. TABLET (768px) EQUAL HEIGHT & SECTION STABILITY AUDIT ---');
    await page.setViewport({ width: 768, height: 1024 });
    await page.evaluate(() => document.getElementById('reviews-marquee-wrapper')?.scrollTo({ left: 0, behavior: 'instant' }));
    await new Promise((r) => setTimeout(r, 250));

    const tabletMetrics = await auditLayoutAtViewport(page, 'Tablet 768px');
    await page.click('#reviews-pause-toggle-btn'); // pause if running
    await new Promise((r) => setTimeout(r, 150));
    const sectionBelowTopBeforeSlide = await page.evaluate(() => {
      const footer = document.querySelector('footer');
      return footer ? Math.round(footer.getBoundingClientRect().top + window.scrollY) : 0;
    });
    await page.click('#reviews-nudge-right-btn');
    await new Promise((r) => setTimeout(r, 450));
    const sectionBelowTopAfterSlide = await page.evaluate(() => {
      const footer = document.querySelector('footer');
      return footer ? Math.round(footer.getBoundingClientRect().top + window.scrollY) : 0;
    });
    assert(sectionBelowTopBeforeSlide === sectionBelowTopAfterSlide, `[Tablet 768px] Footer below does not jump when sliding (${sectionBelowTopBeforeSlide}px === ${sectionBelowTopAfterSlide}px)`);
    if (sectionHandle) {
      await sectionHandle.screenshot({ path: path.join(ARTIFACTS_ROOT, 'reviews-full-tablet-768px.png') });
    }
    void tabletMetrics;

    // -----------------------------------------------------------------
    // 3. MOBILE (360px) CYCLING, TOUCH SWIPE & EQUAL HEIGHT AUDIT
    // -----------------------------------------------------------------
    console.log('\n--- 3. MOBILE (360px) FULL REVIEWS, SWIPE & EQUAL HEIGHT AUDIT ---');
    await page.setViewport({ width: 360, height: 800 });
    await page.goto(`http://localhost:${PORT}/`, { waitUntil: 'networkidle0' });
    await page.evaluate(() => document.fonts.ready);

    await auditLayoutAtViewport(page, 'Mobile 360px');
    await page.evaluate(() => document.getElementById('reviews-section')?.scrollIntoView({ block: 'center' }));
    await page.click('#reviews-pause-toggle-btn'); // pause
    await new Promise((r) => setTimeout(r, 200));
    const mobSection = await page.$('#reviews-section');
    if (mobSection) {
      await mobSection.screenshot({ path: path.join(ARTIFACTS_ROOT, 'reviews-full-mobile-360px.png') });
    }

    // Exercise mobile swipe gesture (touchstart -> touchmove -> touchend)
    await page.click('#reviews-pause-toggle-btn'); // resume
    await new Promise((r) => setTimeout(r, 150));
    const mobScrollBeforeSwipe = await page.evaluate(() => document.getElementById('reviews-marquee-wrapper')?.scrollLeft || 0);
    await page.evaluate(() => {
      const w = document.getElementById('reviews-marquee-wrapper');
      if (!w) return;
      const makeTouch = (x, y) => new Touch({ identifier: 1, target: w, clientX: x, clientY: y, pageX: x, pageY: y });
      w.dispatchEvent(new TouchEvent('touchstart', { bubbles: true, cancelable: true, touches: [makeTouch(280, 300)], changedTouches: [makeTouch(280, 300)] }));
      w.dispatchEvent(new TouchEvent('touchmove', { bubbles: true, cancelable: true, touches: [makeTouch(120, 302)], changedTouches: [makeTouch(120, 302)] }));
      w.dispatchEvent(new TouchEvent('touchend', { bubbles: true, cancelable: true, touches: [], changedTouches: [makeTouch(120, 302)] }));
    });
    await new Promise((r) => setTimeout(r, 500));
    const mobScrollAfterSwipe = await page.evaluate(() => document.getElementById('reviews-marquee-wrapper')?.scrollLeft || 0);
    assert(mobScrollAfterSwipe > mobScrollBeforeSwipe, `[Mobile 360px] Horizontal touch swipe advances cards (${mobScrollAfterSwipe} > ${mobScrollBeforeSwipe})`);

    // Also test mobile arrows to cycle through card 6
    await page.click('#reviews-nudge-right-btn');
    await new Promise((r) => setTimeout(r, 450));
    await page.click('#reviews-nudge-right-btn');
    await new Promise((r) => setTimeout(r, 450));
    if (mobSection) {
      await mobSection.screenshot({ path: path.join(SCRATCH_DIR, 'reviews-full-mobile-360px-later-cards.png') });
    }

    // -----------------------------------------------------------------
    // 4. 200% BROWSER ZOOM SIMULATION (640px effective layout width @ dpr 2)
    // -----------------------------------------------------------------
    console.log('\n--- 4. 200% BROWSER ZOOM WRAPPED TEXT & HEIGHT RECALC AUDIT ---');
    // At 200% browser zoom on 1280x900 desktop, CSS viewport shrinks to 640x450 at DPR 2
    await page.setViewport({ width: 640, height: 450, deviceScaleFactor: 2 });
    await page.evaluate(() => document.getElementById('reviews-marquee-wrapper')?.scrollTo({ left: 0, behavior: 'instant' }));
    await new Promise((r) => setTimeout(r, 300));
    await auditLayoutAtViewport(page, '200% Zoom (640px CSS)');
    const zoomSection = await page.$('#reviews-section');
    if (zoomSection) {
      await zoomSection.screenshot({ path: path.join(ARTIFACTS_ROOT, 'reviews-full-zoom-200pct.png') });
    }

    // -----------------------------------------------------------------
    // 5. "ALL CASE STUDIES (6)" LINK -> /success-stories/ VERIFICATION
    // -----------------------------------------------------------------
    console.log('\n--- 5. "ALL CASE STUDIES (6)" DESTINATION AUDIT ---');
    await page.setViewport({ width: 1280, height: 900, deviceScaleFactor: 1 });
    await page.goto(`http://localhost:${PORT}/`, { waitUntil: 'networkidle0' });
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
    assert(storiesAudit.pathname === '/success-stories/', `"All Case Studies (6)" opens /success-stories/ (Actual: ${storiesAudit.pathname})`);
    assert(storiesAudit.h1 === 'Verified Outcomes' && storiesAudit.cardCount === 6, 'Verified Outcomes retains all 6 original case studies');
    assert(
      storiesAudit.bodyText.includes('M. S.') &&
      storiesAudit.bodyText.includes('University of British Columbia') &&
      !storiesAudit.bodyText.includes('Abhijeet Singh'),
      'Verified Outcomes retains its own untouched records'
    );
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
