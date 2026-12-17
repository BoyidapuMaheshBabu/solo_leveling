import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';
import { createServer } from 'vite';

const root = fileURLToPath(new URL('..', import.meta.url));
const results = [];

function check(name, condition, detail = '') {
  results.push(`${condition ? 'PASS' : 'FAIL'}  ${name}${detail ? ` — ${detail}` : ''}`);
}

const normalize = (value) => (value ?? '').replace(/\s+/g, ' ').trim();

function browserCandidates() {
  const candidates = [process.env.SMOKE_CHROME_PATH];
  if (process.platform === 'win32') {
    candidates.push(
      'C:/Program Files/Google/Chrome/Application/chrome.exe',
      'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
      'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
      'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    );
  } else if (process.platform === 'darwin') {
    candidates.push(
      '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
      '/Applications/Chromium.app/Contents/MacOS/Chromium',
      '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
    );
  } else {
    candidates.push(
      '/usr/bin/google-chrome',
      '/usr/bin/google-chrome-stable',
      '/usr/bin/chromium',
      '/usr/bin/chromium-browser',
      '/usr/bin/microsoft-edge',
    );
  }
  return candidates.filter((candidate) => candidate && existsSync(candidate));
}

async function launchBrowser() {
  const failures = [];
  for (const executablePath of browserCandidates()) {
    try {
      return await chromium.launch({ executablePath, headless: true });
    } catch (error) {
      failures.push(error instanceof Error ? error.message : String(error));
    }
  }
  for (const channel of ['chrome', 'msedge']) {
    try {
      return await chromium.launch({ channel, headless: true });
    } catch (error) {
      failures.push(error instanceof Error ? error.message : String(error));
    }
  }
  throw new Error(`No Chromium browser could be launched. Set SMOKE_CHROME_PATH.\n${failures.join('\n')}`);
}

function trackErrors(page, errors) {
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  page.on('pageerror', (error) => errors.push(`pageerror: ${error.message}`));
}

let server;
let browser;

try {
  server = await createServer({
    root,
    logLevel: 'error',
    server: { host: '127.0.0.1', port: 0 },
  });
  await server.listen();
  const address = server.httpServer?.address();
  const port = address && typeof address === 'object' ? address.port : null;
  const baseUrl = server.resolvedUrls?.local?.[0] ?? (port ? `http://127.0.0.1:${port}/` : null);
  if (!baseUrl) throw new Error('Vite smoke server did not expose a local URL');

  browser = await launchBrowser();

  /* ====================================================================
     1. Desktop interaction smoke — toggle, not-ready confirm, dock actions
     ==================================================================== */
  {
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 1,
    });
    const page = await context.newPage();
    const errors = [];
    trackErrors(page, errors);

    await page.goto(baseUrl, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(
      () => {
        const rig = document.querySelector('[class*="rigEnter"]');
        return rig && getComputedStyle(rig).opacity === '1' && getComputedStyle(rig).transform === 'none';
      },
      null,
      { timeout: 8000 },
    );

    const quest = page.locator('section[aria-labelledby="quest-title"]');
    const rows = quest.locator('button[role="checkbox"]');
    const confirm = quest.locator(
      'button[aria-label*="Confirm daily quest"], button[aria-label*="already cleared"]',
    );
    const hint = page.locator('#quest-hint');
    const live = page.locator('[role="status"]');
    const pulseNodes = page.locator('[class*="fxLayer"] [class*="pulse"]');
    const resetButton = page.getByRole('button', { name: 'Reset' });
    const readRows = () =>
      rows.evaluateAll((nodes) =>
        nodes.map((node) => ({
          text: node.innerText.replace(/\s+/g, ' ').trim(),
          checked: node.getAttribute('aria-checked'),
          disabled: node.getAttribute('aria-disabled'),
          locked: node.className.includes('rowLocked'),
        })),
      );
    const hintText = async () => normalize(await hint.textContent());
    const liveText = async () => normalize(await live.textContent());
    // Rows live in a parallax panel: pointer moves spring the panel while the
    // click is in flight, so drive toggles through real keyboard activation.
    const toggleRowByKeyboard = async (index) => {
      await rows.nth(index).focus();
      await page.keyboard.press('Space');
      await page.waitForTimeout(60);
    };

    check('smoke: 4 objective rows render', (await rows.count()) === 4);
    let rowState = await readRows();
    check(
      'smoke: initial progress text is exact',
      rowState.map((row) => row.text).join('|') ===
        'Push-ups [0/100]|Sit-ups [0/100]|Squats [0/100]|Running [0/10km]',
      rowState.map((row) => row.text).join(' | '),
    );
    check('smoke: initial hint shows 4 objectives remaining', (await hintText()) === '4 objectives remaining', await hintText());
    check(
      'smoke: confirm is aria-disabled without native disabled on load',
      (await confirm.getAttribute('aria-disabled')) === 'true' &&
        (await confirm.evaluate((element) => element.disabled === false && !element.hasAttribute('disabled'))),
    );
    check('smoke: Reset starts disabled while pristine', await resetButton.isDisabled());

    // aria-disabled keeps the button operable for announcements (and focusable
    // by keyboard). Activate with Enter rather than pointer hit-testing.
    await confirm.focus();
    check('smoke: aria-disabled confirm still accepts focus', await confirm.evaluate((element) => document.activeElement === element));
    await page.keyboard.press('Enter');
    await page.waitForTimeout(80);
    check(
      'smoke: confirm-not-ready announces via live region',
      (await liveText()) === 'Quest not ready. Complete all four objectives first.',
      await liveText(),
    );
    check(
      'smoke: confirm-not-ready keeps aria-disabled and does not claim',
      (await confirm.getAttribute('aria-disabled')) === 'true' &&
        (await hintText()) === '4 objectives remaining',
    );

    await toggleRowByKeyboard(0);
    rowState = await readRows();
    check(
      'smoke: toggling an objective updates its progress text',
      rowState[0].text === 'Push-ups [100/100]' && rowState[0].checked === 'true',
      rowState[0].text,
    );
    check('smoke: toggle updates remaining hint', (await hintText()) === '3 objectives remaining', await hintText());
    check(
      'smoke: toggle announces progress and enables Reset',
      (await liveText()) === 'Push-ups complete. 3 objectives remaining.' && !(await resetButton.isDisabled()),
      await liveText(),
    );

    await toggleRowByKeyboard(0);
    rowState = await readRows();
    check(
      'smoke: untoggling reopens objective and restores hint',
      rowState[0].text === 'Push-ups [0/100]' &&
        (await hintText()) === '4 objectives remaining' &&
        (await liveText()) === 'Push-ups reopened. 4 objectives remaining.',
      rowState[0].text,
    );

    await page.getByRole('button', { name: 'Complete Quest' }).click();
    await page.waitForFunction(
      () => document.querySelector('#quest-hint')?.textContent?.trim() === 'Daily quest cleared',
      null,
      { timeout: 3000 },
    );
    rowState = await readRows();
    check(
      'smoke: Complete Quest fills all counters and claims',
      rowState.map((row) => row.text).join('|') ===
        'Push-ups [100/100]|Sit-ups [100/100]|Squats [100/100]|Running [10/10km]' &&
        (await hintText()) === 'Daily quest cleared',
      rowState.map((row) => row.text).join(' | '),
    );
    check(
      'smoke: Complete Quest locks rows and announces',
      rowState.every((row) => row.checked === 'true' && row.locked && row.disabled === 'true') &&
        (await liveText()) === 'Daily quest completed. Completion pulse triggered.' &&
        (await confirm.getAttribute('aria-disabled')) === 'true' &&
        ((await confirm.getAttribute('aria-label')) ?? '').includes('already cleared'),
      await liveText(),
    );
    check('smoke: Complete Quest mounts completion pulse', (await pulseNodes.count()) > 0);

    await rows.nth(0).focus();
    await page.keyboard.press('Enter');
    await page.waitForTimeout(120);
    rowState = await readRows();
    check(
      'smoke: locked objective ignores toggles after claim',
      rowState[0].checked === 'true' && rowState[0].text === 'Push-ups [100/100]',
      rowState[0].text,
    );

    await page.getByRole('button', { name: 'Complete Quest' }).click();
    await page.waitForTimeout(60);
    check(
      'smoke: Complete Quest replay announces and pulses',
      (await liveText()) === 'Completion pulse replayed.' && (await pulseNodes.count()) > 0,
      await liveText(),
    );
    await page.waitForFunction(
      () =>
        document.querySelectorAll('[class*="fxLayer"] [class*="pulse"]').length === 0 &&
        document.querySelectorAll('[class*="emitter"] [class*="flare"]').length === 0,
      null,
      { timeout: 3500 },
    );
    const cleared = await page.evaluate(() => ({
      pulse: document.querySelectorAll('[class*="fxLayer"] [class*="pulse"]').length,
      flare: document.querySelectorAll('[class*="emitter"] [class*="flare"]').length,
    }));
    check(
      'smoke: pulse and flare DOM clear after animation',
      cleared.pulse === 0 && cleared.flare === 0,
      JSON.stringify(cleared),
    );

    await resetButton.click();
    await page.waitForFunction(
      () => document.querySelector('#quest-hint')?.textContent?.trim() === '4 objectives remaining',
      null,
      { timeout: 3000 },
    );
    rowState = await readRows();
    check(
      'smoke: Reset reopens every objective and unlocks rows',
      rowState.every((row) => row.checked === 'false' && row.disabled === null && !row.locked) &&
        rowState.map((row) => row.text).join('|') ===
          'Push-ups [0/100]|Sit-ups [0/100]|Squats [0/100]|Running [0/10km]' &&
        (await liveText()) === 'Daily quest reset. All objectives reopened.' &&
        (await resetButton.isDisabled()),
      await liveText(),
    );

    // Leave partial progress before Summon to prove entrance replay preserves state.
    await toggleRowByKeyboard(0);
    await page.waitForFunction(
      () => document.querySelector('#quest-hint')?.textContent?.trim() === '3 objectives remaining',
      null,
      { timeout: 3000 },
    );
    await page.getByRole('button', { name: 'Summon' }).click();
    await page.waitForTimeout(140);
    const summonState = await page.evaluate(() => {
      const rig = document.querySelector('[class*="rigEnter"]');
      const style = rig ? getComputedStyle(rig) : null;
      return {
        opacity: style?.opacity ?? '',
        transform: style?.transform ?? '',
        live: document.querySelector('[role="status"]')?.textContent?.trim() ?? '',
        pulse: document.querySelectorAll('[class*="fxLayer"] [class*="pulse"]').length,
        flare: document.querySelectorAll('[class*="emitter"] [class*="flare"]').length,
      };
    });
    check(
      'smoke: Summon replays entrance and announces',
      summonState.live === 'System window summoned.' &&
        (Number(summonState.opacity) < 0.99 || summonState.transform !== 'none'),
      JSON.stringify({ opacity: summonState.opacity, transform: summonState.transform, live: summonState.live }),
    );
    check(
      'smoke: Summon remount does not resurrect a stale pulse or flare',
      summonState.pulse === 0 && summonState.flare === 0,
      JSON.stringify({ pulse: summonState.pulse, flare: summonState.flare }),
    );

    await page.waitForFunction(
      () => {
        const rig = document.querySelector('[class*="rigEnter"]');
        return rig && getComputedStyle(rig).opacity === '1' && getComputedStyle(rig).transform === 'none';
      },
      null,
      { timeout: 8000 },
    );
    rowState = await readRows();
    check(
      'smoke: Summon preserves quest progress',
      rowState[0].checked === 'true' &&
        rowState[0].text === 'Push-ups [100/100]' &&
        (await hintText()) === '3 objectives remaining',
      rowState[0].text,
    );
    check('smoke: desktop session has no console errors', errors.length === 0, errors.join(' | '));

    await context.close();
  }

  /* ====================================================================
     2. Mobile 390×844 — in-flow dock never overlaps scrolling panels
     ==================================================================== */
  {
    const context = await browser.newContext({
      viewport: { width: 390, height: 844 },
      deviceScaleFactor: 1,
      reducedMotion: 'reduce',
    });
    const page = await context.newPage();
    const errors = [];
    trackErrors(page, errors);
    await page.goto(baseUrl, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(100);

    const layout = await page.evaluate(() => {
      const main = document.querySelector('main');
      const footer = document.querySelector('footer');
      const mainRect = main.getBoundingClientRect();
      const dockRect = footer.getBoundingClientRect();
      const buttons = [...footer.querySelectorAll('button')].map((button) => {
        const rect = button.getBoundingClientRect();
        return { name: (button.textContent ?? '').trim(), width: rect.width, height: rect.height };
      });
      return {
        mainTop: mainRect.top,
        mainBottom: mainRect.bottom,
        mainScrollHeight: main.scrollHeight,
        mainClientHeight: main.clientHeight,
        dockTop: dockRect.top,
        dockBottom: dockRect.bottom,
        dockPosition: getComputedStyle(footer).position,
        buttons,
        viewportWidth: window.innerWidth,
        viewportHeight: window.innerHeight,
      };
    });

    check(
      'mobile: dock is in flow below the scroll viewport (no overlay)',
      !['fixed', 'absolute', 'sticky'].includes(layout.dockPosition) &&
        layout.mainBottom <= layout.dockTop + 1 &&
        layout.dockTop >= layout.mainTop,
      JSON.stringify({
        position: layout.dockPosition,
        mainBottom: Math.round(layout.mainBottom),
        dockTop: Math.round(layout.dockTop),
      }),
    );
    check(
      'mobile: scroll viewport scrolls and dock stays on screen',
      layout.mainScrollHeight > layout.mainClientHeight + 1 && layout.dockBottom <= layout.viewportHeight + 1,
      JSON.stringify({
        scrollHeight: layout.mainScrollHeight,
        clientHeight: layout.mainClientHeight,
        dockBottom: Math.round(layout.dockBottom),
      }),
    );
    check(
      'mobile: dock touch targets are at least 44px',
      layout.buttons.length === 3 && layout.buttons.every((button) => button.height >= 43.5 && button.width >= 43.5),
      JSON.stringify(layout.buttons.map((button) => ({ name: button.name, w: Math.round(button.width), h: Math.round(button.height) }))),
    );

    const panelChecks = [];
    for (const id of ['status-title', 'skills-title']) {
      panelChecks.push(
        await page.evaluate(async (labelledBy) => {
          const main = document.querySelector('main');
          const footer = document.querySelector('footer');
          const section = document.querySelector(`section[aria-labelledby="${labelledBy}"]`);
          const before = main.scrollTop;
          section.scrollIntoView({ block: 'end', behavior: 'instant' });
          await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
          const sectionRect = section.getBoundingClientRect();
          const mainRect = main.getBoundingClientRect();
          const dockRect = footer.getBoundingClientRect();
          const fits = sectionRect.height <= mainRect.height + 1;
          return {
            id: labelledBy,
            before,
            after: main.scrollTop,
            sectionTop: sectionRect.top,
            sectionBottom: sectionRect.bottom,
            sectionHeight: sectionRect.height,
            mainTop: mainRect.top,
            mainBottom: mainRect.bottom,
            dockTop: dockRect.top,
            fits,
          };
        }, id),
      );
    }

    for (const panel of panelChecks) {
      check(
        `mobile: ${panel.id === 'skills-title' ? 'SKILLS' : 'STATUS'} content scrolls clear of the dock`,
        panel.sectionBottom <= panel.dockTop + 1 &&
          panel.sectionBottom <= panel.mainBottom + 1 &&
          (panel.fits ? panel.sectionTop >= panel.mainTop - 1 : panel.after > panel.before),
        JSON.stringify({
          sectionTop: Math.round(panel.sectionTop),
          sectionBottom: Math.round(panel.sectionBottom),
          mainTop: Math.round(panel.mainTop),
          dockTop: Math.round(panel.dockTop),
          height: Math.round(panel.sectionHeight),
          scrollTop: Math.round(panel.after),
        }),
      );
    }

    const fullScroll = await page.evaluate(async () => {
      const main = document.querySelector('main');
      const footer = document.querySelector('footer');
      main.scrollTop = main.scrollHeight;
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      const skills = document.querySelector('section[aria-labelledby="skills-title"]').getBoundingClientRect();
      const dock = footer.getBoundingClientRect();
      return {
        scrolled: Math.round(main.scrollTop),
        maxScroll: Math.round(main.scrollHeight - main.clientHeight),
        skillsBottom: skills.bottom,
        skillsTop: skills.top,
        dockTop: dock.top,
      };
    });
    check(
      'mobile: at full scroll the last panel ends above the dock',
      fullScroll.skillsBottom <= fullScroll.dockTop + 1 &&
        fullScroll.scrolled >= fullScroll.maxScroll - 1,
      JSON.stringify({
        scrolled: fullScroll.scrolled,
        maxScroll: fullScroll.maxScroll,
        skillsBottom: Math.round(fullScroll.skillsBottom),
        dockTop: Math.round(fullScroll.dockTop),
      }),
    );
    check('mobile: session has no console errors', errors.length === 0, errors.join(' | '));
    await context.close();
  }

  /* ====================================================================
     3. Reduced motion — static canvas/scanlines, no pulse DOM
     ==================================================================== */
  {
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 1,
      reducedMotion: 'reduce',
    });
    const page = await context.newPage();
    const errors = [];
    trackErrors(page, errors);
    await page.goto(baseUrl, { waitUntil: 'networkidle' });
    await page.waitForFunction(() => Boolean(document.querySelector('canvas')), null, { timeout: 5000 });

    const initial = await page.evaluate(async () => {
      const rig = document.querySelector('[class*="rigEnter"]');
      const rigStyle = getComputedStyle(rig);
      const scan = document.querySelector('[class*="scanLayer"]');
      const scanStyle = getComputedStyle(scan);
      const scanMatrix = new DOMMatrix(scanStyle.transform);
      const canvas = document.querySelector('canvas');
      const ctx2d = canvas.getContext('2d');
      const readPixels = () => ctx2d.getImageData(0, 0, canvas.width, canvas.height).data;
      const inkCount = (pixels) => {
        let count = 0;
        for (let i = 3; i < pixels.length; i += 4) if (pixels[i] > 0) count++;
        return count;
      };
      // First readback can migrate the canvas backing store; warm up before sampling.
      readPixels();
      await new Promise((resolve) => setTimeout(resolve, 200));
      const first = readPixels();
      await new Promise((resolve) => setTimeout(resolve, 350));
      const second = readPixels();
      let pixelDiff = 0;
      for (let i = 0; i < first.length; i++) if (first[i] !== second[i]) pixelDiff++;

      return {
        reduced: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
        rigOpacity: rigStyle.opacity,
        rigTransform: rigStyle.transform,
        scanDuration: Number.parseFloat(scanStyle.animationDuration),
        scanRunning: scan.getAnimations().length,
        scanY: scanMatrix.m42,
        scanZ: scanMatrix.m43,
        canvasInk: inkCount(first),
        pixelDiff,
        pulse: document.querySelectorAll('[class*="fxLayer"] [class*="pulse"]').length,
        flare: document.querySelectorAll('[class*="emitter"] [class*="flare"]').length,
      };
    });

    check('reduced motion: emulation active', initial.reduced);
    check(
      'reduced motion: entrance renders at rest immediately',
      initial.rigOpacity === '1' && initial.rigTransform === 'none',
      JSON.stringify({ opacity: initial.rigOpacity, transform: initial.rigTransform }),
    );
    check(
      'reduced motion: scanline is static at depth with CSS backstop',
      initial.scanDuration < 0.001 &&
        initial.scanRunning === 0 &&
        Math.abs(initial.scanY) < 0.01 &&
        Math.abs(initial.scanZ - 76) < 0.01,
      JSON.stringify({
        duration: initial.scanDuration,
        running: initial.scanRunning,
        y: initial.scanY,
        z: initial.scanZ,
      }),
    );
    check(
      'reduced motion: void canvas draws one static frame',
      initial.canvasInk > 0 && initial.pixelDiff === 0,
      JSON.stringify({ ink: initial.canvasInk, pixelDiff: initial.pixelDiff }),
    );
    check(
      'reduced motion: no pulse or flare DOM on load',
      initial.pulse === 0 && initial.flare === 0,
      JSON.stringify({ pulse: initial.pulse, flare: initial.flare }),
    );

    await page.getByRole('button', { name: 'Complete Quest' }).click();
    await page.waitForFunction(
      () => document.querySelector('#quest-hint')?.textContent?.trim() === 'Daily quest cleared',
      null,
      { timeout: 3000 },
    );
    await page.waitForTimeout(140);
    const afterTrigger = await page.evaluate(() => {
      const scan = document.querySelector('[class*="scanLayer"]');
      const scanMatrix = new DOMMatrix(getComputedStyle(scan).transform);
      return {
        live: document.querySelector('[role="status"]')?.textContent?.trim() ?? '',
        pulse: document.querySelectorAll('[class*="fxLayer"] [class*="pulse"]').length,
        flare: document.querySelectorAll('[class*="emitter"] [class*="flare"]').length,
        scanRunning: scan.getAnimations().length,
        scanY: scanMatrix.m42,
      };
    });
    check(
      'reduced motion: completion still announces over the live region',
      afterTrigger.live === 'Daily quest completed. Completion pulse triggered.' &&
        afterTrigger.pulse === 0 &&
        afterTrigger.flare === 0,
      JSON.stringify({ live: afterTrigger.live, pulse: afterTrigger.pulse, flare: afterTrigger.flare }),
    );
    check(
      'reduced motion: scanline stays static after completion',
      afterTrigger.scanRunning === 0 && Math.abs(afterTrigger.scanY) < 0.01,
      JSON.stringify({ running: afterTrigger.scanRunning, y: afterTrigger.scanY }),
    );
    check('reduced motion: session has no console errors', errors.length === 0, errors.join(' | '));
    await context.close();
  }
} catch (error) {
  check('smoke: unexpected error', false, error instanceof Error ? error.message : String(error));
} finally {
  await browser?.close().catch(() => {});
  await server?.close().catch(() => {});
}

const failed = results.filter((result) => result.startsWith('FAIL')).length;
console.log(results.join('\n'));
console.log(`\nSUMMARY: ${results.length - failed}/${results.length} passed`);
if (failed > 0) process.exitCode = 1;
