import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(fileURLToPath(new URL("..", import.meta.url)));
const allowed = new Set([
  "index.html", "styles.css", "app.js", "config.js",
  "assets/favicon.svg", "assets/favicon.png",
  "assets/lumera-hero.webp", "assets/lumera-hero.png",
  "assets/brand/lumera-monogram-ink.png", "assets/brand/lumera-monogram-ink.svg",
  "assets/brand/lumera-monogram-light.png", "assets/brand/lumera-monogram-light.svg",
  "assets/brand/lumera-wordmark-ink.png", "assets/brand/lumera-wordmark-ink.svg",
  "assets/brand/lumera-wordmark-light.png", "assets/brand/lumera-wordmark-light.svg",
  "assets/fonts/cormorant-garamond-italic-variable.woff2",
  "assets/fonts/cormorant-garamond-variable.woff2", "assets/fonts/manrope-variable.woff2",
  "assets/lumera-body-treatment-420.webp", "assets/lumera-body-treatment-640.webp", "assets/lumera-body-treatment-1280.webp",
  "assets/lumera-facial-care-420.webp", "assets/lumera-facial-care-640.webp", "assets/lumera-facial-care-768.webp", "assets/lumera-facial-care-1280.webp",
  "assets/lumera-hero-420.webp", "assets/lumera-hero-640.webp", "assets/lumera-hero-768.webp", "assets/lumera-hero-1280.webp",
  "assets/lumera-laser-device-420.webp", "assets/lumera-laser-device-640.webp", "assets/lumera-laser-device-1280.webp",
  "assets/lumera-skincare-420.webp", "assets/lumera-skincare-640.webp", "assets/lumera-skincare-1280.webp",
  "assets/lumera-studio-420.webp", "assets/lumera-studio-640.webp", "assets/lumera-studio-1280.webp"
]);
const mime = {
  ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8", ".svg": "image/svg+xml",
  ".webp": "image/webp", ".png": "image/png"
};

export function createSiteServer() {
  return createServer(async (request, response) => {
    if (request.method !== "GET" && request.method !== "HEAD") {
      response.writeHead(405, { Allow: "GET, HEAD" }).end("Method not allowed");
      return;
    }
    let path;
    try { path = decodeURIComponent(new URL(request.url, "http://127.0.0.1").pathname); }
    catch { response.writeHead(400).end("Bad request"); return; }
    const relative = (path === "/" ? "index.html" : path.slice(1)).replaceAll("\\", "/");
    if (!allowed.has(relative)) { response.writeHead(404).end("Not found"); return; }
    const file = resolve(root, relative);
    try {
      const info = await stat(file);
      if (!info.isFile()) throw new Error("Not a file");
      response.writeHead(200, {
        "Content-Type": mime[extname(file).toLowerCase()] || "application/octet-stream",
        "Content-Length": info.size,
        "X-Content-Type-Options": "nosniff",
        "Cache-Control": "no-store"
      });
      if (request.method === "HEAD") response.end();
      else response.end(await readFile(file));
    } catch {
      response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" }).end("Not found");
    }
  });
}
