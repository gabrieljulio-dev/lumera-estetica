import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { chromium } from "@playwright/test";
import lighthouse from "lighthouse";
import * as chromeLauncher from "chrome-launcher";
import { createSiteServer } from "./test-server.mjs";

const outputDir = resolve("artifacts/lighthouse");
await mkdir(outputDir, { recursive: true });
const server = createSiteServer();
const port = Number(process.env.WEB_TEST_PORT || 4173);
await new Promise((listen, reject) => {
  server.once("error", reject);
  server.listen(port, "127.0.0.1", listen);
});

const stamp = new Date().toISOString().replaceAll(":", "-").replaceAll(".", "-");
const outcomes = [];
try {
  for (const formFactor of ["mobile", "desktop"]) {
    let chrome;
    try {
      const chromeFlags = ["--headless"];
      if (process.env.GITHUB_ACTIONS === "true") chromeFlags.push("--no-sandbox", "--disable-dev-shm-usage");
      chrome = await chromeLauncher.launch({ chromePath: chromium.executablePath(), chromeFlags });
      const result = await lighthouse(`http://127.0.0.1:${port}/`, {
        port: chrome.port,
        logLevel: "error",
        output: "html",
        formFactor,
        screenEmulation: formFactor === "mobile"
          ? { mobile: true, width: 412, height: 823, deviceScaleFactor: 1.75, disabled: false }
          : { mobile: false, width: 1350, height: 940, deviceScaleFactor: 1, disabled: false },
        onlyCategories: ["performance", "accessibility", "best-practices", "seo"]
      });
      const file = resolve(outputDir, `lumera-${formFactor}-${stamp}.html`);
      await writeFile(file, result.report);
      outcomes.push({ formFactor, status: "passed", report: file, scores: Object.fromEntries(Object.entries(result.lhr.categories).map(([name, category]) => [name, category.score])) });
      console.log(`${formFactor}: ${file}`);
    } catch (error) {
      const detail = { formFactor, status: "failed", message: error instanceof Error ? error.message : String(error), stack: error instanceof Error ? error.stack : undefined };
      outcomes.push(detail);
      console.error(`${formFactor} Lighthouse failed: ${detail.message}`);
    } finally {
      if (chrome) {
        try { await chrome.kill(); }
        catch (error) { outcomes.push({ formFactor, status: "failed", message: `Chrome cleanup failed: ${error instanceof Error ? error.message : String(error)}` }); }
      }
    }
  }
} finally {
  await new Promise((close) => server.close(close));
  await writeFile(resolve(outputDir, `lumera-run-${stamp}.json`), JSON.stringify({ createdAt: new Date().toISOString(), outcomes }, null, 2));
}
if (outcomes.some((outcome) => outcome.status !== "passed")) process.exitCode = 1;
