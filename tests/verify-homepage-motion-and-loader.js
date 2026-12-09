import http from 'http';
import fs from 'fs';
import path from 'path';
import puppeteer from 'puppeteer-core';

const DIST_DIR = path.resolve('dist');
const ART_DIR = 'C:/Users/ACER/.gemini/antigravity/brain/6a0361a6-ccbe-4f53-a463-b2d5ee259bd4/homepage-motion-loader';
fs.mkdirSync(ART_DIR, { recursive: true });

const PORT = 4420;
const EDGE_PATH = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml',
  '.txt': 'text/plain',
};

let total = 0;
let passed = 0;
let failed = 0;
function assert(cond, msg, detail = '') {
  total++;
  if (cond) {
    passed++;
    console.log(`  [PASS] ${msg}`);
  } else {
    failed++;
    console.error(`  [FAIL] ${msg}${detail ? ' — ' + detail : ''}`);
  }
}

let heroDelayMs = 0;
let heroFailMode = false;

const server = http.createServer((req, res) => {
  const reqPath = decodeURIComponent((req.url || '/').split('?')[0]);
  if (reqPath === '/_vercel/insights/script.js') {
    res.writeHead(200, { 'Content-Type': 'text/javascript; charset=utf-8' });
    res.end('');
    return;
  }

  let cleanPath = reqPath;
  if (cleanPath.endsWith('/')) cleanPath += 'index.html';
  let filePath = path.join(DIST_DIR, cleanPath);
  if (!fs.existsSync(filePath) && fs.existsSync(filePath + '.html')) {
    filePath += '.html';
  }

  const serve = () => {
    if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
      const ext = path.extname(filePath).toLowerCase();
      res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
      res.end(fs.readFileSync(filePath));
    } else {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('404 Not Found');
    }
  };

  if (reqPath.includes('hero-great-wall-water')) {
    if (heroFailMode) {
      setTimeout(() => {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('Simulated hero image failure');
      }, heroDelayMs || 350);
      return;
    }
    if (heroDelayMs > 0) {
      setTimeout(serve, heroDelayMs);
      return;
    }
  }
  serve();
});

await new Promise((r) => server.listen(PORT, r));
const browser = await puppeteer.launch({
  executablePath: EDGE_PATH,
  headless: 'new',
  args: ['--no-sandbox', '--disable-setuid-sandbox'],
});

const consoleErrors = [];
const failedRequests = [];

try {
  // ---------------------------------------------------------------------------
  // 1. AFTER COLD-LOAD PERFORMANCE METRICS (1x & 2x DESKTOP / MOBILE)
  // ---------------------------------------------------------------------------
  console.log('\n--- 1. Cold-Load Performance & Sharpness Metrics (Unthrottled) ---');
  heroDelayMs = 0;
  heroFailMode = false;

  const perfMetrics = {};
  for (const vp of [
    { name: 'desktop-1366-1x', w: 1366, h: 642, dpr: 1 },
    { name: 'desktop-1366-2x', w: 1366, h: 642, dpr: 2 },
    { name: 'mobile-390-1x', w: 390, h: 844, dpr: 1 },
    { name: 'mobile-390-2x', w: 390, h: 844, dpr: 2 },
  ]) {
    const ctx = await browser.createBrowserContext();
    const page = await ctx.newPage();
    await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'no-preference' }]);
    await page.setViewport({ width: vp.w, height: vp.h, deviceScaleFactor: vp.dpr });
    await page.evaluateOnNewDocument(() => {
      window.__lcp = 0;
      window.__cls = 0;
      new PerformanceObserver((l) => {
        for (const e of l.getEntries()) window.__lcp = Math.max(window.__lcp, e.startTime);
      }).observe({ type: 'largest-contentful-paint', buffered: true });
      new PerformanceObserver((l) => {
        for (const e of l.getEntries()) if (!e.hadRecentInput) window.__cls += e.value;
      }).observe({ type: 'layout-shift', buffered: true });
    });
    await page.goto(`http://localhost:${PORT}/`, { waitUntil: 'networkidle0' });
    await new Promise((r) => setTimeout(r, 250));

    const m = await page.evaluate(() => {
      const img = document.getElementById('hero-panorama-img');
      const res = performance.getEntriesByType('resource').find((r) => r.name.includes('hero-great-wall-water'));
      const fcp = performance.getEntriesByName('first-contentful-paint')[0]?.startTime || null;
      const preload = document.querySelector('link[rel="preload"][as="image"]');
      const loader = document.getElementById('vc-loading-screen');
      return {
        currentSrc: img?.currentSrc?.split('/').pop(),
        preloadType: preload?.getAttribute('type'),
        preloadPriority: preload?.getAttribute('fetchpriority'),
        fcpMs: fcp ? +fcp.toFixed(1) : null,
        lcpMs: +window.__lcp.toFixed(1),
        cls: +window.__cls.toFixed(4),
        heroImgLoadEndMs: res ? +res.responseEnd.toFixed(1) : null,
        heroImgBytes: res?.encodedBodySize || null,
        loaderRemainedHidden: loader?.hasAttribute('hidden') && loader?.getAttribute('aria-hidden') === 'true',
      };
    });
    perfMetrics[vp.name] = m;
    console.log(`  ${vp.name}: ${JSON.stringify(m)}`);
    assert(m.loaderRemainedHidden, `${vp.name}: Fast cold load skips loading screen cleanly`);
    assert(m.cls <= 0.005, `${vp.name}: Near-zero layout shift CLS=${m.cls}`);
    assert(Boolean(m.preloadType === 'image/avif' && m.preloadPriority === 'high'), `${vp.name}: High-priority AVIF preload tag present in head`);
    await ctx.close();
  }
  assert(perfMetrics['desktop-1366-1x'].currentSrc === 'hero-great-wall-water-1440.avif', 'Laptop 1366 1x serves supersampled 1440w AVIF');
  assert(perfMetrics['desktop-1366-2x'].currentSrc === 'hero-great-wall-water-1961.avif', 'Laptop 1366 2x HiDPI serves native 1961w AVIF');
  assert(perfMetrics['mobile-390-1x'].currentSrc === 'hero-great-wall-water-480.avif', 'Mobile 390 1x serves compact 480w AVIF');
  assert(perfMetrics['mobile-390-2x'].currentSrc === 'hero-great-wall-water-820.avif', 'Mobile 390 2x HiDPI serves sharp 820w AVIF');

  // ---------------------------------------------------------------------------
  // 2. LOADING SCREEN LIFECYCLE (SLOW FIRST VISIT, 1.2S CAP, ERROR, SKIP PATHS)
  // ---------------------------------------------------------------------------
  console.log('\n--- 2. Branded Loading Screen Lifecycle & Skip Rules ---');

  // 2A. Slow cold visit (~950ms hero delay) at Desktop 1366x642 & Mobile 390x844
  for (const vp of [
    { label: 'desktop-1366', w: 1366, h: 642 },
    { label: 'mobile-390', w: 390, h: 844 },
  ]) {
    heroDelayMs = 950;
    heroFailMode = false;
    const ctx = await browser.createBrowserContext();
    const page = await ctx.newPage();
    await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'no-preference' }]);
    await page.setViewport({ width: vp.w, height: vp.h });
    await page.goto(`http://localhost:${PORT}/`, { waitUntil: 'domcontentloaded' });

    // Wait until branded loader appears (>200ms while 950ms hero is in flight)
    await page.waitForFunction(() => {
      const s = document.getElementById('vc-loading-screen');
      return s && !s.hasAttribute('hidden') && s.classList.contains('opacity-100');
    }, { timeout: 1200 });
    await new Promise((r) => setTimeout(r, 220));
    const midState = await page.evaluate(() => {
      const s = document.getElementById('vc-loading-screen');
      const logo = s?.querySelector('img');
      const bar = s?.querySelector('.vc-loading-bar');
      return {
        visible: s ? (!s.hasAttribute('hidden') && s.classList.contains('opacity-100')) : false,
        logoComplete: Boolean(logo && logo.complete && logo.naturalWidth > 0),
        barAnimated: bar ? getComputedStyle(bar).animationName !== 'none' : false,
      };
    });
    await page.screenshot({ path: path.join(ART_DIR, `cold-slow-loader-${vp.label}.png`) });
    assert(midState.visible && midState.logoComplete && midState.barAnimated, `[${vp.label}] Slow cold visit shows branded loader with logo + indeterminate bar after 200ms`);

    // Wait for hero load completion -> loader dismisses cleanly
    await page.waitForFunction(() => document.getElementById('vc-loading-screen')?.hasAttribute('hidden'), { timeout: 2000 });
    await new Promise((r) => setTimeout(r, 420));
    await page.screenshot({ path: path.join(ART_DIR, `cold-slow-revealed-${vp.label}.png`) });
    const afterState = await page.evaluate(() => ({
      hidden: document.getElementById('vc-loading-screen')?.hasAttribute('hidden'),
      heroLoaded: Boolean(document.getElementById('hero-panorama-img')?.naturalWidth > 0),
    }));
    assert(afterState.hidden && afterState.heroLoaded, `[${vp.label}] Loading screen dismisses smoothly after hero image completes`);
    await ctx.close();
  }

  // 2B. Ultra-slow hero (2200ms delay) shows loader then caps strictly at <= 1.2s from nav start
  {
    heroDelayMs = 2200;
    heroFailMode = false;
    const ctx = await browser.createBrowserContext();
    const page = await ctx.newPage();
    await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'no-preference' }]);
    await page.setViewport({ width: 1366, height: 642 });
    const navStart = Date.now();
    await page.goto(`http://localhost:${PORT}/`, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => !document.getElementById('vc-loading-screen')?.hasAttribute('hidden'), { timeout: 1000 });
    await page.waitForFunction(() => document.getElementById('vc-loading-screen')?.hasAttribute('hidden'), { timeout: 2000 });
    const dismissElapsed = Date.now() - navStart;
    assert(dismissElapsed >= 900 && dismissElapsed <= 1550, `1.2s max cap dismisses loader cleanly under ultra-slow hero (${dismissElapsed}ms total incl. fade)`);
    await ctx.close();
  }

  // 2C. Failed hero image dismisses loading screen cleanly on error
  {
    heroDelayMs = 650;
    heroFailMode = true;
    const ctx = await browser.createBrowserContext();
    const page = await ctx.newPage();
    await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'no-preference' }]);
    await page.setViewport({ width: 1366, height: 642 });
    await page.goto(`http://localhost:${PORT}/`, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => !document.getElementById('vc-loading-screen')?.hasAttribute('hidden'), { timeout: 1000 });
    const shownFirst = await page.evaluate(() => !document.getElementById('vc-loading-screen')?.hasAttribute('hidden'));
    await page.waitForFunction(() => document.getElementById('vc-loading-screen')?.hasAttribute('hidden'), { timeout: 1500 });
    const cardVisible = await page.evaluate(() => {
      const card = document.getElementById('hero-card-panel');
      return card && getComputedStyle(card).opacity === '1' && card.getBoundingClientRect().height > 150;
    });
    assert(shownFirst && cardVisible, 'Failed hero image error event dismisses loading screen cleanly without hiding card');
    await ctx.close();
  }

  // 2D. Same-session reload, direct /#services entry, & browser Back skip loading screen even on throttled 700ms hero
  {
    heroDelayMs = 700;
    heroFailMode = false;
    const ctx = await browser.createBrowserContext();
    const page = await ctx.newPage();
    await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'no-preference' }]);
    await page.setViewport({ width: 1366, height: 642 });

    // Direct /#services cold entry
    await page.goto(`http://localhost:${PORT}/#services`, { waitUntil: 'domcontentloaded' });
    await new Promise((r) => setTimeout(r, 320));
    const skippedOnHash = await page.evaluate(() => ({
      hidden: document.getElementById('vc-loading-screen')?.hasAttribute('hidden'),
      atServices: document.getElementById('services').getBoundingClientRect().top < window.innerHeight,
    }));
    assert(skippedOnHash.hidden && skippedOnHash.atServices, 'Direct /#services anchor entry skips loading screen cleanly');

    // Same-session return/reload
    await page.reload({ waitUntil: 'domcontentloaded' });
    await new Promise((r) => setTimeout(r, 320));
    const skippedOnReload = await page.evaluate(() => document.getElementById('vc-loading-screen')?.hasAttribute('hidden'));
    assert(skippedOnReload, 'Same-session return / reload skips loading screen even when hero delayed');

    // Browser Back (/ -> /about/ -> Back)
    await page.goto(`http://localhost:${PORT}/about/`, { waitUntil: 'networkidle0' });
    await page.goBack({ waitUntil: 'domcontentloaded' });
    await new Promise((r) => setTimeout(r, 320));
    const skippedOnBack = await page.evaluate(() => document.getElementById('vc-loading-screen')?.hasAttribute('hidden'));
    assert(skippedOnBack, 'Browser Back navigation skips loading screen cleanly');
    await ctx.close();
  }

  // ---------------------------------------------------------------------------
  // 3. VIEWPORT LAYOUTS (390, 768, 1366, 1920), 1366 SPECIFICS & WHATSAPP CLEARANCE
  // ---------------------------------------------------------------------------
  console.log('\n--- 3. Responsive Viewports (390, 768, 1366, 1920px) & Hero Card Framing ---');
  heroDelayMs = 0;
  heroFailMode = false;
  {
    const ctx = await browser.createBrowserContext();
    const page = await ctx.newPage();
    await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'no-preference' }]);
    page.on('console', (m) => { if (m.type() === 'error') consoleErrors.push(m.text()); });
    page.on('requestfailed', (r) => failedRequests.push(r.url()));

    for (const vp of [
      { label: '390px', w: 390, h: 844 },
      { label: '768px', w: 768, h: 1024 },
      { label: '1366px', w: 1366, h: 642 },
      { label: '1920px', w: 1920, h: 1080 },
    ]) {
      await page.setViewport({ width: vp.w, height: vp.h });
      await page.goto(`http://localhost:${PORT}/`, { waitUntil: 'networkidle0' });
      const info = await page.evaluate(() => {
        const hdr = document.querySelector('header')?.getBoundingClientRect();
        const logo = document.querySelector('header img');
        const logoRect = logo?.getBoundingClientRect();
        const card = document.getElementById('hero-card-panel')?.getBoundingClientRect();
        const wa = document.getElementById('floating-whatsapp-btn')?.getBoundingClientRect();
        const btns = Array.from(document.querySelectorAll('#hero-card-panel a')).map((a) => a.getBoundingClientRect());
        const hero = document.querySelector('.hero-with-banner')?.getBoundingClientRect();
        const img = document.getElementById('hero-panorama-img');
        const imgRect = img?.getBoundingClientRect();
        return {
          overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
          headerHeight: hdr?.height,
          logoSharp: Boolean(logo && logo.naturalWidth >= (logoRect?.width || 0)),
          cardRect: card ? { left: card.left, right: card.right, width: card.width, height: card.height, bottom: card.bottom } : null,
          waRect: wa ? { left: wa.left, right: wa.right, top: wa.top, bottom: wa.bottom } : null,
          btnsFitSameRow: btns.length === 2 && Math.abs(btns[0].top - btns[1].top) <= 2,
          btnsCount: btns.length,
          panoramaClearOfTransform: img ? getComputedStyle(img).transform === 'none' && getComputedStyle(img).filter === 'none' : false,
          panoramaRatio: imgRect ? +(imgRect.width / imgRect.height).toFixed(2) : null,
          confinedToHero: imgRect && hero ? imgRect.bottom <= hero.bottom + 1 : false,
        };
      });
      assert(!info.overflow, `[${vp.label}] Zero horizontal overflow`);
      assert(info.logoSharp, `[${vp.label}] Top-left Visa Convention logo crisp (naturalWidth >= rendered width)`);
      assert(info.panoramaClearOfTransform && info.confinedToHero, `[${vp.label}] Panorama sharp with zero zoom/blur/parallax and confined to hero boundary`);

      if (vp.w === 1366) {
        assert(info.headerHeight === 60, `[1366px] Compact header 60px (actual: ${info.headerHeight}px)`);
        assert(info.cardRect.width === 420 && info.cardRect.height <= 225, `[1366px] Bottom-left card ~420x210px (${info.cardRect.width}x${info.cardRect.height.toFixed(1)})`);
        assert(info.btnsFitSameRow, `[1366px] Both hero buttons fit side by side cleanly`);
        const waClearsCard = info.waRect.left > info.cardRect.right + 40;
        assert(waClearsCard, `[1366px] WhatsApp pill cleanly clears hero card (wa.left=${info.waRect.left.toFixed(0)} > card.right=${info.cardRect.right.toFixed(0)})`);
        await page.screenshot({ path: path.join(ART_DIR, 'final-desktop-1366x642.png') });
      }
      if (vp.w === 390) {
        assert(info.waRect.top > info.cardRect.bottom || info.waRect.left > info.cardRect.left, '[390px] WhatsApp clears mobile hero section/card cleanly');
        await page.screenshot({ path: path.join(ART_DIR, 'final-mobile-390x844.png') });
      }
    }

    // ---------------------------------------------------------------------------
    // 4. MOTION CHOREOGRAPHY, REVIEWS CONTROLS & REDUCED MOTION & NO-JS VISIBILITY
    // ---------------------------------------------------------------------------
    console.log('\n--- 4. Coordinated Motion, Stagger, Reviews Persistence, Reduced Motion & No-JS ---');
    await page.setViewport({ width: 1366, height: 642 });
    await page.goto(`http://localhost:${PORT}/`, { waitUntil: 'networkidle0' });

    // Check idle animations: Reviews MUST move; WhatsApp, CTA shimmer & badge dot must NOT animate continuously
    const idleMotion = await page.evaluate(() => {
      const marquee = document.querySelector('#reviews-marquee-wrapper .marquee-group');
      const waBtn = document.getElementById('floating-whatsapp-btn');
      const waTooltip = document.getElementById('wa-contact-tooltip');
      const ctaAfter = getComputedStyle(document.querySelector('.btn-cta-shimmer'), '::after');
      const pulseDots = document.querySelectorAll('#reviews-section .animate-pulse');
      const cardDelays = [];
      return {
        reviewsAnimation: marquee ? getComputedStyle(marquee).animationName : null,
        reviewsPlayState: marquee ? getComputedStyle(marquee).animationPlayState : null,
        waIdleAnim: waBtn ? getComputedStyle(waBtn).animationName : null,
        waTooltipExists: Boolean(waTooltip),
        ctaIdleAnim: ctaAfter.animationName,
        pulseDotsCount: pulseDots.length,
        cardDelays,
      };
    });
    assert(idleMotion.reviewsAnimation === 'marquee-rtl' && idleMotion.reviewsPlayState === 'running', 'Reviews carousel moves smoothly at rest');
    assert(idleMotion.waIdleAnim === 'none' && !idleMotion.waTooltipExists && idleMotion.ctaIdleAnim === 'none' && idleMotion.pulseDotsCount === 0, 'Reviews are the ONLY continuously moving homepage element (zero idle WhatsApp pulse/tooltip/shimmer)');

    // Check body copy stays completely still on hover
    const bodyP = await page.$('#hero-card-panel p');
    const colorBefore = await page.evaluate((el) => getComputedStyle(el).color, bodyP);
    await bodyP.hover();
    await new Promise((r) => setTimeout(r, 180));
    const colorAfter = await page.evaluate((el) => getComputedStyle(el).color, bodyP);
    assert(colorBefore === colorAfter, 'Body copy stays completely still without hover color shifts');

    // Scroll to #services and verify stagger delays (0, 50, 100, 150, 200, 200ms) & section heading reveal
    const staggerCheck = await page.evaluate(async () => {
      document.getElementById('services')?.scrollIntoView({ behavior: 'instant', block: 'center' });
      await new Promise((r) => setTimeout(r, 60));
      const cards = Array.from(document.querySelectorAll('#services-grid [data-stagger-card]'));
      const delays = cards.map((c) => getComputedStyle(c).transitionDelay);
      await new Promise((r) => setTimeout(r, 560));
      const allVisible = cards.every((c) => getComputedStyle(c).opacity === '1');
      return { delays, allVisible };
    });
    assert(
      staggerCheck.delays.join(',') === '0s,0.05s,0.1s,0.15s,0.2s,0.2s' && staggerCheck.allVisible,
      `Service cards stagger ~50ms capped at 200ms (${staggerCheck.delays.join(', ')}) and settle fully visible`
    );

    // Reviews hover pause + focus pause + persistent manual pause
    await page.evaluate(() => document.getElementById('reviews-section')?.scrollIntoView({ behavior: 'instant', block: 'center' }));
    await new Promise((r) => setTimeout(r, 250));

    // Focus Pause via Tab onto card -> check paused
    await page.focus('#marquee-group-primary .review-card');
    const pausedOnFocus = await page.evaluate(() => getComputedStyle(document.querySelector('#reviews-marquee-wrapper .marquee-group')).animationPlayState);
    assert(pausedOnFocus === 'paused', 'Reviews pause automatically when card has keyboard focus');

    // Focus controls row -> check paused -> blur -> running
    await page.focus('#reviews-nudge-next-btn, #reviews-nudge-right-btn');
    const pausedOnControlFocus = await page.evaluate(() => getComputedStyle(document.querySelector('#reviews-marquee-wrapper .marquee-group')).animationPlayState);
    assert(pausedOnControlFocus === 'paused', 'Reviews pause while operating controls via keyboard');

    // Click Pause -> blur -> navigate to /about/ -> Back -> STILL paused!
    await page.click('#reviews-pause-toggle-btn');
    await page.evaluate(() => (document.activeElement)?.blur?.());
    const pausedAfterBlur = await page.evaluate(() => ({
      state: getComputedStyle(document.querySelector('#reviews-marquee-wrapper .marquee-group')).animationPlayState,
      pressed: document.getElementById('reviews-pause-toggle-btn')?.getAttribute('aria-pressed'),
    }));
    assert(pausedAfterBlur.state === 'paused' && pausedAfterBlur.pressed === 'true', 'Manual Pause persists after focus leaves');

    await page.goto(`http://localhost:${PORT}/about/`, { waitUntil: 'networkidle0' });
    await page.goBack({ waitUntil: 'networkidle0' });
    const persistedOnReturn = await page.evaluate(() => ({
      state: getComputedStyle(document.querySelector('#reviews-marquee-wrapper .marquee-group')).animationPlayState,
      pressed: document.getElementById('reviews-pause-toggle-btn')?.getAttribute('aria-pressed'),
    }));
    assert(persistedOnReturn.state === 'paused' && persistedOnReturn.pressed === 'true', 'Manual pause preference persists across same-session visit');

    // Resume cleanly for reduced-motion / remaining checks
    await page.click('#reviews-pause-toggle-btn');

    // Prefers-reduced-motion check
    await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
    await page.goto(`http://localhost:${PORT}/`, { waitUntil: 'networkidle0' });
    const reducedCheck = await page.evaluate(() => {
      const heroCard = document.getElementById('hero-card-panel');
      const servicesH2 = document.querySelector('#services h2');
      const marquee = document.querySelector('#reviews-marquee-wrapper .marquee-group');
      const cardsVisible = Array.from(document.querySelectorAll('#services-grid [data-stagger-card]')).every((c) => getComputedStyle(c).opacity === '1');
      return {
        heroAnim: getComputedStyle(heroCard).animationName,
        servicesH2Opacity: getComputedStyle(servicesH2).opacity,
        cardsVisible,
        marqueeAnim: getComputedStyle(marquee).animationName,
        scrollBehavior: getComputedStyle(document.documentElement).scrollBehavior,
      };
    });
    assert(
      reducedCheck.heroAnim === 'none' &&
      reducedCheck.servicesH2Opacity === '1' &&
      reducedCheck.cardsVisible &&
      reducedCheck.marqueeAnim === 'none' &&
      reducedCheck.scrollBehavior === 'auto',
      'prefers-reduced-motion displays sections immediately, disables entrance motion, marquee autoplay, and smooth scroll',
      JSON.stringify(reducedCheck)
    );
    await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'no-preference' }]);

    // JavaScript disabled check -> all sections visible by default, loader stays hidden
    const noJsCtx = await browser.createBrowserContext();
    const noJsPage = await noJsCtx.newPage();
    await noJsPage.setJavaScriptEnabled(false);
    await noJsPage.setViewport({ width: 1366, height: 642 });
    await noJsPage.goto(`http://localhost:${PORT}/`, { waitUntil: 'domcontentloaded' });
    const noJsState = await noJsPage.evaluate(() => {
      const loaderHidden = document.getElementById('vc-loading-screen')?.hasAttribute('hidden');
      const sectionsOpaque = Array.from(document.querySelectorAll('main > section, main h2, #services-grid [data-stagger-card], footer'))
        .every((el) => parseFloat(getComputedStyle(el).opacity) === 1);
      return { loaderHidden, sectionsOpaque };
    });
    assert(noJsState.loaderHidden && noJsState.sectionsOpaque, 'With JavaScript disabled, loader stays hidden and all sections render visible');
    await noJsCtx.close();

    // ---------------------------------------------------------------------------
    // 5. METADATA, HEADING ORDER, IMAGES, CONTACT FORM LABELS & LINKS
    // ---------------------------------------------------------------------------
    console.log('\n--- 5. SEO Metadata, Heading Order, Form Labels & Broken Links ---');
    await page.goto(`http://localhost:${PORT}/`, { waitUntil: 'networkidle0' });
    const domAudit = await page.evaluate(() => {
      const title = document.title;
      const headings = Array.from(document.querySelectorAll('h1, h2, h3, h4, h5, h6')).map((h) => Number(h.tagName.slice(1)));
      let skippedHeading = false;
      for (let i = 1; i < headings.length; i++) {
        if (headings[i] - headings[i - 1] > 1) skippedHeading = true;
      }
      const h1Count = headings.filter((l) => l === 1).length;
      const imgs = Array.from(document.querySelectorAll('img'));
      const missingAltAttr = imgs.filter((i) => !i.hasAttribute('alt')).length;
      const internalLinks = Array.from(new Set(
        Array.from(document.querySelectorAll('a[href^="/"]')).map((a) => a.getAttribute('href').split('#')[0]).filter(Boolean)
      ));
      return { title, h1Count, skippedHeading, headings, missingAltAttr, internalLinks };
    });
    assert(Boolean(domAudit.title && domAudit.title.includes('Visa Convention')), `Homepage has valid title: "${domAudit.title}"`);
    assert(domAudit.h1Count === 1 && !domAudit.skippedHeading, `Valid heading hierarchy (${domAudit.headings.join('->')})`);
    assert(domAudit.missingAltAttr === 0, 'Every image element declares an alt attribute');

    // Check restored 6-card layout order (MBBS & PhD card between Study Abroad and Work Visa)
    const servicesStructure = await page.evaluate(() => {
      const cards = Array.from(document.querySelectorAll('#services-grid [data-stagger-card]'));
      return {
        count: cards.length,
        card2Links: cards[1] ? Array.from(cards[1].querySelectorAll('a')).map((a) => a.getAttribute('href')) : [],
        card3Link: cards[2]?.querySelector('a')?.getAttribute('href'),
      };
    });
    assert(
      servicesStructure.count === 6 &&
      servicesStructure.card2Links.join(',') === '/services/mbbs/,/services/phd/' &&
      servicesStructure.card3Link === '/services/work-visa/',
      'Homepage Services grid displays 6 cards with MBBS/PhD card restored cleanly between Study Abroad and Work Visa'
    );

    // Check internal links from homepage + underlying MBBS/PhD routes
    const routesToCheck = Array.from(new Set([...domAudit.internalLinks, '/services/mbbs/', '/services/phd/']));
    let brokenLinks = 0;
    for (const href of routesToCheck) {
      const status = await page.evaluate(async (url) => (await fetch(url)).status, href);
      if (status >= 400) brokenLinks++;
    }
    assert(brokenLinks === 0, `Zero broken internal links across ${routesToCheck.length} homepage & underlying study routes`);

    // Check /contact/ consultation flow heading, button & optional labels
    await page.goto(`http://localhost:${PORT}/contact/`, { waitUntil: 'networkidle0' });
    const contactCheck = await page.evaluate(() => {
      const h1 = document.querySelector('h1')?.textContent?.trim();
      const formTitle = document.querySelector('#enquiry-card-container h2')?.textContent?.trim();
      const btnText = document.getElementById('submit-btn-text')?.textContent?.trim();
      const emailLabel = document.querySelector('label[for="form-email"]')?.textContent?.trim();
      const countryLabel = document.querySelector('label[for="form-country"]')?.textContent?.trim();
      const controls = Array.from(document.querySelectorAll('#visa-enquiry-form input:not([type="hidden"]), #visa-enquiry-form select, #visa-enquiry-form textarea'));
      const unlabeled = controls.filter((c) => {
        if (c.getAttribute('name') === 'website_url_check') return false;
        const id = c.id;
        return !(id && document.querySelector(`label[for="${id}"]`)) && !c.getAttribute('aria-label');
      });
      return { h1, formTitle, btnText, emailLabel, countryLabel, unlabeledCount: unlabeled.length };
    });
    assert(
      contactCheck.formTitle === 'Request a consultation' &&
      contactCheck.btnText === 'Send consultation request' &&
      contactCheck.emailLabel?.includes('Optional') &&
      contactCheck.countryLabel?.includes('Optional') &&
      contactCheck.unlabeledCount === 0,
      'Contact form aligns heading ("Request a consultation"), button ("Send consultation request"), optional Email/Country labels, and accessible form labels',
      JSON.stringify(contactCheck)
    );

    assert(consoleErrors.length === 0, `Zero console errors (${consoleErrors.length})`, consoleErrors.join('; '));
    assert(failedRequests.length === 0, `Zero failed HTTP requests (${failedRequests.length})`, failedRequests.join('; '));

    fs.writeFileSync(path.join(ART_DIR, 'audit-results.json'), JSON.stringify({ total, passed, failed, perfMetrics }, null, 2));
    await ctx.close();
  }
} finally {
  await browser.close();
  server.close();
}

console.log(`\n=== SUMMARY: ${passed}/${total} passed, ${failed} failed ===`);
if (failed > 0) process.exit(1);
