import { test, expect } from "@playwright/test";
import { createRequire } from "node:module";
import { mkdir } from "node:fs/promises";
import { resolve } from "node:path";

const require = createRequire(import.meta.url);
const axeSource = require.resolve("axe-core/axe.min.js");
const captureDir = resolve(process.cwd(), "artifacts/captures");
const widths = [320, 360, 375, 390, 430, 768, 1024, 1280, 1440, 1920, 2560];

test("hero explains facial and body care and CTA reaches the evaluation form", async ({ page }) => {
  await page.goto("./");
  await expect(page.locator("h1")).toBeVisible();
  await expect(page.locator(".hero .eyebrow")).toContainText("ESTÉTICA FACIAL");
  await expect(page.locator(".hero-lead")).toContainText(/tratamentos faciais e corporais/i);
  await expect(page.getByRole("link", { name: /agende sua avaliação/i }).first()).toHaveAttribute("href", "#agendamento");
  await page.getByRole("link", { name: /agende sua avaliação/i }).first().click();
  await expect(page.locator("#booking-form")).toBeInViewport();
});

test("navigation links resolve to sections and all configured services appear", async ({ page }) => {
  await page.goto("./");
  const missing = await page.locator('a[href^="#"]').evaluateAll((links) => links
    .map((link) => link.getAttribute("href"))
    .filter((href) => href && href !== "#privacidade" && href !== "#" && !document.getElementById(href.slice(1))));
  expect(missing).toEqual([]);
  await expect(page.locator(".service-card")).toHaveCount(6);
  for (const title of ["Limpeza de pele", "Tratamentos faciais", "Estética corporal", "Depilação a laser", "Rejuvenescimento", "Avaliação estética"]) {
    await expect(page.locator(".service-card h3", { hasText: title })).toHaveCount(1);
  }
});

test("responsive layout has no horizontal overflow at every requested width and saves desktop/mobile captures", async ({ page }, testInfo) => {
  await page.goto("./");
  await mkdir(captureDir, { recursive: true });
  for (const width of widths) {
    const height = width >= 1920 ? 1440 : 900;
    await page.setViewportSize({ width, height });
    await page.evaluate(() => document.fonts.ready.then(() => true));
    const metrics = await page.evaluate(() => ({ viewport: window.innerWidth, content: document.documentElement.scrollWidth }));
    expect(metrics.content, `horizontal overflow at ${width}px`).toBeLessThanOrEqual(metrics.viewport + 1);
    const hero = page.locator(".hero-visual img");
    await hero.evaluate((image) => image.decode());
    const heroImage = await hero.evaluate((image) => ({ width: image.naturalWidth, height: image.naturalHeight, complete: image.complete }));
    expect(heroImage.complete, `hero image not loaded at ${width}px`).toBe(true);
    expect(heroImage.width).toBeGreaterThan(0);
    if (width === 390) await page.screenshot({ path: resolve(captureDir, `lumera-mobile-390-${testInfo.project.name}.png`), fullPage: true });
    if (width === 1440) await page.screenshot({ path: resolve(captureDir, `lumera-desktop-1440-${testInfo.project.name}.png`), fullPage: true });
  }
});

test("desktop navigation remains visible at tablet landscape width", async ({ page }) => {
  await page.setViewportSize({ width: 844, height: 390 });
  await page.goto("./");
  const landscapeMetrics = await page.evaluate(() => ({ viewport: innerWidth, content: document.documentElement.scrollWidth }));
  expect(landscapeMetrics.content).toBeLessThanOrEqual(landscapeMetrics.viewport + 1);
  await expect(page.locator("#site-nav")).toBeVisible();
});

test("mobile menu toggles by tap, link and Escape", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("./");
  const menu = page.getByRole("button", { name: "Abrir menu" });
  await expect(menu).toBeVisible();
  await menu.click();
  await expect(page.getByRole("button", { name: "Fechar menu" })).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("button", { name: "Abrir menu" })).toHaveAttribute("aria-expanded", "false");
  await page.getByRole("button", { name: "Abrir menu" }).click();
  await page.locator("#site-nav").getByRole("link", { name: "Tratamentos" }).click();
  await expect(page.getByRole("button", { name: "Abrir menu" })).toHaveAttribute("aria-expanded", "false");
});

test("keyboard focus starts at skip link and primary mobile controls are comfortably sized", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("./");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Pular para o conteúdo" })).toBeFocused();
  const controls = await page.locator(".menu-toggle, .hero-actions .button").evaluateAll((items) => items.map((item) => {
    const rect = item.getBoundingClientRect();
    return { width: rect.width, height: rect.height, visible: rect.width > 0 && rect.height > 0 };
  }));
  expect(controls.length).toBeGreaterThanOrEqual(2);
  expect(controls.every((control) => control.visible && control.width >= 24 && control.height >= 24)).toBe(true);
});

test("FAQ disclosures open and close with keyboard interaction", async ({ page }) => {
  await page.goto("./");
  const first = page.locator(".faq-item").first();
  const summary = first.locator("summary");
  await summary.focus();
  await page.keyboard.press("Enter");
  await expect(first).toHaveAttribute("open", "");
  await page.keyboard.press("Space");
  await expect(first).not.toHaveAttribute("open", "");
});

test("booking form validates required fields, phone and past dates without sending requests", async ({ page }) => {
  const outgoingMethods = [];
  page.on("request", (request) => { if (!["GET", "HEAD"].includes(request.method())) outgoingMethods.push(request.method()); });
  await page.goto("./");
  const submitBooking = page.getByRole("button", { name: /simular pedido de avaliação/i });
  await submitBooking.click();
  await expect(page.locator("#service-error")).toHaveText("Selecione um serviço.");
  await expect(page.locator("#booking-service")).toBeFocused();
  await submitBooking.dblclick();
  await expect(page.locator("#service-error")).toHaveText("Selecione um serviço.");
  await page.locator("#booking-service").selectOption({ label: "Limpeza de pele" });
  await page.locator("#booking-name").fill("Pessoa de teste");
  await page.locator("#booking-phone").fill("123");
  await page.locator("#booking-date").fill("2020-01-01");
  await page.locator("#booking-time").selectOption({ label: "Sem preferência" });
  await page.getByRole("button", { name: /simular pedido de avaliação/i }).click();
  await expect(page.locator("#phone-error")).toContainText("DDD");
  await expect(page.locator("#date-error")).toContainText("hoje");
  const today = new Date();
  today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
  await page.locator("#booking-phone").fill("11999999999");
  await page.locator("#booking-date").fill(today.toISOString().slice(0, 10));
  await page.getByRole("button", { name: /simular pedido de avaliação/i }).click();
  await expect(page.locator("#booking-status")).toContainText("não foram enviados nem armazenados");
  await expect(page.locator("#booking-status")).toContainText("Nenhum agendamento foi realizado");
  expect(outgoingMethods).toEqual([]);
});

test("contact form validates and confirms locally without network transmission", async ({ page }) => {
  const outgoingMethods = [];
  page.on("request", (request) => { if (!["GET", "HEAD"].includes(request.method())) outgoingMethods.push(request.method()); });
  await page.goto("./");
  await page.getByRole("button", { name: /simular envio/i }).click();
  await expect(page.locator("#contact-name-error")).toHaveText("Informe seu nome.");
  await page.locator("#contact-name").fill('<img src=x onerror="window.__testXss=1">');
  await page.locator("#contact-email").fill("endereco-invalido");
  await page.locator("#contact-message").fill(`Mensagem de teste ${"x".repeat(5000)}`);
  await page.getByRole("button", { name: /simular envio/i }).click();
  await expect(page.locator("#contact-email-error")).toContainText("válido");
  await page.locator("#contact-email").fill("teste@example.invalid");
  await page.getByRole("button", { name: /simular envio/i }).click();
  await expect(page.locator("#contact-status")).toContainText("não foi enviada nem armazenada");
  await expect(page.locator('img[src="x"]')).toHaveCount(0);
  expect(outgoingMethods).toEqual([]);
});

test("form state is not persisted after reload and no personal-storage APIs are used", async ({ page }) => {
  await page.goto("./");
  await page.locator("#booking-name").fill("Pessoa fictícia");
  await page.reload();
  await expect(page.locator("#booking-name")).toHaveValue("");
  const storage = await page.evaluate(() => ({ local: localStorage.length, session: sessionStorage.length, cookies: document.cookie }));
  expect(storage).toEqual({ local: 0, session: 0, cookies: "" });
});

test("privacy dialog works by links, confirmation button and Escape", async ({ page }) => {
  await page.goto("./");
  await page.locator(".privacy-note a").click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
  await page.getByRole("link", { name: "Privacidade" }).click();
  await page.getByRole("button", { name: "Entendi" }).click();
  await expect(dialog).not.toBeVisible();
});

test("unconfigured WhatsApp never points to a third-party number", async ({ page }) => {
  await page.goto("./");
  for (const link of await page.locator(".whatsapp-link").all()) await expect(link).toHaveAttribute("href", "#contato");
});

test("axe-core WCAG 2.1/2.2 AA and best-practice scan reports no violations", async ({ page }) => {
  await page.goto("./");
  await page.addScriptTag({ path: axeSource });
  const results = await page.evaluate(() => window.axe.run(document, {
    runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"] }
  }));
  expect(results.violations.map((item) => ({ id: item.id, impact: item.impact, nodes: item.nodes.length }))).toEqual([]);
});

test("page load produces no JavaScript errors or browser console errors", async ({ page }) => {
  const consoleErrors = [];
  const pageErrors = [];
  page.on("console", (message) => { if (message.type() === "error") consoleErrors.push(message.text()); });
  page.on("pageerror", (error) => pageErrors.push(error.message));
  await page.goto("./");
  await expect(page.locator(".service-card")).toHaveCount(6);
  expect(pageErrors).toEqual([]);
  expect(consoleErrors).toEqual([]);
});
