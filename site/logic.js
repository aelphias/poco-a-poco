// Чистая логика без страницы: проверка ответов, расписание, сборка занятий. Проверяется в tests/.
const shuffle = (a, rnd = Math.random) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const clean = s => String(s).toLowerCase().normalize("NFC").replace(/[¿?¡!.,;:«»"()…]/g, " ").replace(/[’`]/g, "'").replace(/\s+/g, " ").trim();
const plain = s => clean(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const ART = /^(el|la|los|las|un|una|unos|unas) /;

/* «[cansado/cansada]»: вариант для мужчины и для женщины. speakAs меняет строки прямо в данных */
const asWho = (s, who) => s.replace(/\[([^\]\/]*)\/([^\]]*)\]/g, who === "f" ? "$2" : "$1");
function speakAs(x, who) {
  for (const k in x) if (typeof x[k] === "string") x[k] = asWho(x[k], who); else if (x[k] && typeof x[k] === "object") speakAs(x[k], who);
  return x;
}

function distance(a, b) {
  let p = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const r = [i];
    for (let j = 1; j <= b.length; j++) r[j] = Math.min(p[j] + 1, r[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    p = r;
  }
  return p[b.length];
}

/* Возвращает { ok, note }. Опечатка прощается только внутри длинного слова: последняя буква в испанском меняет смысл
   (hablo/habla), а если вышло другое слово из словаря (known), это ошибка. */
function checkTyped(input, answer, known = []) {
  const a = clean(input), b = clean(answer);
  if (!a) return { ok: false, note: "" };
  if (a === b) return { ok: true, note: "" };
  const pa = plain(input), pb = plain(answer);
  if (pa === pb) return { ok: true, note: /ñ/.test(b) && !/ñ/.test(a) ? "Обрати внимание на букву ñ." : "Верно, но проверь ударение." };
  if (pa === pb.replace(ART, "")) return { ok: true, note: "Верно. Учи слово сразу с артиклем." };
  if (ART.test(pa) && ART.test(pb) && pa.replace(ART, "") === pb.replace(ART, "")) return { ok: false, note: "Слово верное, а артикль другой." };
  if (pb.length >= 5 && pa[0] === pb[0] && pa.at(-1) === pb.at(-1) && Math.abs(pa.length - pb.length) < 2 && distance(pa, pb) === 1 && !known.some(k => plain(k) === pa)) return { ok: true, note: "Засчитано, но есть опечатка." };
  return { ok: false, note: "" };
}
/* Фраза под диктовку: ударения и одна мелкая опечатка на 12 букв прощаются */
function checkPhrase(input, answer) {
  const a = plain(input), b = plain(answer), d = distance(a, b);
  if (!a) return { ok: false, note: "" };
  if (!d) return { ok: true, note: clean(input) === clean(answer) ? "" : "Верно, но проверь ударения." };
  return d <= Math.floor(b.length / 18) ? { ok: true, note: "Засчитано, но сравни написание." } : { ok: false, note: "" };
}
/* Насколько распознанная речь похожа на образец: от 0 до 1 */
const likeness = (heard, target) => { const a = plain(heard).replace(/ /g, ""), b = plain(target).replace(/ /g, ""); return b ? Math.max(0, 1 - distance(a, b) / Math.max(a.length, b.length)) : 0; };
const checkBuilt = (tokens, answer) => clean(tokens.join(" ")) === clean(answer);

/* Расписание: iv — интервал в днях, g — 0 не помню, 1 трудно, 2 помню, 3 легко */
const nextInterval = (iv, g) => g === 0 ? 0 : g === 1 ? Math.max(1, Math.round(iv * 1.2)) : g === 2 ? (iv < 1 ? 1 : iv < 3 ? 3 : iv < 7 ? 7 : Math.round(iv * 2.2)) : (iv < 1 ? 7 : Math.max(7, iv * 3));
const gradeWord = (old = {}, g, d) => { const iv = nextInterval(old.iv || 0, g); return { ...old, iv, due: d + iv, f: old.f || d, last: d, lapses: (old.lapses || 0) + (g ? 0 : 1) }; };

/* Слова урока делятся на занятия по 5–7 слов */
function chunks(list, size = 6) {
  const n = Math.max(1, Math.round(list.length / size)), out = [];
  for (let i = 0; i < n; i++) out.push(list.slice(Math.round(i * list.length / n), Math.round((i + 1) * list.length / n)));
  return out;
}
const lessonWords = (c, WORDS) => c.words.flatMap(t => WORDS.filter(w => w.topic === t));
const tokensOf = s => s.split(/\s+/).filter(t => !/^[—–-]$/.test(t));

function pickOthers(w, pool, key, n, rnd) {
  const seen = new Set([clean(w[key])]), out = [];
  for (const x of shuffle(pool, rnd)) { const k = clean(x[key]); if (!seen.has(k)) { seen.add(k); out.push(x); if (out.length === n) break; } }
  return out;
}
const choice = (w, pool, dir, rnd) => ({ type: "choice", dir, word: w, options: shuffle([w, ...pickOthers(w, pool, dir === "ru" ? "es" : "ru", 3, rnd)], rnd) });
const listen = (w, pool, rnd) => ({ type: "listen", word: w, options: shuffle([w, ...pickOthers(w, pool, "es", 3, rnd)], rnd) });
function build(es, ru, extra, rnd) {
  const t = tokensOf(es), have = new Set(t.map(clean));
  const more = shuffle([...new Set(extra.filter(x => !/\p{Lu}/u.test(x)).map(clean))].filter(x => x && !have.has(x)), rnd).slice(0, t.length > 5 ? 1 : 2);
  return { type: "build", es, ru, bank: shuffle([...t, ...more], rnd) };
}

function wordSession(ws, pool, { sound = true, rnd = Math.random } = {}) {
  const half = Math.ceil(ws.length / 2), out = [], ex = ws.filter(w => { const n = tokensOf(w.ex).length; return n >= 3 && n <= 7; });
  const ear = (w, i) => sound && i % 2 ? listen(w, pool, rnd) : choice(w, pool, "es", rnd);
  for (const part of [ws.slice(0, half), ws.slice(half)]) if (part.length) out.push({ type: "meet", words: part }, ...shuffle(part, rnd).map(ear));
  out.push({ type: "pairs", words: shuffle(ws, rnd).slice(0, 5) });
  const all = pool.flatMap(w => tokensOf(w.ex));
  for (const w of shuffle(ex, rnd).slice(0, 2)) out.push(build(w.ex, w.exRu, shuffle(all, rnd).slice(0, 8), rnd));
  for (const w of shuffle(ws, rnd).slice(0, 2)) out.push({ type: "type", word: w });
  return out;
}
const filled = q => q.q.replace("_", q.a).replace(/\s*\([^)]*\)/g, "");
const gap = (g, q, rnd) => ({ type: "gap", g, q, options: shuffle([q.a, ...q.w], rnd) });
/* old — пройденные правила: в конец занятия подмешиваются три задания из них */
function ruleSession(g, old = [], rnd = Math.random) {
  const qs = shuffle(g.q, rnd), mix = shuffle(old.filter(x => x !== g), rnd).slice(0, 3);
  return [{ type: "rule", g }, ...qs.map(q => gap(g, q, rnd)),
    ...qs.filter(q => { const n = tokensOf(filled(q)).length; return n >= 4 && n <= 7; }).slice(0, 2).map(q => ({ ...build(filled(q), q.ru, q.w.flatMap(tokensOf), rnd), g })),
    ...mix.map(x => ({ ...gap(x, shuffle(x.q, rnd)[0], rnd), old: true }))];
}
const hear = (p, pool, rnd) => ({ type: "hear", es: p.es, ru: p.ru, options: shuffle([p.ru, ...pickOthers(p, pool, "ru", 2, rnd).map(x => x.ru)], rnd) });
function phraseSession(key, rnd = Math.random) {
  const fit = key.filter(k => { const n = tokensOf(k.es).length; return n >= 3 && n <= 8; });
  return [{ type: "phrases", list: key.slice(0, 3) }, ...shuffle(key.slice(0, 3), rnd).map(k => hear(k, key, rnd)), { type: "phrases", list: key.slice(3) }, ...shuffle(key.slice(3), rnd).map(k => hear(k, key, rnd)),
    ...shuffle(fit, rnd).slice(0, 3).map(k => build(k.es, k.ru, key.flatMap(x => tokensOf(x.es)), rnd))];
}
/* Все фразы урока с переводом: из них собираются задания на слух */
const lessonPhrases = (c, D) => { const seen = new Set(); return [...c.key, ...lessonWords(c, D.WORDS).map(w => ({ es: w.ex, ru: w.exRu })), ...D.GRAMMAR.filter(g => c.grammar.includes(g.id)).flatMap(g => g.q.map(q => ({ es: filled(q), ru: q.ru })))].filter(p => !seen.has(p.es) && seen.add(p.es)); };
function earSession(list, rnd = Math.random) {
  const len = p => tokensOf(p.es).length, bag = shuffle(list, rnd), words = list.flatMap(p => tokensOf(p.es));
  const take = (n, a, b) => { const out = []; for (let i = 0; i < bag.length && out.length < n;) len(bag[i]) >= a && len(bag[i]) <= b ? out.push(bag.splice(i, 1)[0]) : i++; return out; };
  return [...take(4, 3, 9).map(p => hear(p, list, rnd)), ...take(3, 3, 6).map(p => ({ ...build(p.es, p.ru, shuffle(words, rnd).slice(0, 8), rnd), ear: true })), ...take(2, 2, 4).map(p => ({ type: "dictation", es: p.es, ru: p.ru }))];
}
const storyQuiz = (st, read, rnd) => st.q.map(q => ({ type: "quiz", st, q, read, options: shuffle([q.a, ...q.w], rnd) }));
const storySession = (st, rnd = Math.random) => [{ type: "story", st }, ...storyQuiz(st, false, rnd), { type: "storytext", st }];
function soundSession(snd, rnd = Math.random) {
  const twins = shuffle(snd.pairs, rnd).slice(0, 8).map(p => { const i = rnd() < .5 ? 0 : 1; return { type: "twin", pair: p, target: p[i], g: snd, options: p }; });
  return [{ type: "rule", g: snd }, { type: "twins", pairs: snd.pairs }, ...twins, ...snd.say.map(es => ({ type: "speak", es, ru: "", echo: true }))];
}
const sceneSession = (s, rnd = Math.random) => s.s.flatMap((x, i) => x.u ? [{ type: "reply", scene: s, at: i, options: shuffle([x.u[0], ...x.u.slice(2)], rnd) }] : []).concat({ type: "scene", scene: s });
function speakSession(c, s) {
  return [...s.s.filter(x => x.u).map(x => ({ type: "speak", es: x.u[0], ru: x.u[1] })), { type: "can", c }];
}
/* Повторение: карточки слов вперемешку с заданиями по правилам, по два на правило. Соседние задания по возможности из разных тем */
function reviewSession(words, rules, rnd = Math.random) {
  const twice = rules.map(g => shuffle(g.q, rnd).slice(0, 2).map(q => gap(g, q, rnd))), gaps = [...twice.map(x => x[0]), ...twice.map(x => x[1])].filter(Boolean), cards = words.map(w => ({ type: "card", word: w }));
  const out = [], step = gaps.length ? cards.length / gaps.length : 0;
  gaps.forEach((x, i) => { out.push(...cards.slice(Math.round(i * step), Math.round((i + 1) * step)), x); });
  return gaps.length ? out : cards;
}
/* Проверка раз в месяц: текст на слух и текст для чтения меняются местами, остальное берётся из уроков уровня */
function checkSession(level, turn, D, rnd = Math.random) {
  const xs = D.STORIES.filter(s => s.id.startsWith("x-" + level)), a = xs[turn % 2], b = xs[(turn + 1) % 2], cs = D.COURSE.slice(level === "a1" ? 0 : 12, level === "a1" ? 12 : 24);
  const phrases = shuffle(cs.flatMap(c => lessonPhrases(c, D)).filter(p => { const n = tokensOf(p.es).length; return n >= 3 && n <= 5; }), rnd), rules = shuffle(cs.flatMap(c => c.grammar), rnd).slice(0, 8).map(id => D.GRAMMAR.find(g => g.id === id));
  const mark = (skill, l) => l.map(t => ({ ...t, skill }));
  return [...mark("ear", [{ type: "story", st: a }, ...storyQuiz(a, false, rnd), ...phrases.slice(0, 3).map(p => ({ type: "dictation", es: p.es, ru: p.ru }))]), ...mark("read", storyQuiz(b, true, rnd)),
    ...mark("rule", rules.map(g => gap(g, shuffle(g.q, rnd)[0], rnd))), ...mark("write", [...phrases.slice(3, 6).map(p => build(p.es, p.ru, phrases.slice(7, 12).flatMap(x => tokensOf(x.es)), rnd)), ...shuffle(cs.flatMap(c => lessonWords(c, D.WORDS)).filter(w => w.es.length < 14), rnd).slice(0, 3).map(word => ({ type: "type", word }))]), { type: "tell", level }];
}
/* Дни занятий на этой неделе (с понедельника). d — номер дня от 1970 года, это был четверг */
const weekDays = (list, d) => { const mon = d - (d + 3) % 7; return Array.from({ length: 7 }, (_, i) => list.includes(mon + i)); };

/* Пять частей урока */
function lessonParts(c, D, S) {
  const words = [{ key: `${c.id}-key`, list: c.key }, ...chunks(lessonWords(c, D.WORDS)).map((ws, i) => ({ key: `${c.id}-w${i + 1}`, words: ws }))], snd = D.SOUNDS.find(s => s.id === c.sound);
  const rules = c.grammar.map(id => ({ key: `${c.id}-${id}`, g: D.GRAMMAR.find(g => g.id === id) }));
  const scene = D.SCENES.find(s => s.id === c.scene);
  const parts = [
    { t: "Слова", kind: "words", items: words }, { t: "Правило", kind: "rule", items: rules },
    { t: "На слух", kind: "ear", items: [...(snd ? [{ key: `${c.id}-snd`, snd }] : []), { key: `${c.id}-ear`, ear: true }, { key: `${c.id}-story`, story: D.STORIES.find(s => s.id === c.story) }] },
    { t: "Диалог", kind: "scene", items: [{ key: `${c.id}-scene`, scene }] }, { t: "Речь", kind: "speak", items: [{ key: `${c.id}-speak`, scene }] }
  ];
  for (const p of parts) { for (const it of p.items) it.done = !!S["p-" + it.key]; p.done = p.items.every(it => it.done); }
  return parts;
}
if (typeof module !== "undefined") module.exports = { shuffle, clean, plain, distance, asWho, speakAs, checkTyped, checkPhrase, likeness, checkBuilt, nextInterval, gradeWord, chunks, lessonWords, lessonPhrases, tokensOf, wordSession, phraseSession, ruleSession, earSession, storySession, soundSession, sceneSession, speakSession, reviewSession, checkSession, weekDays, lessonParts, filled };
