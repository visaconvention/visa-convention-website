/**
 * tests/verify-success-stories-redesign-and-flags.js
 *
 * Comprehensive QA verification for /success-stories/:
 * 1. Removal of university case-study grid (#stories-section, University of Manchester / UBC / TSMU)
 * 2. Exact 16 client reviews in preserved order with correct country flags inside badges
 * 3. First-visit guidance line, one accessible full-header trigger button, preview hide/restore
 * 4. Hover tint (~150ms), expand reveal (~200ms), open tint/border, chevron rotation, rapid-click safety
 * 5. Filter counts, active pressed state, focus retention, collapse reset, All restoration
 * 6. Keyboard operation (Tab, Enter, Space) and prefers-reduced-motion: reduce
 * 7. Responsive checks at 360px, 768px, 1280px & homepage carousel preservation
 */

import puppeteer from 'puppeteer-core';
import http from 'http';
import fs from 'fs';
import path from 'path';

const DIST = path.resolve('dist');
const EDGE_PATH = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const ARTIFACTS_ROOT =
  'C:\\Users\\ACER\\.gemini\\antigravity\\brain\\7ca130ef-5e70-4578-88a2-0879acc42caa';
const PORT = 4425;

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
  { author: 'Manmeet Kaur', destination: 'Canada', flagCode: 'CA' },
  { author: 'Inderjeet Singh', destination: 'South Korea', flagCode: 'KR' },
  { author: 'Alok', destination: 'United Kingdom', flagCode: 'GB' },
  { author: 'Johnson', destination: 'Norway', flagCode: 'NO' },
  { author: 'Harpal Singh', destination: 'Latvia', flagCode: 'LV' },
  { author: 'Jaspreet', destination: 'Italy', flagCode: 'IT' },
  { author: 'Neeraj', destination: 'Australia', flagCode: 'AU' },
  { author: 'Deepshikha', destination: 'Germany', flagCode: 'DE' },
  { author: 'Raj', destination: 'Canada', flagCode: 'CA' },
  { author: 'Dharampreet', destination: 'Singapore', flagCode: 'SG' },
  { author: 'Paramjeet Kaur', destination: 'Germany', flagCode: 'DE' },
  { author: 'Sumit', destination: 'Singapore', flagCode: 'SG' },
  { author: 'Akshay Kumar', destination: 'Lithuania', flagCode: 'LT' },
  { author: 'Aarush', destination: 'Dubai, UAE', flagCode: 'AE' },
  { author: 'Archna', destination: 'Latvia', flagCode: 'LV' },
  { author: 'Abhijeet Singh', destination: 'Portugal', flagCode: 'PT' },
];

function startStaticServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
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

async function run() {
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
    // 1. Structure, University Case-Study Removal, Flags & Order (1280px)
    // =========================================================================
    console.log('\n[1/5] Verifying removed case-study grid, flags & initial state at 1280px...');
    await page.setViewport({ width: 1280, height: 900 });
    await page.goto(`http://127.0.0.1:${PORT}/success-stories/`, { waitUntil: 'networkidle0' });

    const domAudit = await page.evaluate(() => {
      const bodyText = document.body.innerText;
      const sections = Array.from(document.querySelectorAll('main section'));
      const guidanceEl = document.getElementById('client-reviews-guidance');
      const guidanceStyle = guidanceEl ? getComputedStyle(guidanceEl) : null;
      const items = Array.from(document.querySelectorAll('.client-review-item')).map((li) => {
        const trigger = li.querySelector('.review-accordion-trigger');
        const badge = li.querySelector('.review-destination');
        const img = li.querySelector('.review-destination-flag');
        const destName = li.querySelector('.review-destination-name');
        const preview = li.querySelector('.review-preview');
        const chevron = li.querySelector('.review-accordion-chevron');
        const panel = li.querySelector('.review-accordion-panel');
        const badgeRect = badge ? badge.getBoundingClientRect() : null;
        const chevronRect = chevron ? chevron.getBoundingClientRect() : null;
        const imgBeforeText =
          img && destName
            ? Boolean(img.compareDocumentPosition(destName) & Node.DOCUMENT_POSITION_FOLLOWING)
            : false;
        const csItem = getComputedStyle(li);
        return {
          author: li.querySelector('.review-author')?.textContent?.trim(),
          destination: destName?.textContent?.trim(),
          flagSrc: img?.getAttribute('src'),
          flagAlt: img?.getAttribute('alt'),
          flagAriaHidden: img?.getAttribute('aria-hidden'),
          flagWidth: img?.getAttribute('width'),
          flagHeight: img?.getAttribute('height'),
          flagComplete: img ? img.complete && img.naturalWidth > 0 : false,
          imgBeforeText,
          badgeHeight: badgeRect ? Math.round(badgeRect.height) : 0,
          chevronOverlap:
            badgeRect && chevronRect ? badgeRect.right > chevronRect.left - 2 : false,
          hasHometownEl: Boolean(li.querySelector('.review-hometown')),
          ariaExpanded: trigger?.getAttribute('aria-expanded'),
          panelHidden: panel ? panel.hasAttribute('hidden') : false,
          previewVisible: preview ? !preview.hasAttribute('hidden') && preview.getBoundingClientRect().height > 0 : false,
          itemTransitionDuration: csItem.transitionDuration,
        };
      });
      return {
        hasLegacyStoriesSection: Boolean(document.getElementById('stories-section')),
        hasStoryCards: document.querySelectorAll('.story-card').length > 0,
        hasStoryFilters: Boolean(document.getElementById('story-filter-container')),
        hasManchester: bodyText.includes('University of Manchester'),
        hasUBC: bodyText.includes('University of British Columbia'),
        hasTSMU: bodyText.includes('Tashkent State Medical University'),
        hasDocCaseStudiesHeading: bodyText.includes('Documented Case Studies'),
        sectionCount: sections.length,
        guidanceText: guidanceEl?.textContent?.trim(),
        guidanceVisible: guidanceStyle ? guidanceStyle.display !== 'none' : false,
        items,
      };
    });

    check(
      'University case-study grid, cards, controls & references completely removed',
      !domAudit.hasLegacyStoriesSection &&
        !domAudit.hasStoryCards &&
        !domAudit.hasStoryFilters &&
        !domAudit.hasManchester &&
        !domAudit.hasUBC &&
        !domAudit.hasTSMU &&
        !domAudit.hasDocCaseStudiesHeading &&
        domAudit.sectionCount === 3,
      `sections=${domAudit.sectionCount}`,
    );
    check(
      'Guidance line "Select a review to read the full story." is visible',
      domAudit.guidanceText === 'Select a review to read the full story.' && domAudit.guidanceVisible,
    );
    check('All 16 reviewers appear once each in preserved order with exact flags', domAudit.items.length === 16);

    const seen = new Set();
    let flagErrors = 0;
    domAudit.items.forEach((it, idx) => {
      const exp = EXPECTED_REVIEWS[idx];
      seen.add(it.author);
      const expectedSrc = `/assets/flags/${exp.flagCode.toLowerCase()}.svg`;
      const ok =
        it.author === exp.author &&
        it.destination === exp.destination &&
        it.flagSrc === expectedSrc &&
        it.flagComplete &&
        it.imgBeforeText &&
        it.flagAlt === '' &&
        it.flagAriaHidden === 'true' &&
        it.flagWidth === '16' &&
        it.flagHeight === '12' &&
        !it.chevronOverlap &&
        it.ariaExpanded === 'false' &&
        it.panelHidden &&
        it.previewVisible;
      if (!ok) {
        flagErrors++;
        console.error(`    Mismatch row ${idx + 1}:`, it);
      }
    });
    check('Zero flag/order/initial-collapse mismatches across all 16 items', flagErrors === 0 && seen.size === 16);

    const alokItem = domAudit.items.find((i) => i.author === 'Alok');
    const aarushItem = domAudit.items.find((i) => i.author === 'Aarush');
    check('Alok renders GB flag (/assets/flags/gb.svg) with United Kingdom', alokItem?.flagSrc === '/assets/flags/gb.svg' && alokItem?.destination === 'United Kingdom');
    check('Aarush renders AE flag (/assets/flags/ae.svg) with Dubai, UAE', aarushItem?.flagSrc === '/assets/flags/ae.svg' && aarushItem?.destination === 'Dubai, UAE');

    // Hover test (desktop mouseover) + rapid click safety test
    await page.hover('[data-review-id="review-manmeet-kaur-canada"] .review-accordion-trigger');
    await new Promise((r) => setTimeout(r, 170));
    const hoverBg = await page.evaluate(() =>
      getComputedStyle(document.querySelector('[data-review-id="review-manmeet-kaur-canada"]')).backgroundColor,
    );
    check('Hovering row applies light brand background tint', hoverBg !== 'rgb(255, 255, 255)', hoverBg);

    // Rapid clicks test across multiple rows (20ms apart)
    await page.click('[data-review-id="review-manmeet-kaur-canada"] .review-accordion-trigger');
    await new Promise((r) => setTimeout(r, 20));
    await page.click('[data-review-id="review-sumit-singapore"] .review-accordion-trigger');
    await new Promise((r) => setTimeout(r, 20));
    await page.click('[data-review-id="review-akshay-kumar-lithuania"] .review-accordion-trigger');
    await new Promise((r) => setTimeout(r, 260));
    const rapidResult = await page.evaluate(() => {
      const expanded = Array.from(document.querySelectorAll('.client-review-item[data-expanded="true"]')).map((el) =>
        el.getAttribute('data-review-id'),
      );
      const akshayPanel = document.getElementById('client-review-panel-review-akshay-kumar-lithuania');
      const akshayQuote = akshayPanel?.querySelector('blockquote');
      return {
        expanded,
        panelHeight: akshayPanel ? Math.round(akshayPanel.getBoundingClientRect().height) : 0,
        quoteVisible:
          akshayQuote && akshayQuote.scrollHeight <= akshayQuote.clientHeight + 2 && getComputedStyle(akshayPanel).opacity === '1',
      };
    });
    check(
      'Rapid clicks settle on latest selection cleanly with full height and zero clipped text',
      JSON.stringify(rapidResult.expanded) === JSON.stringify(['review-akshay-kumar-lithuania']) &&
        rapidResult.panelHeight > 40 &&
        rapidResult.quoteVisible,
      JSON.stringify(rapidResult),
    );
    // Reset open row for clean viewport checks
    await page.click('[data-review-id="review-akshay-kumar-lithuania"] .review-accordion-trigger');
    await new Promise((r) => setTimeout(r, 100));

    // =========================================================================
    // 2. Viewport Checks (360px, 768px, 1280px): Name -> Akshay -> Close
    // =========================================================================
    for (const vp of [
      { width: 360, height: 800 },
      { width: 768, height: 1024 },
      { width: 1280, height: 900 },
    ]) {
      console.log(`\n[2/5 @ ${vp.width}px] Testing guidance, open-by-name -> Akshay -> close & screenshots...`);
      await page.setViewport({ width: vp.width, height: vp.height });
      await page.goto(`http://127.0.0.1:${PORT}/success-stories/`, { waitUntil: 'networkidle0' });

      const topSpacingAndGuidance = await page.evaluate(() => ({
        overflow: document.documentElement.scrollWidth > window.innerWidth,
        guidanceVisible:
          getComputedStyle(document.getElementById('client-reviews-guidance')).display !== 'none' &&
          document.getElementById('client-reviews-guidance').getBoundingClientRect().height > 0,
      }));
      check(`@${vp.width}px: zero overflow & guidance visible`, !topSpacingAndGuidance.overflow && topSpacingAndGuidance.guidanceVisible);

      await page.screenshot({
        path: path.join(ARTIFACTS_ROOT, `outcomes-v2-top-${vp.width}px.png`),
        fullPage: false,
      });

      // Open Manmeet Kaur by clicking her name directly
      await page.click('[data-review-id="review-manmeet-kaur-canada"] .review-author');
      await new Promise((r) => setTimeout(r, 240));
      const manmeetOpen = await page.evaluate(() => {
        const item = document.querySelector('[data-review-id="review-manmeet-kaur-canada"]');
        const preview = item.querySelector('.review-preview');
        const trigger = item.querySelector('.review-accordion-trigger');
        return {
          expanded: trigger.getAttribute('aria-expanded') === 'true',
          previewHidden: preview.hasAttribute('hidden'),
        };
      });
      check(`@${vp.width}px: clicking name opens Manmeet Kaur and hides preview`, manmeetOpen.expanded && manmeetOpen.previewHidden);

      // Switch directly to Akshay Kumar (longest review) by clicking preview text
      await page.click('[data-review-id="review-akshay-kumar-lithuania"] .review-preview');
      await new Promise((r) => setTimeout(r, 250));
      const akshayOpen = await page.evaluate(() => {
        const man = document.querySelector('[data-review-id="review-manmeet-kaur-canada"]');
        const aks = document.querySelector('[data-review-id="review-akshay-kumar-lithuania"]');
        const aksPanel = aks.querySelector('.review-accordion-panel');
        const aksQuote = aksPanel.querySelector('blockquote');
        const aksBadge = aks.querySelector('.review-destination').getBoundingClientRect();
        const aksChevron = aks.querySelector('.review-accordion-chevron').getBoundingClientRect();
        const aksMeta = aks.querySelector('.review-meta').getBoundingClientRect();
        return {
          manClosed: man.querySelector('.review-accordion-trigger').getAttribute('aria-expanded') === 'false',
          manPreviewRestored: !man.querySelector('.review-preview').hasAttribute('hidden'),
          aksExpanded: aks.querySelector('.review-accordion-trigger').getAttribute('aria-expanded') === 'true',
          aksPreviewHidden: aks.querySelector('.review-preview').hasAttribute('hidden'),
          chevronRotated: aks.querySelector('.review-accordion-chevron').classList.contains('rotate-180'),
          finalSentencePresent: aksQuote.textContent.includes('I would definitely recommend Visa Convention to students planning to study abroad.'),
          noClip: aksQuote.scrollHeight <= aksQuote.clientHeight + 2,
          clearOfChevron: aksBadge.right <= aksChevron.left + 1 && aksMeta.right <= aksChevron.left + 1,
        };
      });
      check(
        `@${vp.width}px: switching to Akshay closes Manmeet, reveals full quote cleanly, badge & chevron stay clear`,
        akshayOpen.manClosed &&
          akshayOpen.manPreviewRestored &&
          akshayOpen.aksExpanded &&
          akshayOpen.aksPreviewHidden &&
          akshayOpen.chevronRotated &&
          akshayOpen.finalSentencePresent &&
          akshayOpen.noClip &&
          akshayOpen.clearOfChevron,
        JSON.stringify(akshayOpen),
      );

      await page.evaluate(() => {
        document
          .querySelector('[data-review-id="review-akshay-kumar-lithuania"]')
          ?.scrollIntoView({ behavior: 'instant', block: 'center' });
      });
      await page.screenshot({
        path: path.join(ARTIFACTS_ROOT, `outcomes-v2-akshay-${vp.width}px.png`),
        fullPage: false,
      });

      // Close Akshay again and confirm preview returns
      await page.click('[data-review-id="review-akshay-kumar-lithuania"] .review-accordion-trigger');
      await new Promise((r) => setTimeout(r, 120));
      const akshayClosed = await page.evaluate(() => {
        const aks = document.querySelector('[data-review-id="review-akshay-kumar-lithuania"]');
        return (
          aks.querySelector('.review-accordion-trigger').getAttribute('aria-expanded') === 'false' &&
          !aks.querySelector('.review-preview').hasAttribute('hidden') &&
          aks.querySelector('.review-accordion-panel').hasAttribute('hidden')
        );
      });
      check(`@${vp.width}px: closing Akshay restores 1-line preview`, akshayClosed);
    }

    // =========================================================================
    // 3. Filter Verification While Review Open (Study, Tourist, All)
    // =========================================================================
    console.log('\n[3/5] Verifying filter interaction while open, focus retention & collapse reset...');
    await page.setViewport({ width: 1280, height: 900 });
    await page.goto(`http://127.0.0.1:${PORT}/success-stories/`, { waitUntil: 'networkidle0' });

    await page.click('[data-review-id="review-akshay-kumar-lithuania"] .review-accordion-trigger');
    await new Promise((r) => setTimeout(r, 220));
    await page.click('button[data-filter="study"]');
    await new Promise((r) => setTimeout(r, 200));

    const studyFilterState = await page.evaluate(() => ({
      activeFilter: document.activeElement?.getAttribute('data-filter'),
      pressed: document.querySelector('button[data-filter="study"]')?.getAttribute('aria-pressed'),
      countText: document.getElementById('client-reviews-result-count')?.textContent?.trim(),
      visibleCount: document.querySelectorAll('.client-review-item:not([hidden])').length,
      expandedCount: document.querySelectorAll('.client-review-item[data-expanded="true"]').length,
    }));
    check(
      'Study visas filter updates count (9), keeps focus & aria-pressed, collapses open review',
      studyFilterState.activeFilter === 'study' &&
        studyFilterState.pressed === 'true' &&
        studyFilterState.countText === 'Showing 9 study visa reviews' &&
        studyFilterState.visibleCount === 9 &&
        studyFilterState.expandedCount === 0,
      JSON.stringify(studyFilterState),
    );

    await page.click('button[data-filter="tourist"]');
    await new Promise((r) => setTimeout(r, 200));
    const touristFilterState = await page.evaluate(() => ({
      activeFilter: document.activeElement?.getAttribute('data-filter'),
      countText: document.getElementById('client-reviews-result-count')?.textContent?.trim(),
      visibleCount: document.querySelectorAll('.client-review-item:not([hidden])').length,
    }));
    check(
      'Tourist visas filter shows 6 reviews & keeps focus',
      touristFilterState.activeFilter === 'tourist' &&
        touristFilterState.countText === 'Showing 6 tourist visa reviews' &&
        touristFilterState.visibleCount === 6,
    );

    await page.click('button[data-filter="all"]');
    await new Promise((r) => setTimeout(r, 200));
    const allFilterState = await page.evaluate(() => ({
      activeFilter: document.activeElement?.getAttribute('data-filter'),
      countText: document.getElementById('client-reviews-result-count')?.textContent?.trim(),
      visibleCount: document.querySelectorAll('.client-review-item:not([hidden])').length,
    }));
    check(
      'All filter restores all 16 reviews & keeps focus',
      allFilterState.activeFilter === 'all' &&
        allFilterState.countText === 'Showing 16 reviews' &&
        allFilterState.visibleCount === 16,
    );

    // =========================================================================
    // 4. Keyboard Activation & prefers-reduced-motion: reduce
    // =========================================================================
    console.log('\n[4/5] Verifying keyboard (Tab/Enter/Space) & prefers-reduced-motion: reduce...');
    await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
    await page.reload({ waitUntil: 'networkidle0' });

    const reducedCss = await page.evaluate(() => {
      const item = document.querySelector('.client-review-item');
      const panel = document.querySelector('.review-accordion-panel');
      return {
        prefersReduced: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
        itemTransition: getComputedStyle(item).transitionDuration,
        panelTransition: getComputedStyle(panel).transitionDuration,
      };
    });
    check(
      'Reduced motion disables animation/transition durations immediately',
      reducedCss.prefersReduced &&
        parseFloat(reducedCss.itemTransition) <= 0.01 &&
        parseFloat(reducedCss.panelTransition) <= 0.01,
      JSON.stringify(reducedCss),
    );

    // Focus filter button, press Enter on Study visas filter via keyboard
    await page.focus('button[data-filter="study"]');
    await page.keyboard.press('Enter');
    const kbFilter = await page.evaluate(() => ({
      activeFilter: document.activeElement?.getAttribute('data-filter'),
      countText: document.getElementById('client-reviews-result-count')?.textContent?.trim(),
    }));
    check('Keyboard Enter switches filter under reduced motion', kbFilter.activeFilter === 'study' && kbFilter.countText === 'Showing 9 study visa reviews');

    await page.focus('button[data-filter="all"]');
    await page.keyboard.press('Enter');

    // Tab to first review trigger & toggle via Enter / Space
    await page.focus('#client-review-trigger-review-manmeet-kaur-canada');
    const focusVisual = await page.evaluate(() => {
      const el = document.activeElement;
      const st = getComputedStyle(el);
      return {
        id: el?.id,
        matchesFocusVisible: el?.matches(':focus-visible'),
        outlineStyle: st.outlineStyle,
        outlineWidth: st.outlineWidth,
      };
    });
    await page.keyboard.press('Enter');
    const openReduced = await page.evaluate(() => ({
      expanded: document
        .getElementById('client-review-trigger-review-manmeet-kaur-canada')
        ?.getAttribute('aria-expanded'),
      dataExpanded: document
        .querySelector('[data-review-id="review-manmeet-kaur-canada"]')
        ?.getAttribute('data-expanded'),
    }));
    await page.keyboard.press('Space');
    const closedReduced = await page.evaluate(() => ({
      expanded: document
        .getElementById('client-review-trigger-review-manmeet-kaur-canada')
        ?.getAttribute('aria-expanded'),
      previewVisible: !document
        .querySelector('[data-review-id="review-manmeet-kaur-canada"] .review-preview')
        ?.hasAttribute('hidden'),
    }));
    check(
      'Keyboard focus ring visible and Enter opens / Space closes under reduced motion',
      focusVisual.matchesFocusVisible &&
        focusVisual.outlineStyle !== 'none' &&
        openReduced.expanded === 'true' &&
        openReduced.dataExpanded === 'true' &&
        closedReduced.expanded === 'false' &&
        closedReduced.previewVisible,
      JSON.stringify({ focusVisual, openReduced, closedReduced }),
    );

    // =========================================================================
    // 5. Homepage Carousel Regression Check
    // =========================================================================
    console.log('\n[5/5] Verifying homepage carousel retains existing behavior...');
    await page.emulateMediaFeatures([]);
    await page.goto(`http://127.0.0.1:${PORT}/`, { waitUntil: 'networkidle0' });
    const homeStats = await page.evaluate(() => {
      const authors = Array.from(
        document.querySelectorAll('#marquee-group-primary .review-card > div.border-t span.font-bold'),
      ).map((el) => el.textContent?.trim());
      const badgeHref = document
        .querySelector('#marquee-group-primary')
        ?.closest('section')
        ?.querySelector('a[href="/success-stories/"]')
        ?.textContent?.trim();
      return { authors, badgeHref };
    });
    check(
      'Homepage retains all 6 reviews & All Case Studies (6) link intact',
      homeStats.authors.length === 6 &&
        JSON.stringify(homeStats.authors) ===
          JSON.stringify([
            'Paramjeet Kaur',
            'Sumit',
            'Akshay Kumar',
            'Aarush',
            'Archna',
            'Abhijeet Singh',
          ]) &&
        homeStats.badgeHref?.includes('All Case Studies (6)'),
      JSON.stringify(homeStats),
    );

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
