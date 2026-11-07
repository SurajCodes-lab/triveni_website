import fs from 'node:fs';
import path from 'node:path';
import puppeteer from 'puppeteer-core';

const phase = process.argv[2] || 'phase5';
const origin = process.env.AUDIT_ORIGIN || 'http://127.0.0.1:3156';
const out = `docs/week56/${phase}-screenshots`;
fs.mkdirSync(out, { recursive: true });
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
const rows = [];
const routes = ['/blog/10-best-travel-destinations-north-india-2026', '/blog/innova-crysta-outstation-fare-2026',
    '/blog/lucknow-ayodhya-darshan-cab-day-plan', '/chardham-yatra/rishikesh-to-do-dham-yatra-by-car',
    '/trip-cost/agra-to-delhi', '/places-to-visit-near-agra', '/wedding/cars/bmw-wedding-car'];
if (/^phase(6|7|8|9|10)$/.test(phase)) routes.push('/tours-with-guide/agra-school-trip-with-guide-bus', '/tours-with-guide/golden-triangle-tour-with-french-speaking-guide');
// The homepage, the two category hubs and the fare calculator are navigation
// pages and carry no answer block by design, so they are not checked here:
// this check requires one on every route it visits.
if (/^phase1[1234]$/.test(phase)) routes.push('/cab-service/agra', '/cab-service-near-me');
// Phase 14 touched the corridor pages, the guided tours and the three
// group-hire families, plus the toll structured data.
if (/^phase14$/.test(phase)) routes.push('/delhi-to-agra', '/tours-with-guide/agra-2-day-tour-with-guide-tempo', '/tempo-traveller/agra', '/maharaja-tempo-traveller/agra', '/force-urbania/agra', '/toll-cost/agra-to-delhi');
// Phase 13 touched these seven templates: corridor, how-to-reach, best-time,
// packages, religious tours, bus routes and the station pages.
if (/^phase13$/.test(phase)) routes.push('/delhi-to-agra', '/how-to-reach-agra', '/best-time-to-visit/agra', '/bus-routes/delhi-to-agra', '/agra-cantt-station-taxi', '/agra-in-2-days-itinerary');
if (/^phase1[01]$/.test(phase)) routes.push('/wedding/agra', '/toll-cost/delhi-to-haridwar', '/contact', '/corporate-transportation-service/agra/banks-financial');
if (/^phase(8|9|10)$/.test(phase)) routes.push('/agra-food-tour', '/shimla-vs-manali', '/sedan-cab-on-rent', '/school-trip-bus-rental', '/christmas-new-year-cab-packages', '/force-urbania-vs-tempo-traveller', '/char-dham-yatra-by-tempo-traveller', '/places-to-visit-near-agra', '/same-day-jaipur-tour-from-delhi');
if (/^phase(7|8|9|10)$/.test(phase)) routes.push('/local-taxi/agra', '/outstation-cabs/ahmedabad', '/sightseeing/agra-etmad-mehtab-bagh-tour', '/corporate-transportation-service/agra/banks-financial', '/event-transportation-service/concert-festival-transport/agra', '/distance/delhi-to-agra', '/travel-by-car/delhi-to-agra', '/round-trip/agra-to-jaipur', '/one-way-cab/agra-to-delhi');
try {
  for (const route of routes) {
    const page = await browser.newPage();
    await page.setViewport({ width: 360, height: 800, deviceScaleFactor: 1 });
    // An audit must measure the page the server sends, not one the browser
    // kept. Without this a repeat run returns 304 and the status gate fails
    // on a page that is perfectly healthy.
    await page.setCacheEnabled(false);
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.setRequestInterception(true);
    page.on('request', request => /googletagmanager|google-analytics|facebook\.com\/tr|doubleclick/.test(request.url()) ? request.abort() : request.continue());
    const response = await page.goto(origin + route, { waitUntil: 'networkidle2', timeout: 45000 });
    const status = response?.status() ?? await page.evaluate(async () => (await fetch(location.href, { method: 'HEAD' })).status);
    const stats = await page.evaluate(() => {
      const h1 = document.querySelector('h1');
      const answers = [...document.querySelectorAll('.direct-answer, .speakable-answer, .speakable-lead, [data-snippet-type="direct-answer"]')].filter(el => el.getBoundingClientRect().height > 0);
      return { title: document.title, h1: h1?.innerText, h1Top: Math.round(h1?.getBoundingClientRect().top || 0),
        width: innerWidth, scrollWidth: document.documentElement.scrollWidth, visibleAnswers: answers.length,
        firstAnswerWords: answers[0]?.innerText.trim().split(/\s+/).length || 0 };
    });
    const screenshot = path.join(out, route.replace(/\W+/g, '-').replace(/^-/, '') + '.png');
    await page.screenshot({ path: screenshot, fullPage: false });
    rows.push({ route, status, ...stats, errors, screenshot });
    await page.close();
  }
} finally { await browser.close(); }
fs.writeFileSync(`docs/week56/${phase}-mobile-check.json`, JSON.stringify({ buildId: fs.readFileSync('.next/BUILD_ID', 'utf8').trim(), rows }, null, 2));
for (const row of rows) console.log(JSON.stringify({ route: row.route, status: row.status, h1Top: row.h1Top, overflow: row.scrollWidth - row.width, answers: row.visibleAnswers, errors: row.errors }));
if (rows.some(row => row.status !== 200 || row.errors.length || row.scrollWidth > row.width + 1 || !row.h1 || !row.visibleAnswers)) process.exitCode = 1;
