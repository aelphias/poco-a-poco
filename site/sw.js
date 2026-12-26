// Сайт лежит в кэше и открывается без сети. Озвучка урока попадает в кэш при первом открытии урока. VERSION ставит tools/stamp.mjs по содержимому файлов.
const VERSION = "poco-32f9a07c9f88";
const FILES = ["./","app.js","course.js","fonts/golos-cyrillic-400.woff2","fonts/golos-cyrillic-600.woff2","fonts/golos-cyrillic-700.woff2","fonts/golos-latin-400.woff2","fonts/golos-latin-600.woff2","fonts/golos-latin-700.woff2","icons/icon-180.png","icons/icon-192.png","icons/icon-512.png","lessons.js","logic.js","manifest.webmanifest","net.js","notes.js","sounds.js","stories.js","style.css","voice.js","words.js"];
self.addEventListener("install", e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== VERSION && x !== "voice").map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin || u.pathname.startsWith("/api/")) return;
  if (u.pathname.startsWith("/voice/")) return e.respondWith(voice(e.request, u));
  e.respondWith(caches.open(VERSION).then(c => c.match(e.request.mode === "navigate" ? "./" : e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
/* Адрес записи содержит её версию (?v=). Новая версия вытесняет старую */
async function voice(req, u) {
  const c = await caches.open("voice"), old = await c.match(u.href); if (old) return old;
  const r = await fetch(u.href);
  if (r.status === 200) { const copy = r.clone(); for (const k of await c.keys()) if (new URL(k.url).pathname === u.pathname) await c.delete(k); c.put(u.href, copy).catch(() => {}); }
  return r;
}
