import http from 'http';
import fs from 'fs';
import path from 'path';
import puppeteer from 'puppeteer-core';

const mode = process.argv[2] || 'before';
const ART_DIR = 'C:/Users/ACER/.gemini/antigravity/brain/6a0361a6-ccbe-4f53-a463-b2d5ee259bd4/landing-sizing-update';
fs.mkdirSync(ART_DIR, { recursive: true });

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.json': 'application/json',
};

const DIST = path.resolve('dist');
const PORT = 4412;

const server = http.createServer((req, res) => {
  let u = decodeURIComponent((req.url || '/').split('?')[0]);
  if (u === '/_vercel/insights/script.js') {
    res.writeHead(200, { 'Content-Type': 'text/javascript' });
    res.end('');
    return;
  }
  if (u.endsWith('/')) u += 'index.html';
  let p = path.join(DIST, u);
  if (!fs.existsSync(p) && fs.existsSync(p + '.html')) p += '.html';
  if (fs.existsSync(p) && fs.statSync(p).isFile()) {
    res.writeHead(200, { 'Content-Type': MIME[path.extname(p).toLowerCase()] || 'application/octet-stream' });
    res.end(fs.readFileSync(p));
  } else {
    res.writeHead(404);
    res.end('404');
  }
});

await new Promise((r) => server.listen(PORT, r));
const browser = await puppeteer.launch({
  executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  headless: 'new',
  args: ['--no-sandbox', '--disable-setuid-sandbox'],
});

let failed = 0;
function check(cond, msg, detail = '') {
  if (cond) {
    console.log(`  [PASS] ${msg}`);
  } else {
    failed++;
    console.error(`  [FAIL] ${msg}${detail ? ' — ' + detail : ''}`);
  }
}

try {
  const page = await browser.newPage();
  const consoleErrors = [];
  const failedReqs = [];
  const requestedUrls = [];
  page.on('console', (m) => { if (m.type() === 'error') consoleErrors.push(m.text()); });
  page.on('request', (r) => requestedUrls.push(r.url()));
  page.on('requestfailed', (r) => failedReqs.push(`${r.url()}: ${r.failure()?.errorText}`));

  const results = {};
  for (const vp of [
    { name: 'desktop-1366x642', w: 1366, h: 642 },
    { name: 'desktop-1024x768', w: 1024, h: 768 },
    { name: 'mobile-390x844', w: 390, h: 844 },
  ]) {
    await page.setViewport({ width: vp.w, height: vp.h });
    await page.goto(`http://localhost:${PORT}/`, { waitUntil: 'networkidle0' });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout?.(150);

    if (vp.name !== 'desktop-1024x768') {
      await page.screenshot({ path: path.join(ART_DIR, `${mode}-${vp.name}.png`) });
    }

    const m = await page.evaluate(() => {
      const box = (el) => {
        if (!el) return null;
        const r = el.getBoundingClientRect();
        return { top: +r.top.toFixed(1), left: +r.left.toFixed(1), right: +r.right.toFixed(1), bottom: +r.bottom.toFixed(1), width: +r.width.toFixed(1), height: +r.height.toFixed(1) };
      };
      const hdr = document.querySelector('header');
      const hdrInner = hdr?.querySelector('.site-container > div');
      const hdrRect = hdr?.getBoundingClientRect();
      const logo = hdr?.querySelector('img');
      const logoRect = logo?.getBoundingClientRect();
      const cta = hdr?.querySelector('a[href="/contact/"]');
      const ctaRect = cta?.getBoundingClientRect();
      const navBtns = Array.from(hdr?.querySelectorAll('nav > a, nav > div > button') || []);
      const navRects = navBtns.map((el) => ({
        text: el.innerText.replace(/\s+/g, ' ').trim(),
        rect: el.getBoundingClientRect(),
      }));

      const hero = document.querySelector('.hero-with-banner');
      const heroRect = hero?.getBoundingClientRect();
      const heroImg = hero?.querySelector('img');
      const heroImgRect = heroImg?.getBoundingClientRect();
      const heroImgLayer = heroImg?.closest('picture')?.parentElement;
      const heroImgLayerRect = heroImgLayer?.getBoundingClientRect();
      const heroSources = Array.from(hero?.querySelectorAll('picture source') || []).map((s) => s.getAttribute('srcset') || '');
      const preloads = Array.from(document.querySelectorAll('link[rel="preload"]')).map((l) => l.getAttribute('href') || '');
      const servicesRect = document.getElementById('services')?.getBoundingClientRect();
      const cardWrap = hero?.querySelector(':scope > div > div:nth-child(2)');
      const card = cardWrap?.querySelector(':scope > div');
      const cardRect = card?.getBoundingClientRect();
      const cardCs = card ? getComputedStyle(card) : null;
      const wrapCs = cardWrap ? getComputedStyle(cardWrap) : null;

      const h1 = card?.querySelector('h1');
      const h1Cs = h1 ? getComputedStyle(h1) : null;
      const h1Rect = h1?.getBoundingClientRect();
      const p = card?.querySelector('p');
      const pCs = p ? getComputedStyle(p) : null;

      const ctaContainer = card?.querySelector('div:last-child');
      const ctaCs = ctaContainer ? getComputedStyle(ctaContainer) : null;
      const btns = Array.from(ctaContainer?.querySelectorAll('a') || []).map((a) => {
        const span = a.querySelector('span');
        const r = a.getBoundingClientRect();
        const sr = span?.getBoundingClientRect();
        const acs = getComputedStyle(a);
        const spanCs = span ? getComputedStyle(span) : null;
        return {
          text: a.innerText.trim(),
          rect: { top: +r.top.toFixed(1), left: +r.left.toFixed(1), right: +r.right.toFixed(1), bottom: +r.bottom.toFixed(1), width: +r.width.toFixed(1), height: +r.height.toFixed(1) },
          spanLines: sr && spanCs ? Math.round(sr.height / parseFloat(spanCs.lineHeight)) : null,
          paddingLeft: acs.paddingLeft,
          paddingRight: acs.paddingRight,
        };
      });

      const mobileMenuBtn = document.getElementById('open-mobile-menu-btn');
      const mobileMenuRect = box(mobileMenuBtn);

      return {
        scrollWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
        overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
        header: {
          outerHeight: hdrRect?.height,
          innerHeight: hdrInner?.getBoundingClientRect().height,
          top: hdrRect?.top,
          bottom: hdrRect?.bottom,
          transform: hdr ? getComputedStyle(hdr).transform : null,
        },
        logo: {
          rect: box(logo),
          naturalWidth: logo?.naturalWidth,
          naturalHeight: logo?.naturalHeight,
          centerY: logoRect ? +(logoRect.top + logoRect.height / 2).toFixed(1) : null,
        },
        desktopCta: ctaRect && ctaRect.width > 0 ? {
          rect: box(cta),
          centerY: +(ctaRect.top + ctaRect.height / 2).toFixed(1),
          fitsInHeader: hdrRect ? (ctaRect.top >= hdrRect.top && ctaRect.bottom <= hdrRect.bottom) : null,
        } : null,
        navCenterDiffMax: navRects.length && hdrRect
          ? +Math.max(...navRects.map((n) => Math.abs((n.rect.top + n.rect.height / 2) - (hdrRect.top + hdrRect.height / 2)))).toFixed(1)
          : null,
        mobileMenuRect,
        hero: {
          top: heroRect?.top,
          bottom: heroRect?.bottom,
          height: heroRect?.height,
          startsImmediatelyBelowHeader: hdrRect && heroRect ? Math.abs(heroRect.top - hdrRect.bottom) <= 1 : null,
          bannerVisibleHeight: heroImgRect?.height,
          currentSrc: heroImg?.currentSrc || heroImg?.src || null,
          naturalWidth: heroImg?.naturalWidth,
          naturalHeight: heroImg?.naturalHeight,
          sources: heroSources,
          preloads,
          bgEndsAtHeroBoundary: heroImgLayerRect && heroRect && servicesRect
            ? (heroImgLayerRect.bottom <= heroRect.bottom + 1 && servicesRect.top >= heroRect.bottom - 1)
            : null,
        },
        cardWrap: {
          padding: wrapCs?.padding,
          rect: box(cardWrap),
        },
        card: {
          rect: box(card),
          maxWidth: cardCs?.maxWidth,
          padding: cardCs?.padding,
          transform: cardCs?.transform,
          insetLeft: cardRect && heroImgRect ? Math.round(cardRect.left - heroImgRect.left) : null,
          insetBottom: cardRect && heroImgRect ? Math.round(heroImgRect.bottom - cardRect.bottom) : null,
        },
        h1: {
          fontSize: h1Cs?.fontSize,
          lineHeight: h1Cs?.lineHeight,
          rect: box(h1),
          approxLines: h1Rect && h1Cs ? +(h1Rect.height / parseFloat(h1Cs.lineHeight)).toFixed(2) : null,
        },
        description: {
          fontSize: pCs?.fontSize,
          lineHeight: pCs?.lineHeight,
        },
        buttonsGap: ctaCs?.gap || ctaCs?.columnGap,
        buttons: btns,
      };
    });

    results[vp.name] = m;
    console.log(`\n=== ${mode.toUpperCase()} ${vp.name} ===`);
    console.log(JSON.stringify(m, null, 2));
  }

  if (mode === 'after') {
    console.log('\n=== AFTER ASSERTIONS ===');
    const d = results['desktop-1366x642'];
    check(!d.overflow, 'Desktop 1366x642 has zero horizontal overflow');
    check(d.header.outerHeight >= 58 && d.header.outerHeight <= 62, `Desktop header height ~60px (actual: ${d.header.outerHeight}px)`);
    check(d.header.transform === 'none', `Header uses layout styles without transform scale (${d.header.transform})`);
    check(d.hero.startsImmediatelyBelowHeader, `Hero banner starts directly beneath sticky header (headerBottom=${d.header.bottom}, heroTop=${d.hero.top})`);
    const hdrCenterY = d.header.top + d.header.outerHeight / 2;
    check(Math.abs(d.logo.centerY - hdrCenterY) <= 2, `Logo vertically centered inside header (${d.logo.centerY?.toFixed(1)} vs ${hdrCenterY})`);
    check(d.desktopCta?.fitsInHeader && Math.abs(d.desktopCta.centerY - hdrCenterY) <= 2, `Request Consultation button vertically centered inside 60px header (${d.desktopCta?.centerY?.toFixed(1)} vs ${hdrCenterY})`);
    check(d.navCenterDiffMax !== null && d.navCenterDiffMax <= 2, `Desktop nav items vertically centered inside 60px header (max diff ${d.navCenterDiffMax?.toFixed(1)}px)`);

    check(d.card.rect.width >= 405 && d.card.rect.width <= 424, `Desktop hero card width ~420px max (actual: ${d.card.rect.width.toFixed(1)}px)`);
    check(d.card.rect.height >= 195 && d.card.rect.height <= 228, `Desktop hero card height ~210px content-driven (actual: ${d.card.rect.height.toFixed(1)}px)`);
    check(d.card.transform === 'none', `Hero card uses layout styles without transform scale (${d.card.transform})`);
    check(parseFloat(d.h1.fontSize) >= 31 && parseFloat(d.h1.fontSize) <= 33, `Hero card H1 font size ~32px (actual: ${d.h1.fontSize})`);
    check(d.h1.approxLines >= 1.8 && d.h1.approxLines <= 2.2, `Hero card H1 fits tight 2-line layout (lines: ${d.h1.approxLines})`);
    check(d.buttons.length === 2, 'Two CTA buttons present inside hero card');
    if (d.buttons.length === 2) {
      const [b1, b2] = d.buttons;
      check(Math.abs(b1.rect.top - b2.rect.top) <= 2, `CTA buttons sit side by side cleanly (${b1.rect.top} vs ${b2.rect.top})`);
      const actualGap = +(b2.rect.left - b1.rect.right).toFixed(1);
      check(actualGap >= 7 && actualGap <= 9, `Gap between CTA buttons is ~8px (actual: ${actualGap}px)`);
      check(b1.spanLines === 1 && b2.spanLines === 1, `Both CTA labels stay single-line without wrapping (lines: ${b1.spanLines}, ${b2.spanLines})`);
      check(b2.rect.right <= d.card.rect.right - 14, `Right button fits comfortably inside card (${b2.rect.right.toFixed(1)} <= ${(d.card.rect.right - 14).toFixed(1)})`);
    }

    const d1024 = results['desktop-1024x768'];
    check(!d1024.overflow, 'Desktop 1024x768 has zero horizontal overflow');
    check(d1024.header.outerHeight >= 58 && d1024.header.outerHeight <= 62, `1024px header height ~60px (actual: ${d1024.header.outerHeight}px)`);
    if (d1024.buttons.length === 2) {
      check(Math.abs(d1024.buttons[0].rect.top - d1024.buttons[1].rect.top) <= 2, '1024px CTA buttons remain side by side inside ~420px card');
    }

    const m390 = results['mobile-390x844'];
    check(!m390.overflow, `Mobile 390x844 has zero horizontal scrolling (${m390.scrollWidth}/${m390.clientWidth})`);
    check(m390.hero.startsImmediatelyBelowHeader, `Mobile hero starts directly beneath sticky header (headerBottom=${m390.header.bottom}, heroTop=${m390.hero.top})`);
    check(m390.mobileMenuRect && m390.mobileMenuRect.height >= 44 && m390.logo.rect.right < m390.mobileMenuRect.left, 'Mobile logo and menu button do not overlap');
    if (m390.buttons.length === 2) {
      const [b1, b2] = m390.buttons;
      check(b1.rect.bottom <= b2.rect.top + 1 || b1.rect.right < b2.rect.left, 'Mobile CTA buttons wrap naturally without overlap');
      check(b1.rect.height >= 44 && b2.rect.height >= 44, `Mobile CTA touch targets >= 44px (${b1.rect.height}px, ${b2.rect.height}px)`);
    }

    check(consoleErrors.length === 0, `Zero console errors (${consoleErrors.length})`, consoleErrors.join('; '));
    check(failedReqs.length === 0, `Zero failed HTTP requests (${failedReqs.length})`, failedReqs.join('; '));

    // Confirm new Great Wall Water Reflections image loads and old banner assets are never requested
    check(
      (d.hero.currentSrc?.includes('hero-great-wall-water-1440') || d.hero.currentSrc?.includes('hero-great-wall-water-1961')) && d.hero.naturalWidth >= 1366,
      `Desktop 1366x642 loads high-res new hero banner (${d.hero.currentSrc}, rendered ${d.hero.naturalWidth}x${d.hero.naturalHeight})`
    );
    check(
      m390.hero.currentSrc?.includes('hero-great-wall-water-') && m390.hero.naturalWidth >= 390,
      `Mobile 390x844 loads responsive new hero banner (${m390.hero.currentSrc}, rendered ${m390.hero.naturalWidth}x${m390.hero.naturalHeight})`
    );
    const oldBannerReqs = requestedUrls.filter((u) => /hero-sunny-collage|hero-visa-convention/i.test(u));
    check(oldBannerReqs.length === 0, `Old banner is never requested (${oldBannerReqs.length})`, oldBannerReqs.join(', '));
    check(d.hero.bgEndsAtHeroBoundary && m390.hero.bgEndsAtHeroBoundary, 'Hero background ends cleanly at hero section boundary on desktop and mobile');

    // Confirm both hero CTA buttons are visibly clickable on desktop (1366x642) & mobile (390x844)
    await page.setViewport({ width: 1366, height: 642 });
    await page.goto(`http://localhost:${PORT}/`, { waitUntil: 'networkidle0' });
    const secondaryTarget = await page.evaluate(() => {
      const btn2 = document.querySelector('.hero-with-banner a[href="#services"]');
      const r = btn2.getBoundingClientRect();
      const topEl = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
      return Boolean(btn2 && topEl && (topEl === btn2 || btn2.contains(topEl)));
    });
    check(secondaryTarget, 'Desktop Explore Services CTA is unobstructed and clickable');
    await Promise.all([
      page.waitForNavigation({ waitUntil: 'networkidle0' }),
      page.click('.hero-with-banner a[href="/study-abroad/"]'),
    ]);
    check(page.url().endsWith('/study-abroad/'), 'Desktop Explore Study Abroad CTA navigates cleanly to /study-abroad/');

    await page.setViewport({ width: 390, height: 844 });
    await page.goto(`http://localhost:${PORT}/`, { waitUntil: 'networkidle0' });
    await Promise.all([
      page.waitForNavigation({ waitUntil: 'networkidle0' }),
      page.click('.hero-with-banner a[href="/study-abroad/"]'),
    ]);
    check(page.url().endsWith('/study-abroad/'), 'Mobile Explore Study Abroad CTA navigates cleanly to /study-abroad/');

    // Also verify inner page header-to-content gap below sticky header at 1366 & 390
    for (const vp of [{ name: 'desktop-inner', w: 1366, h: 642 }, { name: 'mobile-inner', w: 390, h: 844 }]) {
      await page.setViewport({ width: vp.w, height: vp.h });
      await page.goto(`http://localhost:${PORT}/study-abroad/`, { waitUntil: 'networkidle0' });
      const innerGap = await page.evaluate(() => {
        const hdr = document.querySelector('header')?.getBoundingClientRect();
        const crumb = document.querySelector('.page-header-gap nav')?.getBoundingClientRect();
        return {
          overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
          gap: hdr && crumb ? Math.round(crumb.top - hdr.bottom) : null,
        };
      });
      const min = vp.w >= 1024 ? 24 : 16;
      const max = vp.w >= 1024 ? 32 : 20;
      check(!innerGap.overflow, `${vp.name} /study-abroad/ has zero horizontal overflow`);
      check(innerGap.gap >= min && innerGap.gap <= max, `${vp.name} /study-abroad/ header-to-content gap ${innerGap.gap}px in [${min}, ${max}]`);
    }
  }
} finally {
  await browser.close();
  server.close();
}

if (mode === 'after' && failed > 0) {
  process.exit(1);
}
