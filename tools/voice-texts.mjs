// Печатает JSON: для каждого урока все испанские фразы, которые сайт умеет озвучивать. Последний набор — тексты ежемесячной проверки.
// v: "a" — основной голос, "b" — собеседник в диалоге и женские формы. Нужен для tools/voice.py и проверяется в tests/.
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";
const need = createRequire(import.meta.url);
const { WORDS } = need("../site/words.js"), { GRAMMAR, SCENES } = need("../site/lessons.js"), { COURSE } = need("../site/course.js"), { STORIES } = need("../site/stories.js"), { SOUNDS } = need("../site/sounds.js"), L = need("../site/logic.js");
export function packs() {
  const seen = new Set();
  const pack = fill => {
    const out = [], one = (t, v) => { if (!seen.has(t)) { seen.add(t); out.push({ t, v }); } };
    fill((t, v) => { const m = L.asWho(t, "m"), f = L.asWho(t, "f"); one(m, v); if (f !== m) one(f, "b"); });
    return out;
  };
  return [...COURSE.map(c => pack(add => {
    for (const x of SCENES.find(s => s.id === c.scene).s) add((x.b || x.u)[0], x.b ? "b" : "a");
    for (const k of c.key) add(k.es, "a");
    for (const w of L.lessonWords(c, WORDS)) { add(w.es, "a"); add(w.ex, "a"); }
    for (const id of c.grammar) for (const q of GRAMMAR.find(g => g.id === id).q) add(L.filled(q), "a");
    for (const x of STORIES.find(s => s.id === c.story).s) add(x.es, "a");
    const snd = SOUNDS.find(s => s.id === c.sound);
    if (snd) { for (const p of snd.pairs) for (const x of p) add(x.es, "a"); for (const x of snd.say) add(x, "a"); }
  })), pack(add => { for (const s of STORIES.filter(s => s.id.startsWith("x-"))) for (const x of s.s) add(x.es, "a"); })];
}
if (import.meta.url === pathToFileURL(process.argv[1]).href) console.log(JSON.stringify(packs()));
