// Перед публикацией: node tools/stamp.mjs. Обновляет список файлов и версию кэша в site/sw.js. С --check только сверяет.
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { createHash } from "node:crypto";
const root = new URL("../site/", import.meta.url);
const skip = /^(sw\.js|_headers|anki\/.*|voice\/.*|_routes\.json|fonts\/OFL\.txt|index\.html)$/;
const files = readdirSync(root, { recursive: true, withFileTypes: true }).filter(f => f.isFile()).map(f => (f.parentPath + "/" + f.name).replaceAll("//", "/").slice(root.pathname.length)).filter(f => !skip.test(f)).sort();
const h = createHash("sha256"); for (const f of ["index.html", ...files]) h.update(f).update(readFileSync(new URL(f, root)));
const old = readFileSync(new URL("sw.js", root), "utf8");
const now = old.replace(/const VERSION = .*;/, `const VERSION = "poco-${h.digest("hex").slice(0, 12)}";`).replace(/const FILES = .*;/, `const FILES = ${JSON.stringify(["./", ...files])};`);
if (process.argv.includes("--check")) { if (now !== old) { console.error("sw.js устарел: запусти node tools/stamp.mjs"); process.exit(1); } }
else writeFileSync(new URL("sw.js", root), now);
