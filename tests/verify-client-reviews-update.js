/**
 * tests/verify-client-reviews-update.js
 *
 * End-to-End Functional, Content, Accessibility, and Multi-Viewport Verification
 * for:
 *   1. Homepage "Client experiences" 6 expandable cards + link to Verified Outcomes
 *   2. Verified Outcomes (/success-stories/) "Client reviews" 10-review filterable
 *      single-column accordion + preservation of Documented Case Studies & CTAs
 */

import puppeteer from 'puppeteer-core';
import http from 'http';
import fs from 'fs';
import path from 'path';

const DIST = path.resolve('dist');
const EDGE_PATH = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const ARTIFACTS_DIR =
  'C:\\Users\\ACER\\.gemini\\antigravity\\brain\\7ca130ef-5e70-4578-88a2-0879acc42caa';
const PORT = 4395;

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

const EXPECTED_HOMEPAGE = [
  {
    author: 'Paramjeet Kaur',
    destination: 'Germany',
    service: 'Tourist visa',
    hometown: 'Hanumangarh, Rajasthan',
    excerpt:
      'Their team helped me with all the documentation and also prepared me for my embassy interview.',
    fullText:
      'My name is Paramjeet Kaur, and I am from Hanumangarh, Rajasthan. I got my Germany tourist visa with the help of Visa Convention. Their team helped me with all the documentation and also prepared me for my embassy interview. They explained everything properly and guided me throughout the process. I am very happy with their support and thankful to the entire Visa Convention team for helping me get my visa. I would definitely recommend them to others.',
  },
  {
    author: 'Sumit',
    destination: 'Singapore',
    service: 'Study visa',
    hometown: 'Sirsa',
    excerpt:
      'I got my Singapore study visa for a Diploma in Hospitality and Tourism Management with the help of Visa Convention.',
    fullText:
      'My name is Sumit, and I am from Sirsa. I got my Singapore study visa for a Diploma in Hospitality and Tourism Management with the help of Visa Convention. The team guided me throughout the process and helped me with all the documentation. They made everything easy to understand and provided support whenever I needed it. I am very happy with my visa approval and thankful to the Visa Convention team. I highly recommend Visa Convention to students who want to study abroad.',
  },
  {
    author: 'Akshay Kumar',
    destination: 'Lithuania',
    service: 'Study residence permit (TRC)',
    hometown: 'Jaipur',
    excerpt:
      'The team at Visa Convention guided me through the whole process, explained the documentation properly, and helped me at every step.',
    fullText:
      'My name is Akshay Kumar, and I am from Jaipur. I recently received my Lithuania study TRC card from India with the help of Visa Convention. Before applying for Lithuania, I had faced one refusal from Ireland, so I was worried about my next visa application. The team at Visa Convention guided me through the whole process, explained the documentation properly, and helped me at every step. Their support and guidance made the process much easier for me. I am very happy that I received my Lithuania TRC card, and I would like to thank the entire Visa Convention team for their help and support. I would definitely recommend Visa Convention to students planning to study abroad.',
  },
  {
    author: 'Aarush',
    destination: 'Dubai, UAE',
    service: 'Tourist visa',
    hometown: null,
    excerpt:
      'The process was easy, and I did not have to worry much about the paperwork.',
    fullText:
      'I am Aarush. Visa Convention helped me get my Dubai tourist visa. The process was easy, and I did not have to worry much about the paperwork. I am happy with their service and really appreciate their help. Thank you, Visa Convention!',
  },
  {
    author: 'Archna',
    destination: 'Latvia',
    service: 'PhD study visa',
    hometown: null,
    excerpt:
      'My name is Archna, and I recently received my Latvia study visa for a PhD programme with the help of Visa Convention.',
    fullText:
      'My name is Archna, and I recently received my Latvia study visa for a PhD programme with the help of Visa Convention. The team guided me throughout the application process and helped me with the required documentation. They were supportive, professional, and always ready to answer my questions. I am thankful to the entire Visa Convention team for their guidance and support in making my dream of pursuing a PhD in Latvia possible.',
  },
  {
    author: 'Abhijeet Singh',
    destination: 'Portugal',
    service: 'Job seeker visa',
    hometown: null,
    excerpt: 'I got my Portugal Job Seeker Visa through Visa Convention.',
    fullText:
      'My name is Abhijeet Singh. I got my Portugal Job Seeker Visa through Visa Convention. I had a good experience with their services. They helped me with the process and made the work easier for me. Thank you to the Visa Convention team for helping me get my visa.',
  },
];

const EXPECTED_OUTCOMES = [
  {
    author: 'Manmeet Kaur',
    destination: 'Canada',
    service: 'Study visa',
    category: 'study',
    hometown: 'Bathinda',
    fullText:
      'My name is Manmeet Kaur, and I am from Bathinda. I got my Canada study visa with the help of Visa Convention. The team guided me throughout the process and helped me with my documents and application. They were very supportive and answered all my questions whenever I needed help. I am very happy with my visa approval and thankful to Visa Convention for making my dream of studying in Canada come true.',
  },
  {
    author: 'Inderjeet Singh',
    destination: 'South Korea',
    service: 'Tourist visa',
    category: 'tourist',
    hometown: null,
    fullText:
      'I am Inderjeet Singh. I got my South Korea tourist visa with the help of Visa Convention. The whole experience was smooth and I am happy with their service. Thank you, Visa Convention, for helping me with my visa.',
  },
  {
    author: 'Alok',
    destination: 'United Kingdom',
    service: 'Study visa',
    category: 'study',
    hometown: null,
    fullText:
      'Hello, my name is Alok. I got my UK study visa with the support of Visa Convention. My experience with their team was really good. They explained the complete process step by step and helped me whenever I had any doubts. I especially liked their friendly behaviour and timely guidance. I am very happy with the service and thankful to Visa Convention for helping me achieve my dream of studying in the UK.',
  },
  {
    author: 'Johnson',
    destination: 'Norway',
    service: 'Tourist visa',
    category: 'tourist',
    hometown: 'Hyderabad',
    fullText:
      'Hello, I am Johnson from Hyderabad. I recently got my Norway tourist visa. Visa Convention helped me with the application, and everything went well. I am glad I chose their services. Thank you to the team for making my visa process easier!',
  },
  {
    author: 'Harpal Singh',
    destination: 'Latvia',
    service: 'Study visa',
    category: 'study',
    hometown: null,
    fullText:
      'My name is Harpal Singh, and I received my Latvia study visa with the help of Visa Convention. My experience with the team was very good. They guided me throughout the process, helped me with the documentation, and were always responsive to my queries. They kept me updated at every step, so I never felt confused about the process. I am thankful to the entire Visa Convention team for their support and guidance. I would definitely recommend their services to other students.',
  },
  {
    author: 'Jaspreet',
    destination: 'Italy',
    service: 'Study visa',
    category: 'study',
    hometown: 'Pilibanga, Hanumangarh, Rajasthan',
    fullText:
      'I am Jaspreet from Pilibanga, Hanumangarh, Rajasthan. I got my Italy study visa. Visa Convention helped me with the complete process and made things easier for me. I am very happy with the result and would like to thank the team for their efforts and support. Best wishes to Visa Convention!',
  },
  {
    author: 'Neeraj',
    destination: 'Australia',
    service: 'Tourist visa',
    category: 'tourist',
    hometown: 'Bathinda',
    fullText:
      'I am Neeraj from Bathinda. I received my Australia tourist visa. I had a nice experience with Visa Convention. Their team made the application process easy for me. Thank you for your help and making my travel plans possible!',
  },
  {
    author: 'Deepshikha',
    destination: 'Germany',
    service: 'Study visa',
    category: 'study',
    hometown: 'Rajasthan',
    fullText:
      'Getting my Germany study visa was a very happy moment for me. I am Deepshikha from RAJASTHAN and I would like to thank Visa Convention for helping me with this journey. Their team made the process easier and helped me whenever I needed assistance. I am really happy with their service and glad to have chosen Visa Convention.',
  },
  {
    author: 'Raj',
    destination: 'Canada',
    service: 'Tourist visa',
    category: 'tourist',
    hometown: null,
    fullText:
      'I am Raj, and I got my Canada tourist visa. I wanted to thank Visa Convention for their help. They took care of my application and guided me whenever I needed assistance. It was a good experience working with them. I am happy with the result and would surely share my experience with others.',
  },
  {
    author: 'Dharampreet',
    destination: 'Singapore',
    service: 'Study visa',
    category: 'study',
    hometown: 'Hanumangarh',
    fullText:
      'I am Dharampreet from Hanumangarh. I got my Singapore study visa with the assistance of Visa Convention. I am really pleased with how everything was handled. The team helped me with the necessary work and made the process simple. Thank you, Visa Convention, for your support!',
  },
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

let totalTests = 0;
let passedTests = 0;
let failedTests = 0;

function assert(condition, name, details = '') {
  totalTests++;
  if (condition) {
    console.log(`  ✅ PASS: ${name}`);
    passedTests++;
  } else {
    console.error(`  ❌ FAIL: ${name}${details ? ` (${details})` : ''}`);
    failedTests++;
  }
}

function stripOuterQuotes(str) {
  return str.trim().replace(/^["“]|["”]$/g, '').trim();
}

server.listen(PORT, async () => {
  console.log('==================================================================');
  console.log('  VISA CONVENTION — CLIENT REVIEWS & VERIFIED OUTCOMES QA SUITE   ');
  console.log('==================================================================\n');

  let browser;
  const pageErrors = [];
  const consoleErrors = [];
  const brokenResponses = [];

  try {
    const launchOptions = fs.existsSync(EDGE_PATH)
      ? { executablePath: EDGE_PATH, headless: 'new', args: ['--no-sandbox', '--disable-setuid-sandbox'] }
      : { channel: 'chrome', headless: 'new', args: ['--no-sandbox', '--disable-setuid-sandbox'] };

    browser = await puppeteer.launch(launchOptions);
    const page = await browser.newPage();

    page.on('pageerror', (err) => {
      pageErrors.push(err.message);
    });
    page.on('response', (res) => {
      const url = res.url();
      if (res.status() >= 400 && !url.includes('/_vercel/insights/')) {
        brokenResponses.push(`${res.status()} ${url}`);
      }
    });
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        const text = msg.text();
        // Local static HTTP server does not host Vercel's runtime analytics endpoint
        if (!text.includes('404 (Not Found)')) {
          consoleErrors.push(text);
        }
      }
    });

    // =================================================================
    // 1. HOMEPAGE: SIX FEATURED EXPANDABLE CARDS
    // =================================================================
    console.log('--- 1. HOMEPAGE: CONTENT, PLACEMENT & OMISSIONS AUDIT ---');
    await page.setViewport({ width: 1280, height: 800 });
    await page.goto(`http://localhost:${PORT}/`, { waitUntil: 'networkidle0' });

    const homeData = await page.evaluate(() => {
      const section = document.getElementById('reviews-section');
      const heading = section?.querySelector('h2')?.textContent?.trim();
      const grid = document.getElementById('homepage-reviews-grid');
      const cards = Array.from(document.querySelectorAll('.homepage-review-card'));
      const moreLink = section?.querySelector('a[href="/success-stories/#client-reviews"]');

      const cardDetails = cards.map((card) => {
        const author = card.querySelector('h3')?.textContent?.trim();
        const metaText = card.querySelector('h3 + div')?.textContent?.replace(/\s+/g, ' ').trim();
        const hometown = card.querySelector('.hp-review-hometown')?.textContent?.trim() || null;
        const excerptEl = card.querySelector('.review-quote-excerpt');
        const fullEl = card.querySelector('.review-quote-full');
        const toggleBtn = card.querySelector('.homepage-review-toggle');
        return {
          author,
          metaText,
          hometown,
          excerpt: excerptEl?.textContent?.trim(),
          fullText: fullEl?.textContent?.trim(),
          excerptVisible: excerptEl ? !excerptEl.hidden && window.getComputedStyle(excerptEl).display !== 'none' : false,
          fullHidden: fullEl ? fullEl.hidden && window.getComputedStyle(fullEl).display === 'none' : false,
          btnLabel: toggleBtn?.querySelector('.toggle-label')?.textContent?.trim(),
          ariaLabel: toggleBtn?.getAttribute('aria-label'),
          ariaExpanded: toggleBtn?.getAttribute('aria-expanded'),
          ariaControls: toggleBtn?.getAttribute('aria-controls'),
          hasControlsTarget: Boolean(toggleBtn?.getAttribute('aria-controls') && document.getElementById(toggleBtn.getAttribute('aria-controls'))),
        };
      });

      const sectionText = section?.textContent || '';
      const hasStars = (section?.querySelectorAll('.text-amber-500, [aria-label*="stars"]').length || 0) > 0;
      const hasVerifiedBadge = sectionText.includes('✓ Verified') || sectionText.includes('Verified Student');
      const hasImages = (section?.querySelectorAll('img').length || 0) > 0;
      const hasMarqueeOrPause = Boolean(
        document.getElementById('reviews-marquee-wrapper') ||
          document.getElementById('reviews-pause-toggle-btn') ||
          section?.querySelector('.marquee-group')
      );
      const hasDate = /\b202[0-9]\b/.test(sectionText);

      const gridCols1280 = grid ? window.getComputedStyle(grid).gridTemplateColumns.split(' ').length : 0;

      return {
        heading,
        cardCount: cards.length,
        cardDetails,
        moreLinkText: moreLink?.textContent?.trim(),
        moreLinkHref: moreLink?.getAttribute('href'),
        totalLinksAfterGrid: section?.querySelectorAll('a').length || 0,
        hasStars,
        hasVerifiedBadge,
        hasImages,
        hasMarqueeOrPause,
        hasDate,
        gridCols1280,
      };
    });

    assert(homeData.heading === 'Client experiences', `Homepage heading is "Client experiences" (Found: "${homeData.heading}")`);
    assert(homeData.cardCount === 6, `Homepage shows exactly 6 featured reviews (Found: ${homeData.cardCount})`);
    assert(homeData.gridCols1280 === 3, `Homepage grid uses 3 columns at 1280px (Found: ${homeData.gridCols1280})`);
    assert(!homeData.hasStars, 'Homepage omits star ratings');
    assert(!homeData.hasVerifiedBadge, 'Homepage omits individual verification badges');
    assert(!homeData.hasImages, 'Homepage omits stock portraits/images inside reviews section');
    assert(!homeData.hasMarqueeOrPause, 'Homepage omits autoplay/carousel controls');
    assert(!homeData.hasDate, 'Homepage omits fabricated dates');
    assert(
      homeData.moreLinkText === 'Read more client experiences' &&
        homeData.moreLinkHref === '/success-stories/#client-reviews' &&
        homeData.totalLinksAfterGrid === 1,
      'Homepage adds single link "Read more client experiences" to /success-stories/#client-reviews'
    );

    EXPECTED_HOMEPAGE.forEach((exp, idx) => {
      const actual = homeData.cardDetails[idx];
      assert(actual?.author === exp.author, `HP Card ${idx + 1} author matches "${exp.author}"`);
      assert(
        actual?.metaText?.includes(exp.destination) && actual?.metaText?.includes(exp.service),
        `HP Card ${idx + 1} displays destination "${exp.destination}" & service "${exp.service}"`
      );
      if (exp.hometown) {
        assert(actual?.hometown === exp.hometown, `HP Card ${idx + 1} shows supplied hometown "${exp.hometown}"`);
      } else {
        assert(actual?.hometown === null, `HP Card ${idx + 1} omits hometown when not supplied`);
      }
      assert(
        stripOuterQuotes(actual?.excerpt || '') === exp.excerpt,
        `HP Card ${idx + 1} excerpt matches supplied text verbatim`
      );
      assert(
        stripOuterQuotes(actual?.fullText || '') === exp.fullText,
        `HP Card ${idx + 1} full text matches Word doc after cleanup`
      );
      assert(actual?.excerptVisible && actual?.fullHidden, `HP Card ${idx + 1} starts with excerpt visible and full text hidden`);
      assert(
        actual?.btnLabel === 'Read full review' &&
          actual?.ariaExpanded === 'false' &&
          actual?.hasControlsTarget &&
          actual?.ariaLabel?.includes('Read full review') &&
          actual?.ariaLabel?.includes(exp.author),
        `HP Card ${idx + 1} toggle exposes reviewer-specific accessible name & collapsed state`
      );
    });

    // =================================================================
    // 2. HOMEPAGE RESPONSIVE GRID & INTERACTIVE DISCLOSURE
    // =================================================================
    console.log('\n--- 2. HOMEPAGE DISCLOSURE INTERACTIONS & GRID BREAKPOINTS ---');

    // Expand Card 1 via click after bringing Card 1 into view, and verify scrollY + focus preservation
    await page.evaluate(() => {
      document
        .querySelector('.homepage-review-card:nth-child(1) .homepage-review-toggle')
        ?.scrollIntoView({ block: 'center', behavior: 'instant' });
    });
    const scrollBefore = await page.evaluate(() => window.scrollY);
    await page.click('.homepage-review-card:nth-child(1) .homepage-review-toggle');
    await new Promise((r) => setTimeout(r, 80));

    const hpAfterExpand = await page.evaluate(() => {
      const card = document.querySelector('.homepage-review-card:nth-child(1)');
      const btn = card?.querySelector('.homepage-review-toggle');
      const excerptEl = card?.querySelector('.review-quote-excerpt');
      const fullEl = card?.querySelector('.review-quote-full');
      return {
        ariaExpanded: btn?.getAttribute('aria-expanded'),
        ariaLabel: btn?.getAttribute('aria-label'),
        label: btn?.querySelector('.toggle-label')?.textContent?.trim(),
        excerptHidden: excerptEl?.hidden,
        fullVisible: fullEl ? !fullEl.hidden && window.getComputedStyle(fullEl).display !== 'none' : false,
        fullRenderedText: fullEl?.textContent?.trim(),
        focusStayedOnBtn: document.activeElement === btn,
        scrollY: window.scrollY,
      };
    });

    assert(hpAfterExpand.ariaExpanded === 'true', 'Homepage expand sets aria-expanded="true"');
    assert(hpAfterExpand.label === 'Show less', 'Homepage toggle label changes to "Show less"');
    assert(
      hpAfterExpand.ariaLabel?.includes('Show less') && hpAfterExpand.ariaLabel?.includes('Paramjeet Kaur'),
      'Expanded accessible name includes "Show less" and reviewer name'
    );
    assert(hpAfterExpand.excerptHidden && hpAfterExpand.fullVisible, 'Full review replaces excerpt inside same card');
    assert(
      stripOuterQuotes(hpAfterExpand.fullRenderedText || '') === EXPECTED_HOMEPAGE[0].fullText,
      'Expanded homepage card shows complete cleaned Word doc text'
    );
    assert(hpAfterExpand.focusStayedOnBtn, 'Keyboard/button focus stays on disclosure toggle');
    assert(Math.abs(hpAfterExpand.scrollY - scrollBefore) < 5, 'Visitor scroll position preserved on expand');

    // Click Show less to collapse
    await page.click('.homepage-review-card:nth-child(1) .homepage-review-toggle');
    await new Promise((r) => setTimeout(r, 80));

    const hpAfterCollapse = await page.evaluate(() => {
      const card = document.querySelector('.homepage-review-card:nth-child(1)');
      const btn = card?.querySelector('.homepage-review-toggle');
      const excerptEl = card?.querySelector('.review-quote-excerpt');
      const fullEl = card?.querySelector('.review-quote-full');
      return {
        ariaExpanded: btn?.getAttribute('aria-expanded'),
        label: btn?.querySelector('.toggle-label')?.textContent?.trim(),
        excerptVisible: !excerptEl?.hidden && window.getComputedStyle(excerptEl).display !== 'none',
        fullHidden: fullEl?.hidden,
        focusStayedOnBtn: document.activeElement === btn,
      };
    });

    assert(
      hpAfterCollapse.ariaExpanded === 'false' &&
        hpAfterCollapse.label === 'Read full review' &&
        hpAfterCollapse.excerptVisible &&
        hpAfterCollapse.fullHidden &&
        hpAfterCollapse.focusStayedOnBtn,
      'Clicking "Show less" restores exact excerpt and keeps focus on toggle'
    );

    // Keyboard Enter/Space toggle on Archna (Card 5)
    await page.focus('.homepage-review-card:nth-child(5) .homepage-review-toggle');
    await page.keyboard.press('Enter');
    await new Promise((r) => setTimeout(r, 60));
    const archnaEnterState = await page.evaluate(() => {
      const btn = document.querySelector('.homepage-review-card:nth-child(5) .homepage-review-toggle');
      return {
        expanded: btn?.getAttribute('aria-expanded'),
        focused: document.activeElement === btn,
        fullVisible: !document.querySelector('.homepage-review-card:nth-child(5) .review-quote-full')?.hidden,
      };
    });
    assert(archnaEnterState.expanded === 'true' && archnaEnterState.fullVisible && archnaEnterState.focused, 'Homepage toggle opens with Enter key and keeps focus');

    await page.keyboard.press('Space');
    await new Promise((r) => setTimeout(r, 60));
    const archnaSpaceState = await page.evaluate(() => {
      const btn = document.querySelector('.homepage-review-card:nth-child(5) .homepage-review-toggle');
      return {
        expanded: btn?.getAttribute('aria-expanded'),
        focused: document.activeElement === btn,
        excerptVisible: !document.querySelector('.homepage-review-card:nth-child(5) .review-quote-excerpt')?.hidden,
      };
    });
    assert(archnaSpaceState.expanded === 'false' && archnaSpaceState.excerptVisible && archnaSpaceState.focused, 'Homepage toggle closes with Space key and keeps focus');

    // Check 768px (2 cols) and 360px (1 col) + overflow on Homepage
    for (const vp of [
      { width: 360, height: 640, expectedCols: 1 },
      { width: 768, height: 1024, expectedCols: 2 },
      { width: 1280, height: 800, expectedCols: 3 },
    ]) {
      await page.setViewport({ width: vp.width, height: vp.height });
      await new Promise((r) => setTimeout(r, 80));
      const vpHome = await page.evaluate(() => {
        const grid = document.getElementById('homepage-reviews-grid');
        const cols = grid ? window.getComputedStyle(grid).gridTemplateColumns.split(' ').length : 0;
        const overflow = document.documentElement.scrollWidth > window.innerWidth;
        return { cols, overflow };
      });
      assert(vpHome.cols === vp.expectedCols, `Homepage ${vp.width}px renders ${vp.expectedCols} column(s) (Actual: ${vpHome.cols})`);
      assert(!vpHome.overflow, `Homepage ${vp.width}px has zero horizontal overflow`);
    }

    // Clear active focus before visual capture
    await page.evaluate(() => {
      if (document.activeElement && 'blur' in document.activeElement) {
        document.activeElement.blur();
      }
    });

    // Screenshot homepage 1280px & 360px
    await page.setViewport({ width: 1280, height: 800 });
    const homeSecEl1280 = await page.$('#reviews-section');
    if (homeSecEl1280) {
      await homeSecEl1280.screenshot({ path: path.join(ARTIFACTS_DIR, 'reviews-home-1280px.png') });
    }
    await page.setViewport({ width: 360, height: 640 });
    const homeSecEl360 = await page.$('#reviews-section');
    if (homeSecEl360) {
      await homeSecEl360.screenshot({ path: path.join(ARTIFACTS_DIR, 'reviews-home-360px.png') });
    }

    // Check bottom link clear of WhatsApp floating button on 360px & 1280px
    const moreLinkOverlap = await page.evaluate(() => {
      const link = document.querySelector('a[href="/success-stories/#client-reviews"]');
      const wa = document.getElementById('floating-whatsapp-btn');
      if (!link || !wa) return false;
      const r1 = link.getBoundingClientRect();
      const r2 = wa.getBoundingClientRect();
      return !(r1.right < r2.left || r1.left > r2.right || r1.bottom < r2.top || r1.top > r2.bottom);
    });
    assert(!moreLinkOverlap, 'Homepage "Read more client experiences" link does not overlap floating WhatsApp control');

    // Exercise "Read more client experiences" link -> lands at /success-stories/#client-reviews
    await page.setViewport({ width: 1280, height: 800 });
    await Promise.all([
      page.waitForNavigation({ waitUntil: 'networkidle0' }),
      page.click('a[href="/success-stories/#client-reviews"]'),
    ]);
    await new Promise((r) => setTimeout(r, 450));

    const navResult = await page.evaluate(() => {
      const target = document.getElementById('client-reviews');
      const rect = target?.getBoundingClientRect();
      return {
        url: window.location.pathname + window.location.hash,
        hasTarget: Boolean(target),
        inView: rect ? rect.top < window.innerHeight && rect.bottom > 0 : false,
        clearsStickyHeader: rect ? rect.top >= 60 : false,
      };
    });

    assert(
      navResult.url === '/success-stories/#client-reviews' && navResult.hasTarget && navResult.inView,
      `Homepage link lands directly on Verified Outcomes #client-reviews section (URL: ${navResult.url})`
    );
    assert(navResult.clearsStickyHeader, 'Sticky header does not cover "Client reviews" heading on hash anchor jump');

    // =================================================================
    // 3. VERIFIED OUTCOMES: PRESERVED CASE STUDIES + CLIENT REVIEWS ACCORDION
    // =================================================================
    console.log('\n--- 3. VERIFIED OUTCOMES: CONTENT, FILTERS & ACCORDION AUDIT ---');

    const outcomesInitial = await page.evaluate(() => {
      const preservedCaseStudies = document.querySelectorAll('#stories-section .story-card').length;
      const preservedStudyFilter = Boolean(document.getElementById('story-filter-container'));
      const preservedEnquiryLinks = document.querySelectorAll('a[href*="/contact/"]').length;

      const section = document.getElementById('client-reviews');
      const heading = document.getElementById('client-reviews-heading')?.textContent?.trim();
      const filters = Array.from(document.querySelectorAll('#client-reviews-filters .review-filter-btn')).map((b) => ({
        text: b.textContent?.trim(),
        filter: b.getAttribute('data-filter'),
        ariaPressed: b.getAttribute('aria-pressed'),
      }));
      const liveCountText = document.getElementById('client-reviews-result-count')?.textContent?.trim();

      const items = Array.from(document.querySelectorAll('#client-reviews-accordion .client-review-item'));
      const rowDetails = items.map((item) => {
        const trigger = item.querySelector('.review-accordion-trigger');
        const panel = item.querySelector('.review-accordion-panel');
        const preview = item.querySelector('.review-preview');
        const author = item.querySelector('.review-author')?.textContent?.trim();
        const metaText = item.querySelector('.review-meta')?.textContent?.replace(/\s+/g, ' ').trim();
        const hometown = item.querySelector('.review-hometown')?.textContent?.trim() || null;

        const previewCS = preview ? window.getComputedStyle(preview) : null;
        const previewLineHeight = previewCS ? parseFloat(previewCS.lineHeight) || 20 : 20;
        const previewHeight = preview ? preview.getBoundingClientRect().height : 0;

        return {
          author,
          metaText,
          hometown,
          category: item.getAttribute('data-service-category'),
          visible: !item.hidden && window.getComputedStyle(item).display !== 'none',
          ariaExpanded: trigger?.getAttribute('aria-expanded'),
          ariaControls: trigger?.getAttribute('aria-controls'),
          panelId: panel?.id,
          panelHiddenAttr: panel?.hasAttribute('hidden'),
          panelDisplayNone: panel ? window.getComputedStyle(panel).display === 'none' : false,
          previewVisible: preview ? !preview.hidden && window.getComputedStyle(preview).display !== 'none' : false,
          previewSingleLine: previewHeight > 0 && previewHeight <= previewLineHeight * 1.45,
          previewEllipsisCss: previewCS?.textOverflow === 'ellipsis' && previewCS?.whiteSpace === 'nowrap',
          panelText: panel?.querySelector('blockquote')?.textContent?.trim(),
          triggerTop: trigger?.getBoundingClientRect().top || 0,
          triggerLeft: trigger?.getBoundingClientRect().left || 0,
        };
      });

      const secText = section?.textContent || '';
      return {
        preservedCaseStudies,
        preservedStudyFilter,
        preservedEnquiryLinks,
        heading,
        filters,
        liveCountText,
        rowDetails,
        hasStars: (section?.querySelectorAll('.text-amber-500').length || 0) > 0,
        hasBadges: secText.includes('✓ Verified') || secText.includes('Verified Student'),
        hasImgs: (section?.querySelectorAll('img').length || 0) > 0,
        hasDates: /\b202[0-9]\b/.test(secText),
      };
    });

    assert(
      outcomesInitial.preservedCaseStudies === 6 && outcomesInitial.preservedStudyFilter,
      'Existing Documented Case Studies section (6 case studies + filter bar) preserved untouched'
    );
    assert(outcomesInitial.preservedEnquiryLinks >= 2, 'Existing consultation/enquiry links preserved');
    assert(outcomesInitial.heading === 'Client reviews', `Section heading is "Client reviews" (Found: "${outcomesInitial.heading}")`);
    assert(!outcomesInitial.hasStars && !outcomesInitial.hasBadges && !outcomesInitial.hasImgs && !outcomesInitial.hasDates, 'Client reviews omits star ratings, badges, photos, and dates');

    assert(outcomesInitial.filters.length === 3, 'Exactly 3 filter buttons rendered');
    assert(outcomesInitial.filters[0]?.text === 'All (10)' && outcomesInitial.filters[0]?.ariaPressed === 'true', 'Filter 1 defaults to "All (10)" selected');
    assert(outcomesInitial.filters[1]?.text === 'Study visas (6)' && outcomesInitial.filters[1]?.ariaPressed === 'false', 'Filter 2 is "Study visas (6)" unselected');
    assert(outcomesInitial.filters[2]?.text === 'Tourist visas (4)' && outcomesInitial.filters[2]?.ariaPressed === 'false', 'Filter 3 is "Tourist visas (4)" unselected');
    assert(outcomesInitial.rowDetails.length === 10 && outcomesInitial.rowDetails.every((r) => r.visible), 'Default view shows all 10 review rows');
    assert(outcomesInitial.rowDetails.every((r) => r.ariaExpanded === 'false' && r.panelHiddenAttr && r.panelDisplayNone), 'All 10 accordion rows collapsed by default & panels hidden from AT');
    assert(outcomesInitial.rowDetails.every((r) => r.ariaControls === r.panelId), 'Every accordion trigger links to its uniquely identified panel via aria-controls');
    assert(outcomesInitial.rowDetails.every((r) => r.previewVisible && r.previewSingleLine && r.previewEllipsisCss), 'All 10 rows display a single-line CSS-truncated preview with ellipsis-when-overflowing');

    // Verify single-column vertical stacking
    const isSingleColumn1280 = outcomesInitial.rowDetails.every(
      (r, idx) => idx === 0 || (Math.abs(r.triggerLeft - outcomesInitial.rowDetails[0].triggerLeft) < 2 && r.triggerTop > outcomesInitial.rowDetails[idx - 1].triggerTop)
    );
    assert(isSingleColumn1280, 'Verified Outcomes accordion renders in a single column at 1280px');

    EXPECTED_OUTCOMES.forEach((exp, idx) => {
      const actual = outcomesInitial.rowDetails[idx];
      assert(actual?.author === exp.author, `VO Row ${idx + 1} author matches "${exp.author}"`);
      assert(
        actual?.metaText?.includes(exp.destination) && actual?.metaText?.includes(exp.service),
        `VO Row ${idx + 1} shows "${exp.destination}" & "${exp.service}"`
      );
      assert(actual?.hometown === exp.hometown, `VO Row ${idx + 1} hometown strictly matches (${exp.hometown || 'omitted'})`);
      assert(actual?.panelText === exp.fullText, `VO Row ${idx + 1} panel text matches Word doc verbatim after cleanup`);
    });

    // =================================================================
    // 4. ACCORDION INTERACTIONS (NAME CLICK, SINGLE-OPEN, CLOSE, KEYBOARD, FILTERS)
    // =================================================================
    console.log('\n--- 4. ACCORDION INTERACTION & FILTER STATE MACHINE ---');

    // Open row 1 (Manmeet Kaur) by clicking the name span directly
    await page.click('.client-review-item:nth-child(1) .review-author');
    await new Promise((r) => setTimeout(r, 80));

    const openRow1 = await page.evaluate(() => {
      const item = document.querySelector('.client-review-item:nth-child(1)');
      const trigger = item?.querySelector('.review-accordion-trigger');
      const preview = item?.querySelector('.review-preview');
      const chevron = item?.querySelector('.review-accordion-chevron');
      const panel = item?.querySelector('.review-accordion-panel');
      const panelText = panel?.querySelector('blockquote')?.textContent?.trim() || '';
      const openingWords = panelText.slice(0, 35);
      const visibleText = item?.innerText || '';
      const occurrences = visibleText.split(openingWords).length - 1;
      return {
        ariaExpanded: trigger?.getAttribute('aria-expanded'),
        previewHidden: preview?.hidden && window.getComputedStyle(preview).display === 'none',
        chevronRotated: chevron?.classList.contains('rotate-180'),
        panelVisible: panel ? !panel.hasAttribute('hidden') && window.getComputedStyle(panel).display !== 'none' : false,
        panelText,
        occurrences,
        expandedCount: document.querySelectorAll('.review-accordion-trigger[aria-expanded="true"]').length,
      };
    });

    assert(openRow1.ariaExpanded === 'true' && openRow1.expandedCount === 1, 'Clicking person name opens that single review');
    assert(openRow1.previewHidden, 'Expanded header hides preview cleanly');
    assert(openRow1.chevronRotated, 'Expanded row rotates chevron upward');
    assert(openRow1.panelVisible && openRow1.occurrences === 1, 'Complete review renders once below header with no duplication of opening line');

    // Open row 4 (Johnson) directly -> Manmeet Kaur must auto-close
    await page.click('.client-review-item:nth-child(4) .review-accordion-trigger');
    await new Promise((r) => setTimeout(r, 80));

    const switchToRow4 = await page.evaluate(() => ({
      row1Expanded: document.querySelector('.client-review-item:nth-child(1) .review-accordion-trigger')?.getAttribute('aria-expanded'),
      row1PanelHidden: document.querySelector('.client-review-item:nth-child(1) .review-accordion-panel')?.hasAttribute('hidden'),
      row4Expanded: document.querySelector('.client-review-item:nth-child(4) .review-accordion-trigger')?.getAttribute('aria-expanded'),
      expandedCount: document.querySelectorAll('.review-accordion-trigger[aria-expanded="true"]').length,
    }));

    assert(
      switchToRow4.row1Expanded === 'false' &&
        switchToRow4.row1PanelHidden &&
        switchToRow4.row4Expanded === 'true' &&
        switchToRow4.expandedCount === 1,
      'Opening another review automatically closes previous review (at most 1 expanded)'
    );

    // Click open row 4 header again -> closes cleanly (all collapsed)
    await page.click('.client-review-item:nth-child(4) .review-accordion-trigger');
    await new Promise((r) => setTimeout(r, 80));

    const closeAllCheck = await page.evaluate(() => ({
      expandedCount: document.querySelectorAll('.review-accordion-trigger[aria-expanded="true"]').length,
    }));
    assert(closeAllCheck.expandedCount === 0, 'Clicking open header closes it; all rows can be closed');

    // Keyboard Enter/Space on Alok (#3), then change filter while open using keyboard
    await page.focus('.client-review-item:nth-child(3) .review-accordion-trigger');
    await page.keyboard.press('Enter');
    await new Promise((r) => setTimeout(r, 60));
    const alokEnter = await page.evaluate(() =>
      document.querySelector('.client-review-item:nth-child(3) .review-accordion-trigger')?.getAttribute('aria-expanded')
    );
    assert(alokEnter === 'true', 'Enter key toggles accordion row open');

    await page.keyboard.press('Space');
    await new Promise((r) => setTimeout(r, 60));
    const alokSpaceClose = await page.evaluate(() =>
      document.querySelector('.client-review-item:nth-child(3) .review-accordion-trigger')?.getAttribute('aria-expanded')
    );
    assert(alokSpaceClose === 'false', 'Space key closes open accordion row');

    // Open Alok again before filtering to verify filter resets open rows
    await page.keyboard.press('Enter');
    await new Promise((r) => setTimeout(r, 60));

    // Focus & activate "Study visas (6)" filter via keyboard
    await page.focus('#client-reviews-filters button[data-filter="study"]');
    await page.keyboard.press('Enter');
    await new Promise((r) => setTimeout(r, 80));

    const studyFilterState = await page.evaluate(() => {
      const studyBtn = document.querySelector('#client-reviews-filters button[data-filter="study"]');
      const visibleItems = Array.from(document.querySelectorAll('#client-reviews-accordion .client-review-item')).filter(
        (i) => !i.hidden && window.getComputedStyle(i).display !== 'none'
      );
      return {
        focusOnStudyBtn: document.activeElement === studyBtn,
        studyAriaPressed: studyBtn?.getAttribute('aria-pressed'),
        allAriaPressed: document.querySelector('#client-reviews-filters button[data-filter="all"]')?.getAttribute('aria-pressed'),
        visibleAuthors: visibleItems.map((i) => i.querySelector('.review-author')?.textContent?.trim()),
        expandedCount: document.querySelectorAll('.review-accordion-trigger[aria-expanded="true"]').length,
        liveAnnouncement: document.getElementById('client-reviews-result-count')?.textContent?.trim(),
      };
    });

    assert(studyFilterState.focusOnStudyBtn && studyFilterState.studyAriaPressed === 'true' && studyFilterState.allAriaPressed === 'false', 'Study filter keeps focus and exposes aria-pressed="true"');
    assert(
      JSON.stringify(studyFilterState.visibleAuthors) ===
        JSON.stringify(['Manmeet Kaur', 'Alok', 'Harpal Singh', 'Jaspreet', 'Deepshikha', 'Dharampreet']),
      `Study visas (6) shows exact 6 study authors in order`
    );
    assert(studyFilterState.expandedCount === 0, 'Changing filter resets open review row to collapsed');
    assert(studyFilterState.liveAnnouncement?.includes('6'), `Screen reader live region announces count 6 ("${studyFilterState.liveAnnouncement}")`);

    // Select "Tourist visas (4)"
    await page.click('#client-reviews-filters button[data-filter="tourist"]');
    await new Promise((r) => setTimeout(r, 80));

    const touristFilterState = await page.evaluate(() => {
      const touristBtn = document.querySelector('#client-reviews-filters button[data-filter="tourist"]');
      const visibleItems = Array.from(document.querySelectorAll('#client-reviews-accordion .client-review-item')).filter(
        (i) => !i.hidden && window.getComputedStyle(i).display !== 'none'
      );
      return {
        focusOnTouristBtn: document.activeElement === touristBtn,
        touristAriaPressed: touristBtn?.getAttribute('aria-pressed'),
        visibleAuthors: visibleItems.map((i) => i.querySelector('.review-author')?.textContent?.trim()),
        liveAnnouncement: document.getElementById('client-reviews-result-count')?.textContent?.trim(),
      };
    });

    assert(touristFilterState.focusOnTouristBtn && touristFilterState.touristAriaPressed === 'true', 'Tourist filter keeps focus and exposes aria-pressed="true"');
    assert(
      JSON.stringify(touristFilterState.visibleAuthors) ===
        JSON.stringify(['Inderjeet Singh', 'Johnson', 'Neeraj', 'Raj']),
      'Tourist visas (4) shows exact 4 tourist authors in order'
    );
    assert(touristFilterState.liveAnnouncement?.includes('4'), `Live region announces count 4 ("${touristFilterState.liveAnnouncement}")`);

    // Return to "All (10)"
    await page.click('#client-reviews-filters button[data-filter="all"]');
    await new Promise((r) => setTimeout(r, 80));

    const resetAllState = await page.evaluate(() => {
      const visibleItems = Array.from(document.querySelectorAll('#client-reviews-accordion .client-review-item')).filter(
        (i) => !i.hidden && window.getComputedStyle(i).display !== 'none'
      );
      return {
        count: visibleItems.length,
        authors: visibleItems.map((i) => i.querySelector('.review-author')?.textContent?.trim()),
        expandedCount: document.querySelectorAll('.review-accordion-trigger[aria-expanded="true"]').length,
        liveAnnouncement: document.getElementById('client-reviews-result-count')?.textContent?.trim(),
      };
    });

    assert(
      resetAllState.count === 10 &&
        resetAllState.expandedCount === 0 &&
        JSON.stringify(resetAllState.authors) === JSON.stringify(EXPECTED_OUTCOMES.map((r) => r.author)),
      'Returning to All (10) restores exact original order with every row collapsed'
    );

    // =================================================================
    // 5. MULTI-VIEWPORT & DYNAMIC RESIZE TEST (360px, 768px, 1280px)
    // =================================================================
    console.log('\n--- 5. VERIFIED OUTCOMES: RESIZE & MULTI-VIEWPORT AUDIT (360, 768, 1280px) ---');

    for (const width of [1280, 768, 360]) {
      await page.setViewport({ width, height: 800 });
      await new Promise((r) => setTimeout(r, 80));

      const vpMetrics = await page.evaluate(() => {
        const overflow = document.documentElement.scrollWidth > window.innerWidth;
        const firstPreview = document.querySelector('.client-review-item:nth-child(1) .review-preview');
        const cs = firstPreview ? window.getComputedStyle(firstPreview) : null;
        const lh = cs ? parseFloat(cs.lineHeight) || 20 : 20;
        const h = firstPreview ? firstPreview.getBoundingClientRect().height : 0;
        const rows = Array.from(document.querySelectorAll('.client-review-item .review-accordion-trigger')).map(
          (el) => el.getBoundingClientRect().left
        );
        const allSingleCol = rows.every((x) => Math.abs(x - rows[0]) < 2);
        return {
          overflow,
          singleLine: h > 0 && h <= lh * 1.45,
          previewHeight: h,
          allSingleCol,
        };
      });

      assert(!vpMetrics.overflow, `Verified Outcomes @ ${width}px (collapsed): Zero horizontal overflow`);
      assert(vpMetrics.singleLine, `Verified Outcomes @ ${width}px: Preview stays 1 rendered line (Height: ${vpMetrics.previewHeight.toFixed(1)}px)`);
      assert(vpMetrics.allSingleCol, `Verified Outcomes @ ${width}px: Strictly single-column accordion`);
    }

    // Expand Jaspreet (#6) on 360px mobile to verify full wrapping & no clipping/overflow
    await page.click('.client-review-item:nth-child(6) .review-accordion-trigger');
    await new Promise((r) => setTimeout(r, 80));

    const mobileExpanded = await page.evaluate(() => {
      const panel = document.querySelector('.client-review-item:nth-child(6) .review-accordion-panel');
      const bq = panel?.querySelector('blockquote');
      const bqRect = bq?.getBoundingClientRect();
      return {
        overflow: document.documentElement.scrollWidth > window.innerWidth,
        wrapsMultiLine: (bqRect?.height || 0) > 40,
        noClip: bq ? bq.scrollWidth <= bq.clientWidth + 1 : false,
      };
    });

    assert(!mobileExpanded.overflow && mobileExpanded.wrapsMultiLine && mobileExpanded.noClip, 'Expanded review on 360px phone wraps cleanly without clipping or horizontal overflow');

    // Blur focus before clean visual captures
    await page.evaluate(() => {
      if (document.activeElement && 'blur' in document.activeElement) {
        document.activeElement.blur();
      }
    });

    // Capture screenshots at 360px, 768px, 1280px for Outcomes page
    const sec360 = await page.$('#client-reviews');
    if (sec360) await sec360.screenshot({ path: path.join(ARTIFACTS_DIR, 'reviews-outcomes-360px.png') });

    await page.setViewport({ width: 768, height: 900 });
    await new Promise((r) => setTimeout(r, 60));
    const sec768 = await page.$('#client-reviews');
    if (sec768) await sec768.screenshot({ path: path.join(ARTIFACTS_DIR, 'reviews-outcomes-768px.png') });

    await page.setViewport({ width: 1280, height: 900 });
    await new Promise((r) => setTimeout(r, 60));
    const sec1280 = await page.$('#client-reviews');
    if (sec1280) await sec1280.screenshot({ path: path.join(ARTIFACTS_DIR, 'reviews-outcomes-1280px.png') });

    assert(pageErrors.length === 0, `Zero uncaught JS runtime errors (Errors: ${pageErrors.length})`, pageErrors.join('; '));
    assert(brokenResponses.length === 0, `Zero broken pages or assets (HTTP >= 400 excl. analytics endpoint) (Broken: ${brokenResponses.length})`, brokenResponses.join('; '));
    assert(consoleErrors.length === 0, `Zero non-404 console errors (Errors: ${consoleErrors.length})`, consoleErrors.join('; '));

  } catch (err) {
    console.error('Fatal test failure:', err);
    failedTests++;
  } finally {
    if (browser) await browser.close();
    server.close();
  }

  console.log('\n==================================================================');
  console.log(`TOTAL CHECKS: ${totalTests}`);
  console.log(`PASSED      : ${passedTests}`);
  console.log(`FAILED      : ${failedTests}`);
  console.log('==================================================================');

  process.exit(failedTests > 0 ? 1 : 0);
});
