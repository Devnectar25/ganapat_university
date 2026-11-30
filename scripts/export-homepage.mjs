import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { GOA_LOGO } from "../src/data/branding.js";

const dist = resolve(import.meta.dirname, "../dist");
const read = (path) => readFileSync(resolve(dist, path.replace(/^\//, "")));
const mimeTypes = { ico: "image/x-icon", webp: "image/webp", woff2: "font/woff2" };
const assetUrls = new Map();
const logoDataUrl = "data:image/png;base64," + read(decodeURIComponent(GOA_LOGO)).toString("base64");
const fontLicenses = ["DM-Sans-OFL.txt", "Libre-Baskerville-OFL.txt", "Inter-OFL.txt"]
  .map((name) => read("goa/" + name).toString("utf8").trim())
  .join("\n\n");

function inlineAssets(source) {
  return source.replaceAll(GOA_LOGO, logoDataUrl).replace(/\/goa\/[\w.-]+\.(ico|webp|woff2)\b/g, (path, extension) => {
    if (!assetUrls.has(path)) {
      assetUrls.set(path, `data:${mimeTypes[extension]};base64,${read(path).toString("base64")}`);
    }
    return assetUrls.get(path);
  });
}

const html = inlineAssets(read("index.html").toString("utf8"))
  .replace("</head>", () => "<!-- Embedded font licenses\n" + fontLicenses + "\n-->\n</head>")
  .replace(/<link rel="stylesheet"[^>]+href="([^"]+)"[^>]*>/g, (_, path) =>
    "<style>" + inlineAssets(read(path).toString("utf8")) + "</style>"
  )
  .replace(/<script[^>]+src="([^"]+)"[^>]*><\/script>/g, (_, path) => {
    const bundle = inlineAssets(read(path).toString("utf8")).replace(/<\/script/gi, "<\\/script");
    return '<script type="module">' + bundle + "</script>";
  });

writeFileSync(resolve(dist, "../ganpat-university-redesign.html"), html);
