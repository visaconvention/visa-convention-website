/**
 * tests/verify-flight-booking-choices.js
 *
 * Verifies /services/flight-booking/ hub flow:
 * 1. Homepage "Flight Booking" link -> /services/flight-booking/
 * 2. Form and empty form wrapper removed cleanly (zero leftover blank space)
 * 3. Two equal-prominence button links: Dummy Tickets & Confirmed Tickets
 * 4. Side-by-side layout at desktop/tablet (1280px, 768px) & stacked layout on narrow mobile (360px)
 * 5. Full journey: Home -> Flight Booking -> Dummy Tickets (refresh OK) -> Back -> Confirmed Tickets (refresh OK)
 * 6. Keyboard Tab focus visibility & Enter activation for both links
 */

import puppeteer from 'puppeteer-core';
import http from 'http';
import fs from 'fs';
import path from 'path';

const DIST = path.resolve('dist');
const EDGE_PATH = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const ARTIFACTS_ROOT =
  'C:\\Users\\ACER\\.gemini\\antigravity\\brain\\7ca130ef-5e70-4578-88a2-0879acc42caa';
const PORT = 4432;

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
    // 1. Homepage -> Flight Booking Navigation & DOM Audit (Desktop 1280px)
    // =========================================================================
    console.log('\n[1/4] Starting from Homepage -> clicking Flight Booking link...');
    await page.setViewport({ width: 1280, height: 900 });
    await page.goto(`http://127.0.0.1:${PORT}/`, { waitUntil: 'networkidle0' });

    const homeFlightHref = await page.evaluate(() => {
      const links = Array.from(document.querySelectorAll('a[href="/services/flight-booking/"]'));
      const cardLink = links.find((a) => a.textContent?.includes('Flight Booking'));
      return cardLink ? cardLink.getAttribute('href') : null;
    });
    check('Homepage "Flight Booking" link targets /services/flight-booking/', homeFlightHref === '/services/flight-booking/');

    await Promise.all([
      page.waitForNavigation({ waitUntil: 'networkidle0' }),
      page.click('section a[href="/services/flight-booking/"]'),
    ]);
    check('Navigated from Homepage to /services/flight-booking/', page.url().endsWith('/services/flight-booking/'), page.url());

    const desktopAudit = await page.evaluate(() => {
      const h1 = document.querySelector('h1')?.textContent?.trim();
      const forms = document.querySelectorAll('form');
      const formWrapper = document.getElementById('flight-enquiry-section');
      const mainSections = document.querySelectorAll('main > section');
      const choices = document.getElementById('flight-booking-choices');
      const links = choices ? Array.from(choices.querySelectorAll('a')) : [];
      const linkMetrics = links.map((a) => {
        const r = a.getBoundingClientRect();
        const s = getComputedStyle(a);
        return {
          text: a.textContent?.trim(),
          href: a.getAttribute('href'),
          width: Math.round(r.width),
          height: Math.round(r.height),
          top: Math.round(r.top),
          left: Math.round(r.left),
          right: Math.round(r.right),
          bg: s.backgroundColor,
          color: s.color,
          fontSize: s.fontSize,
          fontWeight: s.fontWeight,
          radius: s.borderRadius,
        };
      });
      return {
        h1,
        formCount: forms.length,
        hasFormWrapper: Boolean(formWrapper),
        mainSectionCount: mainSections.length,
        overflow: document.documentElement.scrollWidth > window.innerWidth,
        linkMetrics,
      };
    });

    check(
      'Flight Booking heading present and form/wrapper completely removed',
      desktopAudit.h1 === 'Flight Booking & Reservation Assistance' &&
        desktopAudit.formCount === 0 &&
        !desktopAudit.hasFormWrapper &&
        desktopAudit.mainSectionCount === 1,
      `forms=${desktopAudit.formCount}, sections=${desktopAudit.mainSectionCount}`,
    );
    const [dummyBtn, confirmedBtn] = desktopAudit.linkMetrics;
    check(
      'Two choices map cleanly to Dummy Tickets and Confirmed Tickets routes',
      desktopAudit.linkMetrics.length === 2 &&
        dummyBtn?.text === 'Dummy Tickets' &&
        dummyBtn?.href === '/services/dummy-tickets/' &&
        confirmedBtn?.text === 'Confirmed Tickets' &&
        confirmedBtn?.href === '/services/confirmed-flight-tickets/',
      JSON.stringify(desktopAudit.linkMetrics.map((m) => `${m.text}->${m.href}`)),
    );
    check(
      'Equal prominence & side-by-side alignment at 1280px with zero overflow',
      !desktopAudit.overflow &&
        Math.abs(dummyBtn.width - confirmedBtn.width) <= 2 &&
        Math.abs(dummyBtn.height - confirmedBtn.height) <= 1 &&
        dummyBtn.bg === confirmedBtn.bg &&
        dummyBtn.color === confirmedBtn.color &&
        dummyBtn.fontSize === confirmedBtn.fontSize &&
        Math.abs(dummyBtn.top - confirmedBtn.top) <= 2 &&
        confirmedBtn.left > dummyBtn.right,
      `dummy=${dummyBtn.width}x${dummyBtn.height}, confirmed=${confirmedBtn.width}x${confirmedBtn.height}`,
    );

    await page.screenshot({
      path: path.join(ARTIFACTS_ROOT, 'flight-booking-desktop-1280px.png'),
      fullPage: false,
    });

    // =========================================================================
    // 2. Journey: Dummy Tickets -> Direct Refresh -> Back -> Confirmed Tickets -> Direct Refresh
    // =========================================================================
    console.log('\n[2/4] Verifying full journeys & direct refreshes...');
    await Promise.all([
      page.waitForNavigation({ waitUntil: 'networkidle0' }),
      page.click('#flight-booking-choices a[href="/services/dummy-tickets/"]'),
    ]);
    const dummyRes = await page.reload({ waitUntil: 'networkidle0' });
    const dummyPageCheck = await page.evaluate(() => ({
      path: window.location.pathname,
      h1: document.querySelector('h1')?.textContent?.trim(),
      hasForm: document.querySelectorAll('form').length > 0,
    }));
    check(
      'Dummy Tickets opens, survives direct refresh (200), renders heading & keeps form',
      dummyRes?.status() === 200 &&
        dummyPageCheck.path === '/services/dummy-tickets/' &&
        dummyPageCheck.h1 === 'Dummy Flight Ticket & Reservation Assistance' &&
        dummyPageCheck.hasForm,
      JSON.stringify(dummyPageCheck),
    );
    await page.screenshot({
      path: path.join(ARTIFACTS_ROOT, 'flight-dummy-tickets-1280px.png'),
      fullPage: false,
    });

    // Browser Back to Flight Booking
    await page.goBack({ waitUntil: 'networkidle0' });
    check(
      'Browser Back returns cleanly to /services/flight-booking/',
      page.url().endsWith('/services/flight-booking/'),
      page.url(),
    );

    // Click Confirmed Tickets
    await Promise.all([
      page.waitForNavigation({ waitUntil: 'networkidle0' }),
      page.click('#flight-booking-choices a[href="/services/confirmed-flight-tickets/"]'),
    ]);
    const confirmedRes = await page.reload({ waitUntil: 'networkidle0' });
    const confirmedPageCheck = await page.evaluate(() => ({
      path: window.location.pathname,
      h1: document.querySelector('h1')?.textContent?.trim(),
      hasForm: document.querySelectorAll('form').length > 0,
    }));
    check(
      'Confirmed Tickets opens, survives direct refresh (200), renders heading & keeps form',
      confirmedRes?.status() === 200 &&
        confirmedPageCheck.path === '/services/confirmed-flight-tickets/' &&
        confirmedPageCheck.h1 === 'Confirmed Flight Tickets & Booking Assistance' &&
        confirmedPageCheck.hasForm,
      JSON.stringify(confirmedPageCheck),
    );
    await page.screenshot({
      path: path.join(ARTIFACTS_ROOT, 'flight-confirmed-tickets-1280px.png'),
      fullPage: false,
    });

    // =========================================================================
    // 3. Keyboard Focus State & Enter Activation
    // =========================================================================
    console.log('\n[3/4] Testing keyboard focus visibility & Enter activation...');
    await page.goto(`http://127.0.0.1:${PORT}/services/flight-booking/`, { waitUntil: 'networkidle0' });
    await page.focus('#flight-booking-choices a[href="/services/dummy-tickets/"]');
    const kb1 = await page.evaluate(() => {
      const el = document.activeElement;
      const st = getComputedStyle(el);
      return {
        href: el?.getAttribute('href'),
        focusVisible: el?.matches(':focus-visible'),
        outlineStyle: st.outlineStyle,
        outlineWidth: st.outlineWidth,
      };
    });
    check(
      'Dummy Tickets retains visible keyboard focus state',
      kb1.href === '/services/dummy-tickets/' &&
        kb1.focusVisible &&
        kb1.outlineStyle !== 'none' &&
        parseFloat(kb1.outlineWidth) >= 2,
      JSON.stringify(kb1),
    );
    await Promise.all([
      page.waitForNavigation({ waitUntil: 'networkidle0' }),
      page.keyboard.press('Enter'),
    ]);
    check('Keyboard Enter opens Dummy Tickets page', page.url().endsWith('/services/dummy-tickets/'));

    await page.goBack({ waitUntil: 'networkidle0' });
    await page.focus('#flight-booking-choices a[href="/services/dummy-tickets/"]');
    await page.keyboard.press('Tab');
    const kb2 = await page.evaluate(() => {
      const el = document.activeElement;
      const st = getComputedStyle(el);
      return {
        href: el?.getAttribute('href'),
        focusVisible: el?.matches(':focus-visible'),
        outlineStyle: st.outlineStyle,
        outlineWidth: st.outlineWidth,
      };
    });
    check(
      'Tab moves to Confirmed Tickets with visible keyboard focus state',
      kb2.href === '/services/confirmed-flight-tickets/' &&
        kb2.focusVisible &&
        kb2.outlineStyle !== 'none' &&
        parseFloat(kb2.outlineWidth) >= 2,
      JSON.stringify(kb2),
    );
    await Promise.all([
      page.waitForNavigation({ waitUntil: 'networkidle0' }),
      page.keyboard.press('Enter'),
    ]);
    check('Keyboard Enter opens Confirmed Tickets page', page.url().endsWith('/services/confirmed-flight-tickets/'));

    // =========================================================================
    // 4. Tablet (768px Side-by-Side) & Mobile (360px Stacked) Layout Checks
    // =========================================================================
    console.log('\n[4/4] Verifying Tablet (768px) side-by-side & Mobile (360px) stacked layout...');
    await page.setViewport({ width: 768, height: 1024 });
    await page.goto(`http://127.0.0.1:${PORT}/services/flight-booking/`, { waitUntil: 'networkidle0' });
    const tabMetrics = await page.evaluate(() => {
      const [a, b] = Array.from(document.querySelectorAll('#flight-booking-choices a')).map((el) =>
        el.getBoundingClientRect(),
      );
      return {
        overflow: document.documentElement.scrollWidth > window.innerWidth,
        sideBySide: a && b ? Math.abs(a.top - b.top) <= 2 && b.left > a.right : false,
      };
    });
    check('Tablet 768px displays both buttons side by side with zero overflow', !tabMetrics.overflow && tabMetrics.sideBySide);

    await page.setViewport({ width: 360, height: 800 });
    await page.goto(`http://127.0.0.1:${PORT}/services/flight-booking/`, { waitUntil: 'networkidle0' });
    const mobMetrics = await page.evaluate(() => {
      const [a, b] = Array.from(document.querySelectorAll('#flight-booking-choices a')).map((el) =>
        el.getBoundingClientRect(),
      );
      return {
        overflow: document.documentElement.scrollWidth > window.innerWidth,
        stacked: a && b ? b.top > a.bottom && Math.abs(a.left - b.left) <= 2 && Math.abs(a.width - b.width) <= 2 : false,
        height: a ? Math.round(a.height) : 0,
      };
    });
    check(
      'Mobile 360px stacks both equal-width buttons cleanly with zero overflow',
      !mobMetrics.overflow && mobMetrics.stacked && mobMetrics.height >= 44,
      JSON.stringify(mobMetrics),
    );
    await page.screenshot({
      path: path.join(ARTIFACTS_ROOT, 'flight-booking-mobile-360px.png'),
      fullPage: false,
    });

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
