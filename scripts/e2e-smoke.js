// Playwright CLI E2E smoke test for ExamForge
// Usage: BASE_URL=http://localhost:3000 node scripts/e2e-smoke.js
// or:    BASE_URL=https://examforge-xxx.vercel.app node scripts/e2e-smoke.js

const { chromium } = require("@playwright/test");
const fs = require("fs");
const path = require("path");

const BASE_URL = process.env.BASE_URL || "http://localhost:3000";
const OUTPUT_DIR = process.env.OUTPUT_DIR || "test-results/local";

const ROUTES = [
  { path: "/", name: "dashboard", waitFor: "ExamForge" },
  { path: "/create", name: "create-wizard", waitFor: "Course setup" },
  { path: "/practice-packs", name: "practice-packs", waitFor: "Practice packs" },
  {
    path: "/practice-packs/pack-dbms-midterm",
    name: "pack-workspace",
    waitFor: "Database Management Systems",
  },
  {
    path: "/practice-packs/pack-dbms-midterm/exam",
    name: "exam-setup",
    waitFor: "Exam simulation",
  },
  { path: "/analytics", name: "analytics", waitFor: "Analytics" },
  { path: "/courses", name: "courses", waitFor: "My courses" },
  { path: "/question-bank", name: "question-bank", waitFor: "Question bank" },
  { path: "/settings", name: "settings", waitFor: "Settings" },
];

const VIEWPORTS = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "mobile", width: 390, height: 844 },
];

async function main() {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });

  const browser = await chromium.launch();
  const results = [];
  let passCount = 0;
  let failCount = 0;

  for (const viewport of VIEWPORTS) {
    console.log(
      `\n========== Testing at ${viewport.name} (${viewport.width}x${viewport.height}) ==========`
    );

    const context = await browser.newContext({
      viewport: { width: viewport.width, height: viewport.height },
    });
    const page = await context.newPage();

    for (const route of ROUTES) {
      const url = `${BASE_URL}${route.path}`;
      const screenshotPath = path.join(
        OUTPUT_DIR,
        `${viewport.name}-${route.name}.png`
      );

      try {
        const start = Date.now();
        const response = await page.goto(url, {
          waitUntil: "domcontentloaded",
          timeout: 60000,
        });
        const elapsed = Date.now() - start;

        // wait briefly for client hydration
        await page.waitForTimeout(800);

        const status = response?.status() ?? 0;
        const title = await page.title();
        const bodyText = (await page.textContent("body")) || "";

        // assert page contains expected text
        const containsExpected =
          bodyText.toLowerCase().includes(route.waitFor.toLowerCase()) ||
          title.toLowerCase().includes("examforge");

        // assert HTTP 200
        const isOk = status === 200;
        const passes = isOk && containsExpected;

        await page.screenshot({
          path: screenshotPath,
          fullPage: false,
        });

        const result = {
          viewport: viewport.name,
          route: route.path,
          status,
          elapsed: `${elapsed}ms`,
          containsExpected,
          screenshot: screenshotPath,
          ok: passes,
        };
        results.push(result);

        if (passes) {
          passCount++;
          console.log(
            `  ✓ ${route.path.padEnd(50)} [${status}] ${elapsed}ms`
          );
        } else {
          failCount++;
          console.log(
            `  ✗ ${route.path.padEnd(50)} [${status}] ${elapsed}ms — expected text "${route.waitFor}" not found`
          );
        }
      } catch (err) {
        failCount++;
        console.log(`  ✗ ${route.path.padEnd(50)} FAILED — ${err.message}`);
        results.push({
          viewport: viewport.name,
          route: route.path,
          error: err.message,
          ok: false,
        });
        try {
          await page.screenshot({ path: screenshotPath });
        } catch {}
      }
    }

    // Interactive test on dashboard (desktop only) — exercise the click flow
    if (viewport.name === "desktop") {
      console.log("\n  --- Interactive tests ---");
      try {
        await page.goto(`${BASE_URL}/`, { waitUntil: "domcontentloaded" });
        await page.waitForTimeout(1200);

        // Click "Create Practice Pack" CTA
        const ctaButton = page.locator('a[href="/create"]').first();
        await ctaButton.click();
        await page.waitForURL("**/create", { timeout: 10000 });
        await page.waitForTimeout(1200);

        const courseHeading = await page.textContent("body");
        const onCreatePage = courseHeading
          ?.toLowerCase()
          .includes("course setup");

        if (onCreatePage) {
          console.log("  ✓ 'Create Practice Pack' CTA → /create wizard");
          passCount++;
        } else {
          console.log("  ✗ Wizard step 1 not loaded");
          failCount++;
        }

        await page.screenshot({
          path: path.join(OUTPUT_DIR, "desktop-create-after-cta.png"),
        });

        // Navigate to pack workspace and expand a question
        await page.goto(`${BASE_URL}/practice-packs/pack-dbms-midterm`, {
          waitUntil: "domcontentloaded",
        });
        await page.waitForTimeout(2000);

        const showSolutionBtn = page
          .getByRole("button", { name: /show solution/i })
          .first();
        await showSolutionBtn.click();
        await page.waitForTimeout(800);

        const bodyAfter = (await page.textContent("body")) || "";
        const solutionRevealed =
          bodyAfter.includes("Detailed solution") &&
          bodyAfter.includes("Common mistake");

        if (solutionRevealed) {
          console.log("  ✓ Show Solution expands question details");
          passCount++;
        } else {
          console.log("  ✗ Solution reveal did not render expected sections");
          failCount++;
        }

        await page.screenshot({
          path: path.join(OUTPUT_DIR, "desktop-pack-solution-revealed.png"),
          fullPage: false,
        });
      } catch (err) {
        console.log(`  ✗ Interactive test error: ${err.message}`);
        failCount++;
      }
    }

    await context.close();
  }

  await browser.close();

  // Write JSON results
  fs.writeFileSync(
    path.join(OUTPUT_DIR, "results.json"),
    JSON.stringify({ passCount, failCount, results }, null, 2)
  );

  console.log("\n========== Summary ==========");
  console.log(`✓ Passed: ${passCount}`);
  console.log(`✗ Failed: ${failCount}`);
  console.log(`Screenshots: ${OUTPUT_DIR}/`);
  process.exit(failCount === 0 ? 0 : 1);
}

main().catch((err) => {
  console.error("Fatal error:", err);
  process.exit(1);
});
