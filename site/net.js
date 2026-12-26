// Связь с сервером: вход, сохранение прогресса, разговор и распознавание речи.
async function api(name, body) {
  let r; try { r = await fetch("api/" + name, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body || {}) }); } catch { throw Object.assign(Error("Нет связи с сервером. Проверь интернет."), { status: 0 }); }
  let o = {}; try { o = await r.json(); } catch {}
  if (!r.ok) throw Object.assign(Error(o.error || "Сервер не ответил. Попробуй позже."), { status: r.status });
  return o;
}
/* Пароль не уходит с устройства: на сервер отправляется результат долгого вычисления */
async function stretch(nick, password) {
  const e = new TextEncoder(), k = await crypto.subtle.importKey("raw", e.encode(password.normalize("NFKC")), "PBKDF2", false, ["deriveBits"]);
  const b = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: e.encode("poco-a-poco:" + nick.normalize("NFKC").trim().toLowerCase()), iterations: 600000 }, k, 256);
  return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join("");
}
const toBase64 = blob => new Promise((ok, no) => { const f = new FileReader(); f.onload = () => ok(f.result.slice(f.result.indexOf(",") + 1)); f.onerror = no; f.readAsDataURL(blob); });
/* Рассказы о себе хранятся только на этом устройстве */
const tapes = {
  open: () => new Promise((ok, no) => { const r = indexedDB.open("es-voice", 1); r.onupgradeneeded = () => r.result.createObjectStore("v", { keyPath: "id" }); r.onsuccess = () => ok(r.result); r.onerror = no; }),
  async run(mode, f) { const db = await this.open(); return new Promise((ok, no) => { const t = db.transaction("v", mode), q = f(t.objectStore("v")); t.oncomplete = () => { db.close(); ok(q.result); }; t.onerror = no; }); },
  all() { return this.run("readonly", s => s.getAll()); }, put(x) { return this.run("readwrite", s => s.put(x)); }, del(id) { return this.run("readwrite", s => s.delete(id)); }
};
