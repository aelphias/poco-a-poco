// node --test tests/*.test.js
const test = require("node:test"), assert = require("node:assert");
const { WORDS } = require("../site/words.js"), { GRAMMAR, SCENES } = require("../site/lessons.js"), { COURSE } = require("../site/course.js"), { STORIES } = require("../site/stories.js"), { SOUNDS } = require("../site/sounds.js"), L = require("../site/logic.js");
const raw = JSON.stringify({ WORDS, GRAMMAR, SCENES, COURSE, STORIES });
L.speakAs({ WORDS, GRAMMAR, SCENES, COURSE, STORIES }, "m");
const D = { WORDS, GRAMMAR, SCENES, STORIES, SOUNDS, COURSE }, known = WORDS.map(w => w.es);

test("id не изменились и не повторяются", () => {
  const old = require("./ids.json"); // к этим id привязан прогресс людей: новые дописывай, старые не меняй
  const now = [...WORDS, ...GRAMMAR, ...SCENES].map(x => x.id);
  assert.equal(new Set(now).size, now.length); for (const id of old) assert.ok(now.includes(id), id);
});
test("курс раздаёт все темы, правила и диалоги ровно один раз", () => {
  const eq = (a, b) => assert.deepEqual([...a].sort(), [...b].sort());
  eq(COURSE.flatMap(c => c.words), new Set(WORDS.map(w => w.topic))); eq(COURSE.flatMap(c => c.grammar), GRAMMAR.map(g => g.id)); eq(COURSE.map(c => c.scene), SCENES.map(s => s.id));
  eq(COURSE.map(c => c.story), STORIES.filter(s => s.id.startsWith("t-")).map(s => s.id)); eq(COURSE.map(c => c.sound).filter(Boolean), SOUNDS.map(s => s.id));
});
test("проверка напечатанного ответа", () => {
  const ok = (a, b) => L.checkTyped(a, b, known).ok;
  assert.ok(ok("Buenos dias", "buenos días")); assert.ok(ok("¿de dónde eres?", "¿De dónde eres?")); assert.ok(ok("estacion", "la estación")); assert.ok(ok("la estasión", "la estación"));
  assert.ok(!ok("el estación", "la estación")); assert.ok(!ok("hablo", "habla")); assert.ok(!ok("pero", "perro")); assert.ok(!ok("", "hola")); assert.ok(!ok("adiós", "hola"));
  for (const a of known) { assert.ok(ok(a, a)); for (const b of known) if (L.plain(a) !== L.plain(b) && L.plain(a) !== L.plain(b).replace(/^(el|la|los|las|un|una) /, "")) assert.ok(!ok(a, b), a + " / " + b); }
});
test("мужская и женская форма", () => {
  assert.equal(L.asWho("Estoy [cansado/cansada].", "f"), "Estoy cansada."); assert.equal(L.asWho("Estoy [cansado/cansada].", "m"), "Estoy cansado.");
  for (const who of ["m", "f"]) assert.ok(!/[[\]]/.test(JSON.stringify(L.speakAs(JSON.parse(raw), who)).replace(/"[a-zA-Z]+":\[|[\[\]](?=[,"{}\[\]]|$)|^\[/g, "")), who);
});
test("диктант, сравнение речи и неделя", () => {
  assert.ok(L.checkPhrase("estas en casa", "¿Estás en casa?").ok); assert.ok(!L.checkPhrase("esta en casa", "¿Estás en casa?").ok); assert.ok(!L.checkPhrase("", "Hola").ok);
  assert.equal(L.likeness("Me levanto a las siete", "Me levanto a las siete."), 1); assert.ok(L.likeness("no sé", "Me levanto a las siete.") < .4);
  const mon = 20444; assert.equal(new Date(mon * 864e5).getUTCDay(), 1); assert.deepEqual(L.weekDays([mon, mon + 6, mon + 7], mon + 3), [true, false, false, false, false, false, true]);
});
test("повторение смешивает слова и правила, проверка собирается для обоих уровней", () => {
  const t = L.reviewSession(WORDS.slice(0, 9), GRAMMAR.slice(0, 3)); assert.equal(t.length, 15); assert.equal(t.filter(x => x.type === "gap").length, 6);
  const g = t.filter(x => x.type === "gap").map(x => x.g.id); assert.ok(g.every((x, i) => x !== g[i + 1])); assert.equal(L.reviewSession(WORDS.slice(0, 3), []).length, 3); assert.equal(L.reviewSession([], GRAMMAR.slice(0, 1)).length, 2);
  for (const lvl of ["a1", "a2"]) for (const turn of [0, 1]) { const x = L.checkSession(lvl, turn, D); assert.equal(x.at(-1).type, "tell"); for (const [k, n] of [["ear", 7], ["read", 4], ["rule", 8], ["write", 6]]) assert.equal(x.filter(y => y.skill === k && y.type !== "story").length, n, lvl + k); }
});
test("расписание растёт и сбрасывается", () => {
  let s = L.gradeWord({}, 2, 100); assert.equal(s.due, 101); s = L.gradeWord(s, 2, 101); assert.equal(s.iv, 3); s = L.gradeWord(s, 2, 104); assert.equal(s.iv, 7);
  s = L.gradeWord(s, 0, 111); assert.equal(s.due, 111); assert.equal(s.lapses, 1); assert.equal(s.f, 100);
  for (const iv of [0, 1, 3, 7, 30]) assert.ok(L.nextInterval(iv, 1) <= L.nextInterval(iv, 2) && L.nextInterval(iv, 2) <= L.nextInterval(iv, 3));
});
test("в каждом занятии ответ есть среди вариантов и он один", () => {
  for (let run = 0; run < 20; run++) for (const c of COURSE) {
    const ws = L.lessonWords(c, WORDS), parts = L.chunks(ws);
    assert.equal(parts.flat().length, ws.length);
    for (const p of parts) {
      assert.ok(p.length >= 4 && p.length <= 8);
      const ts = L.wordSession(p, ws); assert.ok(ts.length >= 8 && ts.length <= 16, String(ts.length));
      for (const t of ts) {
        if (t.options) { assert.equal(t.options.length, 4); const k = t.type === "listen" || t.dir === "ru" ? "es" : "ru"; assert.equal(new Set(t.options.map(o => L.clean(o[k]))).size, 4); assert.ok(t.options.includes(t.word)); }
        if (t.bank) assertBuild(t);
      }
      assert.deepEqual(ts.filter(t => t.type === "meet").flatMap(t => t.words), p);
    }
    for (const id of c.grammar) for (const t of L.ruleSession(GRAMMAR.find(g => g.id === id), GRAMMAR.slice(0, 5))) { if (t.q) { assert.equal(t.options.filter(o => o === t.q.a).length, 1); assert.equal(new Set(t.options).size, t.options.length); } if (t.bank) assertBuild(t); }
    const s = SCENES.find(x => x.id === c.scene); assert.ok(L.sceneSession(s).length >= 4); assert.ok(L.speakSession(c, s).length >= 4);
    for (const t of L.sceneSession(s)) if (t.options) assert.equal(new Set(t.options).size, 3);
    const ear = [...L.phraseSession(c.key), ...L.earSession(L.lessonPhrases(c, D)), ...L.storySession(STORIES.find(x => x.id === c.story))]; assert.ok(ear.length >= 22, c.id + ear.length);
    for (const t of ear) { if (t.type === "hear") { assert.equal(new Set(t.options).size, 3, t.es); assert.ok(t.options.includes(t.ru)); } if (t.type === "quiz") assert.equal(new Set(t.options).size, 3); if (t.bank) assertBuild(t); }
    const snd = SOUNDS.find(x => x.id === c.sound); if (snd) for (const t of L.soundSession(snd)) if (t.type === "twin") assert.ok(t.options.includes(t.target));
  }
  function assertBuild(t) { const left = [...t.bank]; for (const x of L.tokensOf(t.es)) { const i = left.indexOf(x); assert.ok(i >= 0, t.es); left.splice(i, 1); } assert.ok(L.checkBuilt(L.tokensOf(t.es), t.es), t.es); }
});
test("урок пройден, когда пройдены все его занятия", () => {
  const c = COURSE[3], S = {}; let ps = L.lessonParts(c, D, S); assert.deepEqual(ps.map(p => p.done), [false, false, false, false, false]);
  ps[0].items.slice(1).forEach(i => S["p-" + i.key] = {}); assert.equal(L.lessonParts(c, D, S)[0].done, false);
  S["p-" + ps[0].items[0].key] = {}; assert.equal(L.lessonParts(c, D, S)[0].done, true);
});
test("у каждой фразы есть запись, файлы соответствуют указателю", async () => {
  const fs = require("node:fs"), { VOICE } = require("../site/voice.js"), { packs } = await import("../tools/voice-texts.mjs"), end = {};
  for (const [i, p] of packs().entries()) for (const { t } of p) { assert.ok(VOICE[t], "нет записи: " + t); assert.equal(VOICE[t][0], i + 1); }
  for (const [n, at, len] of Object.values(VOICE)) end[n] = Math.max(end[n] || 0, at + len);
  for (const [n, size] of Object.entries(end)) assert.equal(fs.statSync(`${__dirname}/../site/voice/lesson-${n}.mp3`).size, size);
});
