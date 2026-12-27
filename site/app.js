{
const $ = id => document.getElementById(id);
const main = $("main");
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
const D = { WORDS, GRAMMAR, SCENES, STORIES, SOUNDS, COURSE };
const day = () => { const d = new Date(); return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); };
const plural = (n, a, b, c) => n + " " + (n % 10 === 1 && n % 100 !== 11 ? a : n % 10 > 1 && n % 10 < 5 && (n % 100 < 12 || n % 100 > 14) ? b : c);
let toastT; const toast = m => { const t = $("toast"); t.textContent = m; t.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => t.hidden = true, 3000); };

/* Вид: размер текста и тема, запоминаются в этом браузере. Пустое значение — как в системе */
const LOOKS = [["size", "Размер текста", [["", "Обычный"], ["l", "Крупный"]]], ["theme", "Тема", [["", "Как в системе"], ["light", "Светлая"], ["dark", "Тёмная"]]]];
let look = {}; try { look = JSON.parse(localStorage.getItem("es-look")) || {}; } catch {}
const dress = () => { for (const k of ["size", "theme"]) if (look[k]) document.documentElement.dataset[k] = look[k]; };
dress();

/* Прогресс: одна запись на слово (w-…, own-…), часть урока (p-…), правило (g-…), диалог (d-…). Ключ тот же, что в тренажёре */
const KEY = "es-trainer-v1";
let S = {}; try { S = JSON.parse(localStorage.getItem(KEY)) || {}; } catch {}
/* Человек говорит о себе в мужском или женском роде: выбор хранится вместе с прогрессом */
speakAs(D, S.me?.who === "f" ? "f" : "m");
let warned = false;
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { if (!warned) toast("Браузер не сохраняет прогресс. Проверь приватный режим."); warned = true; } };
const put = (id, doc) => { S[id] = { ...doc, t: Date.now() }; save(); later(); };

/* Вход: ник помним, чтобы не спрашивать сервер на каждом экране. Прогресс уходит на сервер через несколько секунд после изменения */
let nick = ""; try { nick = localStorage.getItem("es-user") || ""; } catch {}
const setNick = n => { nick = n; try { n ? localStorage.setItem("es-user", n) : localStorage.removeItem("es-user"); } catch {} $("who").textContent = n || "Войти"; };
let syncT, synced = ""; const later = () => { if (!nick) return; clearTimeout(syncT); syncT = setTimeout(sync, 4000); };
async function sync() {
  if (!nick) return; clearTimeout(syncT); const who = S.me?.who;
  try { const o = await api("sync", { data: S }); merge(JSON.stringify(o.data), true); synced = "ok"; if (S.me?.who !== who && !document.body.classList.contains("playing")) location.reload(); }
  catch (e) { synced = e.message; if (e.status === 401) { setNick(""); toast("Вход устарел. Войди снова, чтобы прогресс сохранялся."); } }
}
const markDay = () => { const d = day(), a = S.days?.list || []; if (!a.includes(d)) put("days", { list: [...a, d] }); };
const own = () => Object.entries(S).filter(([k, v]) => k.startsWith("own-") && !v.del && v.es).map(([id, v]) => ({ id, topic: "Мои слова", es: v.es, ru: v.ru, ex: v.ex || "", exRu: "" }));
const all = () => [...own(), ...WORDS];
const due = () => all().filter(w => S[w.id]?.f && S[w.id].due <= day()).sort((a, b) => S[a.id].due - S[b.id].due);
const parts = c => lessonParts(c, D, S);
const dueRules = () => GRAMMAR.filter(g => S[g.id] && (!S[g.id].f || S[g.id].due <= day())).sort((a, b) => (S[a.id].due || 0) - (S[b.id].due || 0));
const nextStep = () => { for (const [i, c] of COURSE.entries()) for (const p of parts(c)) { const it = p.items.find(x => !x.done); if (it) return { i, c, p, it }; } return null; };

/* Озвучка. Все фразы курса записаны в voice/lesson-N.mp3, voice.js говорит, где какая. Файл урока грузится целиком,
   фраза вырезается в память: так звук работает без сети и на iPhone, где испанского голоса может не быть.
   Голос устройства нужен только для своих слов. */
const synth = window.speechSynthesis; synth?.getVoices();
const voice = () => { const v = synth?.getVoices() || []; return v.find(x => /^es[-_]ES/i.test(x.lang)) || v.find(x => /^es/i.test(x.lang)); };
const canHear = t => !!VOICE[t] || !!voice();
const player = new Audio(), packs = {}; player.preload = "auto";
let stop = () => {}, turn = 0, clip = "", ready = false;
/* Если сайт обновился, пока страница открыта, запись на сервере уже другая: вместо чужой фразы просим обновить страницу */
const sizeOf = n => Math.max(...Object.values(VOICE).filter(x => x[0] === n).map(x => x[1] + x[2]));
const load = n => packs[n] ||= fetch(`voice/lesson-${n}.mp3?v=${VOICE_V[n]}`).then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(b => { if (b.byteLength !== sizeOf(n)) throw Error("old"); return packs[n].data = b; }).catch(e => { delete packs[n]; throw e; });
const warm = n => { load(n).catch(() => {}); };
/* iPhone разрешает звук только после касания: на первом нажатии проигрываем тишину тем же плеером */
document.addEventListener("click", () => {
  if (ready) return; ready = true; if (clip) return;
  const h = new DataView(new ArrayBuffer(844)); [[0, "RIFF"], [8, "WAVE"], [12, "fmt "], [36, "data"]].forEach(([o, t]) => [...t].forEach((c, k) => h.setUint8(o + k, c.charCodeAt(0))));
  h.setUint32(4, 836, true); h.setUint32(16, 16, true); h.setUint16(20, 1, true); h.setUint16(22, 1, true); h.setUint32(24, 8000, true); h.setUint32(28, 16000, true); h.setUint16(32, 2, true); h.setUint16(34, 16, true); h.setUint32(40, 800, true);
  clip = URL.createObjectURL(new Blob([h], { type: "audio/wav" })); player.src = clip; player.play().catch(() => {});
}, true);
const hush = () => { turn++; player.pause(); synth?.cancel(); stop(); };
async function speak(text) {
  hush(); const me = turn, at = VOICE[text];
  if (!at) {
    const v = voice(); if (!v) return toast("Для этого слова нет записи, а на устройстве нет испанского голоса");
    return new Promise(r => { const u = new SpeechSynthesisUtterance(text); u.voice = v; u.lang = v.lang; u.rate = .85; u.onend = u.onerror = r; synth.speak(u); setTimeout(r, 1500 + text.length * 160); });
  }
  try {
    if (!packs[at[0]]?.data) await load(at[0]);
    if (me !== turn) return;
    URL.revokeObjectURL(clip); clip = URL.createObjectURL(new Blob([packs[at[0]].data.slice(at[1], at[1] + at[2])], { type: "audio/mpeg" }));
    const end = new Promise(r => { stop = player.onended = player.onerror = r; });
    player.src = clip; await player.play(); await end;
  } catch (e) { if (me === turn) toast(e?.message === "old" ? "Сайт обновился. Обнови страницу, чтобы звук совпадал с текстом." : e?.name === "NotAllowedError" ? "Нажми «Послушать»: браузер не даёт включить звук сам" : "Звук не загрузился. Проверь интернет и нажми ещё раз."); }
}
const say = (t, label = "Послушать") => `<button class="quiet" data-say="${esc(t)}">${label}</button>`;

/* Главная */
const who = () => `<fieldset class="who"><legend>О себе говорю как</legend>${[["m", "он"], ["f", "она"]].map(([v, n]) => `<button data-who="${v}" aria-pressed="${(S.me?.who || "m") === v}">${n}</button>`).join("")}</fieldset>`;
const goal = () => S.me?.goal || 5;
const week = () => { const l = weekDays(S.days?.list || [], day()), n = l.filter(Boolean).length; return `<div class="week"><span class="days" role="img" aria-label="Занятий на этой неделе: ${n} из ${goal()}">${["П", "В", "С", "Ч", "П", "С", "В"].map((x, i) => `<i class="${l[i] ? "on" : ""}">${x}</i>`).join("")}</span><span>${n >= goal() ? "Цель недели выполнена" : `На этой неделе ${n} из ${plural(goal(), "дня", "дней", "дней")}`}</span></div>`; };
const lastCheck = () => Math.max(0, ...Object.keys(S).filter(k => k.startsWith("x-")).map(k => +k.slice(2)));
const pathList = (from, to, n) => `<ol class="path" start="${from + 1}">${COURSE.slice(from, to).map((c, j) => { const i = from + j, ps = parts(c), k = ps.filter(p => p.done).length; return `<li><a href="#lesson-${i + 1}" class="${n?.i === i ? "now" : ""}"><i>${i + 1}</i><span><b lang="es">${esc(c.es)}</b>${esc(c.ru)}<br>${k === ps.length ? `<span class="done">Пройден</span>` : `<span class="soft">${esc(c.can)}</span>`}</span>${k && k < ps.length ? segs(ps) : ""}</a></li>`; }).join("")}</ol>`;
function home() {
  const n = nextStep(), d = due().length, g = dueRules().length, days = S.days?.list?.length || 0, known = WORDS.filter(w => S[w.id]?.f).length, skills = COURSE.filter(c => S["p-" + c.id + "-speak"]).length;
  const fresh = !known && !days, at = n ? n.i : COURSE.length - 1, line = COURSE[at].key[0];
  warm(at + 1);
  const go = n ? `<button class="main" data-start="${n.i}|${n.it.key}">${fresh ? "Начать первый урок" : `Продолжить: ${n.p.t.toLowerCase()}`}</button>` : `<a class="btn main" href="#review">Повторить пройденное</a>`;
  const again = [d && plural(d, "слово", "слова", "слов"), g && plural(g, "правило", "правила", "правил")].filter(Boolean).join(" и ");
  main.innerHTML = `<section class="hero"><div class="wrap">${fresh ? `<h1 class="pitch">Испанский с нуля для тех, кто говорит по-русски</h1><p class="ru">Объясняем через русский: где нужен артикль, чем leía отличается от leí и почему pedir не «пидир».</p>${who()}<div class="row">${go}</div>`
    : `<p>${n ? `Урок ${n.i + 1} из ${COURSE.length}. ${esc(n.c.ru)}` : `Все ${COURSE.length} урока пройдены`}</p><h1 lang="es">${esc(line.es)}</h1><p class="ru">${esc(line.ru)}</p><div class="row">${go}<button class="btn2" data-say="${esc(line.es)}">Послушать фразу</button></div>${again ? `<a class="due" href="#review">Повторить ${again}</a>` : ""}`}</div></section>
  <div class="wrap">${fresh ? `<ul class="plus"><li><b>Пять частей в уроке</b>Слова, правило, слух, диалог и речь. Одно занятие занимает около пяти минут.</li><li><b>Ничего не забывается</b>И слова, и правила возвращаются в повторении через день, потом реже.</li><li><b>Спокойный темп</b>Без рекламы, «жизней» и штрафов за ошибки.</li></ul>`
    : `${week()}<div class="facts"><span><b>${known}</b>из ${WORDS.length} слов начато</span><span><b>${skills}</b>из ${COURSE.length} разговорных задач</span><span><b>${days}</b>${plural(days, "день", "дня", "дней").replace(/^\d+ /, "")} занятий</span></div>`}
  ${skills >= 3 && day() - lastCheck() >= 30 ? `<p class="tip"><a class="btn" href="#check">Проверить себя</a><span>Раз в месяц полезно узнать, что ты уже умеешь.</span></p>` : ""}
  <h2 class="sec">Основы A1</h2>${pathList(0, 12, n)}<h2 class="sec">Основные темы A2</h2>${pathList(12, 24, n)}
  <p class="soft honest">Курс даёт базу: около ${Math.floor(WORDS.length / 50) * 50} слов и главные правила. Сам по себе он уровень A2 не даёт. Для него нужны ещё живая речь, видео и чтение: ссылки есть в разделе <a href="#more">«Ещё»</a>.</p></div>`;
}

const segs = ps => { const k = ps.filter(p => p.done).length; return `<span class="segs" role="img" aria-label="Пройдено частей: ${k} из ${ps.length}">${ps.map((_, j) => `<span class="${j < k ? "on" : ""}"></span>`).join("")}</span>`; };

/* Урок */
function lesson(i) {
  const c = COURSE[i], ps = parts(c); warm(i + 1);
  const label = (p, it, k) => it.list ? "Главные фразы" : it.words ? `Слова ${k}` : it.g ? it.g.t : it.snd ? `Звуки: ${it.snd.t.toLowerCase()}` : it.ear ? "Фразы на слух" : it.story ? `История: ${it.story.t}` : p.kind === "scene" ? it.scene.t : "Сказать вслух";
  const hint = { words: `6 фраз и ${plural(lessonWords(c, WORDS).length, "слово", "слова", "слов")}, по 5–7 за занятие`, rule: "Короткое объяснение и упражнения", ear: "Сначала слушаешь, потом видишь текст", scene: "Выбери, что ответить", speak: "Те же фразы, но своим голосом" };
  main.innerHTML = `<div class="wrap lesson"><div class="big"><div><span class="soft">Урок ${i + 1}. ${esc(c.ru)}</span><h1 lang="es">${esc(c.es)}</h1></div><p>В конце ты сможешь: ${esc(c.can[0].toLowerCase() + c.can.slice(1))}.</p>${segs(ps)}</div>
  <div>${ps.map(p => `<section class="part"><header><h2>${p.t}</h2>${p.done ? '<span class="done">Готово</span>' : `<span class="soft">${hint[p.kind]}</span>`}</header><div class="row">${p.items.map((it, k) => `<button data-start="${i}|${it.key}" class="${it.done ? "good" : ""}">${esc(label(p, it, k))}${it.done ? " ✓" : ""}</button>`).join("")}</div></section>`).join("")}
  <section class="part"><header><h2>Разговор</h2>${S["p-" + c.id + "-talk"] ? '<span class="done">Цель достигнута</span>' : `<span class="soft">По желанию: ${esc(c.talk[0].toLowerCase() + c.talk.slice(1))}</span>`}</header><div class="row"><a class="btn" href="#talk-${i + 1}">Поговорить с программой</a></div></section></div></div>`;
}

/* Занятие: очередь заданий. Ошибка возвращает задание в конец, но не больше двух раз */
let ses = null, fresh = false;
function start(i, key) {
  const c = COURSE[i]; let part, it;
  for (const p of parts(c)) { const x = p.items.find(y => y.key === key); if (x) { part = p; it = x; } }
  if (!it) return;
  warm(i + 1);
  const pool = WORDS.filter(w => S[w.id]?.f || lessonWords(c, WORDS).includes(w));
  const tasks = it.list ? phraseSession(it.list) : it.words ? wordSession(it.words, pool, { sound: true }) : it.g ? ruleSession(it.g, GRAMMAR.filter(g => S[g.id])) : it.snd ? soundSession(it.snd) : it.ear ? earSession(lessonPhrases(c, D)) : it.story ? storySession(it.story) : part.kind === "scene" ? sceneSession(it.scene) : speakSession(c, it.scene);
  ses = { i, c, part, it, tasks, n: 0, total: tasks.length, miss: new Set(), rules: {}, right: 0, tries: 0, st: null };
  open();
}
const open = () => { document.body.classList.add("playing"); if (location.hash !== "#go") location.hash = "go"; else route(); };
const task = () => ses.tasks[ses.n];
const QUIZ = new Set(["choice", "listen", "pairs", "build", "type", "gap", "reply", "hear", "quiz", "twin", "dictation"]);
function answer(ok, note = "", right = "", sound = "") {
  const t = task(); ses.st = { ...ses.st, fb: { ok, note, right, sound } };
  ses.tries++; if (ok) ses.right++;
  if (t.skill) { const k = ses.skill[t.skill] ||= [0, 0]; k[1]++; if (ok) k[0]++; }
  if (t.type === "gap" && !t.again) { const k = ses.rules[t.g.id] ||= [0, 0]; k[1]++; if (ok) k[0]++; }
  if (!ok && !ses.exam) {
    if (t.word) ses.miss.add(t.word.id);
    if ((t.again || 0) < 2) { const r = retry(t); ses.tasks.push({ ...r, again: (t.again || 0) + 1 }); ses.total++; }
  }
  if (sound && canHear(sound)) speak(sound);
  draw(); $("next")?.focus();
}
function retry(t) {
  if (t.word) { const pool = WORDS.filter(w => S[w.id]?.f || w.topic === t.word.topic); return { type: "choice", dir: t.type === "choice" && t.dir === "es" ? "ru" : "es", word: t.word, options: shuffle([t.word, ...shuffle(pool.filter(w => w.id !== t.word.id && w.ru !== t.word.ru && w.es !== t.word.es)).slice(0, 3)]) }; }
  if (t.options) return { ...t, options: shuffle(t.options) };
  if (t.bank) return { ...t, bank: shuffle(t.bank) };
  return t;
}
function next() {
  hush(); stopRec(); ses.n++; ses.st = null;
  if (ses.n >= ses.tasks.length) finish(); else { draw(); auto(); }
  scrollTo(0, 0);
}
const heard = t => t.type === "listen" || (t.type === "choice" && t.dir === "es") ? t.word.es : t.type === "hear" || t.type === "dictation" || t.ear || t.echo ? t.es : t.type === "twin" ? t.target.es : "";
const auto = () => { const x = task() && heard(task()); if (x && canHear(x)) speak(x); };
function finish() {
  const { it, part } = ses, d = day();
  /* Правило оценивается по первым ответам: всё верно, половина или ничего */
  const rate = id => { const [ok, n] = ses.rules[id]; return ok === n ? 2 : ok * 2 >= n ? 1 : 0; };
  if (ses.exam) { put("x-" + d, { lvl: ses.exam === "a1" ? 1 : 2, ...Object.fromEntries(Object.entries(ses.skill).map(([k, [a, b]]) => [k, Math.round(a / b * 100)])) }); markDay(); sync(); ses.end = true; return draw(); }
  if (ses.review) { for (const id in ses.rules) put(id, gradeWord(S[id], rate(id), d)); if (ses.tries) markDay(); sync(); ses.end = true; return draw(); }
  if (it.words) for (const w of it.words) if (!S[w.id]?.f) put(w.id, gradeWord(S[w.id], ses.miss.has(w.id) ? 1 : 2, d));
  if (it.g) { const old = S[it.g.id] || {}; put(it.g.id, { ...(old.f ? old : gradeWord(old, Math.max(1, rate(it.g.id)), d)), best: Math.max(old.best || 0, ses.first ?? 0) }); }
  if (part.kind === "scene") put(it.scene.id, { done: true });
  put("p-" + it.key, { done: true }); markDay(); sync(); ses.end = true; draw();
}
const LET = ["á", "é", "í", "ó", "ú", "ü", "ñ", "¿", "¡"];
const opt = (list, cls, right) => { const s = ses.st || {}; return `<div class="opts ${cls}">${list.map(([v, html, es], k) => `<button data-pick="${k}" ${es ? 'lang="es"' : ""} ${s.fb ? "disabled" : ""} class="${s.fb ? v === right ? "good" : s.pick === k ? "wrong" : "" : ""}"><kbd>${k + 1}</kbd>${html}</button>`).join("")}</div>`; };
const replay = es => `<button data-say="${esc(es)}">Послушать ещё раз</button>`;
const mic = s => navigator.mediaDevices?.getUserMedia && window.MediaRecorder ? `<button data-act="rec">${rec?.on ? "Остановить запись" : s.url ? "Записать заново" : "Записать себя"}</button>` : "";
const field = () => { const s = ses.st ||= {}; return `<form id="tf"><input id="ti" lang="es" aria-label="Ответ по-испански" autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="done" value="${esc(s.val)}" ${s.fb ? "readonly" : ""}><div class="keys">${LET.map(x => `<button type="button" data-let="${x}" ${s.fb ? "disabled" : ""}>${x}</button>`).join("")}</div></form>`; };
const VIEW = {
  meet: t => `<h2>Новые слова</h2><div class="meet">${t.words.map(w => `<div><b lang="es">${esc(w.es)}</b><span class="tr">${esc(w.ru)}</span><span class="ex"><span lang="es">${esc(w.ex)}</span><span class="soft">${esc(w.exRu)}</span>${hints(w.es).map(h => Array.isArray(h) && h[0] ? `<span class="hint">${h[0]}: <span lang="es">${esc(h[1])}</span></span>` : `<span class="hint">${esc(h[1])}</span>`).join("")}</span>${say(w.es)}</div>`).join("")}</div>`,
  phrases: t => `<h2>Готовые фразы</h2><p class="soft">Запомни целиком, не разбирая по словам. Правила придут позже.</p><div class="meet">${t.list.map(k => `<div><b lang="es">${esc(k.es)}</b><span class="tr">${esc(k.ru)}</span>${say(k.es)}</div>`).join("")}</div>`,
  hear: t => `<h2>Послушай и выбери, что это значит</h2><div>${replay(t.es)}</div>${opt(t.options.map(o => [o, esc(o)]), "", t.ru)}`,
  twins: t => `<h2>Послушай пары</h2><p class="soft">Слова отличаются одним звуком. Нажимай по очереди.</p><div class="twins">${t.pairs.map(p => `<div>${p.map(x => `<button data-say="${esc(x.es)}"><span><b lang="es">${esc(x.es)}</b><small>${esc(x.ru)}</small></span></button>`).join("")}</div>`).join("")}</div>`,
  twin: t => `<h2>Какое слово прозвучало?</h2><div>${replay(t.target.es)}</div>${opt(t.options.map(x => [x.es, `<span><span lang="es">${esc(x.es)}</span><small>${esc(x.ru)}</small></span>`]), "", t.target.es)}`,
  story: t => `<h2>История на слух</h2><p class="word small">${esc(t.st.t.replace(/^Проверка A\d: /, ""))}</p><p>Послушай один или два раза. Не нужно понимать каждое слово: лови, кто, где и что случилось. Текст покажем после вопросов.</p><div><button data-act="playall">Прослушать историю</button></div>`,
  quiz: t => `${t.read ? `<h2>Прочитай и ответь</h2><p class="read" lang="es">${t.st.s.map(x => esc(x.es)).join(" ")}</p>` : `<h2>Ответь по истории</h2><div><button class="quiet" data-act="playall">Прослушать ещё раз</button></div>`}<p class="phrase">${esc(t.q.q)}</p>${opt(t.options.map(o => [o, esc(o)]), "", t.q.a)}`,
  storytext: t => `<h2>Текст истории</h2><div><button data-act="playall">Прослушать с текстом</button></div><div class="lines">${t.st.s.map(x => `<button data-say="${esc(x.es)}"><span><span lang="es">${esc(x.es)}</span><small>${esc(x.ru)}</small></span></button>`).join("")}</div>`,
  dictation: t => `<h2>Напиши, что слышишь</h2><div>${replay(t.es)}</div>${field()}`,
  tell: t => { const s = ses.st ||= {}; return `<h2 class="ask">Расскажи о себе вслух, около минуты</h2><p>${t.level === "a1" ? "Как тебя зовут, откуда ты, где работаешь, что любишь делать." : "Как прошла неделя, что нового случилось, каким было твоё детство и какие у тебя планы."}</p><p class="soft">Запись останется на этом устройстве. Через месяц можно будет сравнить.</p><div class="row">${mic(s)}</div>${s.url ? `<audio controls src="${s.url}"></audio>` : ""}`; },
  rule: t => `<h2 class="ask">${esc(t.g.t)}</h2><p class="phrase">${t.g.note}</p>`,
  choice: t => t.dir === "ru" ? `<h2>Как это по-испански?</h2><p class="word">${esc(t.word.ru)}</p>${opt(t.options.map(w => [w.id, esc(w.es), 1]), "", t.word.id)}` : `<h2>Что это значит?</h2><div><p class="word" lang="es">${esc(t.word.es)}</p>${say(t.word.es)}</div>${opt(t.options.map(w => [w.id, esc(w.ru)]), "", t.word.id)}`,
  listen: t => `<h2>Что ты слышишь?</h2><div><button data-say="${esc(t.word.es)}">Послушать ещё раз</button></div>${opt(t.options.map(w => [w.id, esc(w.es), 1]), "", t.word.id)}`,
  gap: t => { const f = ses.st?.fb; return `<h2>Вставь пропущенное</h2><div><p class="phrase" lang="es">${esc(t.q.q).replace("_", f ? `<b>${esc(t.q.a)}</b>` : `<b class="gap" aria-label="пропуск">&nbsp;</b>`)}</p><p class="soft">${esc(t.q.ru)}</p></div>${opt(t.options.map(o => [o, esc(o), 1]), "", t.q.a)}`; },
  reply: t => { const past = t.scene.s.slice(0, t.at), f = ses.st?.fb; return `<div class="talk">${past.slice(-3).map(bub).join("")}</div><h2 class="ask">${esc(t.scene.s[t.at].u[1])}</h2>${opt(t.options.map(o => [o, esc(o), 1]), "", t.scene.s[t.at].u[0])}`; },
  scene: t => `<h2>Диалог целиком</h2><div class="talk">${t.scene.s.map(bub).join("")}</div><div><button data-act="playall">Прослушать целиком</button></div>`,
  pairs: t => { const s = ses.st ||= { l: shuffle(t.words), r: shuffle(t.words), ok: [], a: null, b: null, bad: 0 }; const b = (w, side) => `<button data-pair="${side}|${w.id}" ${side === "a" ? 'lang="es"' : ""} ${s.ok.includes(w.id) ? "disabled" : ""} aria-pressed="${s[side] === w.id}" class="${s.ok.includes(w.id) ? "good" : s[side] === w.id ? "sel" : ""}">${esc(side === "a" ? w.es : w.ru)}</button>`; return `<h2>Соедини пары</h2><div class="opts two">${s.l.map((w, k) => b(w, "a") + b(s.r[k], "b")).join("")}</div>`; },
  build: t => { const s = ses.st ||= { put: [] }; return `${t.ear ? `<h2>Собери, что слышишь</h2><div>${replay(t.es)}</div>` : `<h2>Собери фразу</h2><p class="phrase">${esc(t.ru)}</p>`}<div class="slot" aria-label="Твоя фраза" lang="es">${s.put.map((k, n) => `<button data-out="${n}" ${s.fb ? "disabled" : ""}>${esc(t.bank[k])}</button>`).join("")}</div><div class="bank" lang="es">${t.bank.map((x, k) => `<button data-in="${k}" class="${s.put.includes(k) ? "used" : ""}" ${s.fb ? "disabled" : ""}>${esc(x)}</button>`).join("")}</div>`; },
  type: t => `<h2>Напиши по-испански</h2><p class="word">${esc(t.word.ru)}</p>${field()}`,
  speak: t => { const s = ses.st ||= {}, full = t.echo || s.show; return `${t.echo ? `<h2>Повтори вслух</h2><p class="word" lang="es">${esc(t.es)}</p>` : `<h2 class="ask">${esc(t.ru)}</h2><p class="soft">Сначала скажи вслух сам${S.me?.who === "f" ? "а" : ""}, потом сравни с образцом.</p>`}${s.show && !t.echo ? `<p class="phrase" lang="es"><b>${esc(t.es)}</b></p>` : ""}<div class="row">${full ? say(t.es, "Послушать образец") : ""}${mic(s)}${s.url ? `<button data-act="hear" ${s.wait ? "disabled" : ""}>${s.wait ? "Слушаю…" : "Проверить речь"}</button>` : ""}</div>${s.url ? `<audio controls src="${s.url}"></audio>${s.said == null ? `<p class="soft">Для проверки запись уйдёт в сервис распознавания Cloudflare. Сайт её не сохраняет.</p>` : ""}` : ""}${s.said != null ? `<div class="verdict" role="status"><b>${s.like >= .85 ? "Понятно!" : s.like >= .6 ? "Почти понятно" : "Программа не разобрала"}</b><p>Услышано: <span lang="es">${esc(s.said || "тишина")}</span></p><p class="soft">${s.like >= .85 ? "Программа узнала фразу. Акцент она не оценивает, поэтому сравни себя с образцом." : "Послушай образец и попробуй медленнее. Программа тоже ошибается, особенно на коротких словах."}</p></div>` : ""}`; },
  can: t => `<h2>Проверка урока</h2><p class="phrase">${esc(t.c.can)}.</p><p>Сделай это вслух, без подсказок. Не важно, если с ошибками: главное, чтобы тебя поняли.</p>`,
  card: t => { const s = ses.st ||= {}, iv = S[t.word.id]?.iv || 0, ru = iv >= 3; return `<h2>${ru ? "Вспомни по-испански" : "Вспомни перевод"}</h2><div>${ru ? `<p class="word">${esc(t.word.ru)}</p>` : `<p class="word" lang="es">${esc(t.word.es)}</p>`}</div>${s.show ? `<div>${ru ? `<p class="word" lang="es">${esc(t.word.es)}</p>` : `<p class="phrase">${esc(t.word.ru)}</p>`}${t.word.ex ? `<p style="margin-top:8px"><span lang="es">${esc(t.word.ex)}</span><span class="soft exru">${esc(t.word.exRu)}</span></p>` : ""}${say(t.word.es)}</div>` : ""}`; }
};
const bub = x => x.b ? `<div class="bub"><span lang="es">${x.b[0]}</span><small>${x.b[1]}</small></div>` : `<div class="bub me" lang="es">${x.u[0]}</div>`;
const ivText = n => n < 1 ? "сейчас" : n < 30 ? n + " дн." : Math.round(n / 30) + " мес.";
function foot(t) {
  const s = ses.st || {}, f = s.fb, btn = (l, a = "next", dis) => `<div class="row"><button class="main" id="next" data-act="${a}" ${dis ? "disabled" : ""}>${l}</button></div>`;
  if (f) return `<div class="foot ${f.ok ? "ok" : "no"}" role="status"><div class="say"><strong>${f.ok ? "Верно" : "Пока нет"}</strong>${f.right ? `<div>${f.ok ? "" : "Правильно: "}<span lang="es">${esc(f.right)}</span></div>` : ""}${f.note ? `<div class="note">${esc(f.note)}</div>` : ""}${!f.ok && t.g ? `<details><summary>Вспомнить правило</summary><p>${t.g.note}</p></details>` : ""}</div>${btn("Дальше")}</div>`;
  if (t.type === "card") return `<div class="foot">${s.show ? `<div class="grades">${["Не помню", "Трудно", "Помню", "Легко"].map((l, g) => `<button data-grade="${g}" class="${g === 2 ? "main" : ""}">${l}<small>${ivText(nextInterval(S[t.word.id]?.iv || 0, g))}</small></button>`).join("")}</div>` : btn("Показать ответ", "show")}</div>`;
  if (t.type === "speak") return `<div class="foot">${s.show || t.echo ? `<div class="row"><button data-act="again">Ещё раз</button><button class="main" id="next" data-act="next">Получилось</button></div>` : btn("Показать образец", "show")}</div>`;
  if (t.type === "build") return `<div class="foot">${btn("Проверить", "check", !s.put?.length)}</div>`;
  if (t.type === "type" || t.type === "dictation") return `<div class="foot"><div class="row"><button data-act="skip">Не знаю</button><button class="main" id="next" data-act="check">Проверить</button></div></div>`;
  if (t.type === "can") return `<div class="foot"><div class="row"><button data-act="quit">Вернусь позже</button><button class="main" id="next" data-act="next">Получилось</button></div></div>`;
  if (!QUIZ.has(t.type)) return `<div class="foot">${btn({ scene: "Закончить", storytext: "Закончить", tell: "Закончить", story: "К вопросам", twins: "Проверить себя" }[t.type] || "Понятно, дальше")}</div>`;
  return "";
}
function draw() {
  if (!ses) return;
  const { i, c } = ses, ps = c ? parts(c) : [], done = ps.map(p => p.done);
  const side = `<aside class="side">${c ? `<h3 lang="es">${esc(c.es)}</h3><span class="soft">Урок ${i + 1}. ${esc(c.ru)}</span><ol>${parts(c).map(p => `<li class="${p.kind === ses.part.kind ? "now" : ""}">${p.t}${p.done ? " ✓" : ""}</li>`).join("")}</ol>` : `<h3>${ses.exam ? "Проверка" : "Повторение"}</h3><p class="soft">${ses.exam ? "Ошибки здесь не повторяются: важен первый ответ." : "Пробел показывает ответ, цифры 1–4 ставят оценку."}</p>`}</aside>`;
  if (ses.end && ses.exam) {
    main.innerHTML = `${side}<div class="play"><div class="task finish"><h1>Проверка закончена</h1>${bars(S["x-" + day()])}<p>${weak(S["x-" + day()])}</p></div><div class="foot"><div class="row"><a class="btn main" id="next" href="#check">К результатам</a></div></div></div>`;
    return $("next").focus();
  }
  if (ses.end) {
    const n = nextStep(), k = done.filter(Boolean).length, w = ses.it?.words?.length;
    main.innerHTML = `${side}<div class="play"><div class="task finish"><h1>${!c ? "Повторение закончено" : k === ps.length ? "Урок пройден" : ses.part.items.every(x => S["p-" + x.key]) ? "Часть урока пройдена" : "Занятие пройдено"}</h1><p>${ses.tries ? `Верных ответов: ${ses.right} из ${ses.tries}. ` : ""}${w ? `${plural(w, "слово", "слова", "слов")} вернутся в повторении.`.replace(/слово вернутся/, "слово вернётся") : ""}</p>${c ? `${segs(ps)}<p class="soft">Пройдено частей урока: ${k} из ${ps.length}</p>` : ""}</div><div class="foot"><div class="row"><a class="btn" href="#${c ? "lesson-" + (i + 1) : "home"}">${c ? "К уроку" : "На главную"}</a>${n && c ? `<button class="main" id="next" data-start="${n.i}|${n.it.key}">Следующее занятие</button>` : ""}</div></div></div>`;
    return $("next")?.focus();
  }
  const t = task();
  main.innerHTML = `${side}<div class="play"><div class="top"><button class="quiet" data-act="quit" aria-label="Закрыть занятие">Закрыть</button><div class="track" role="progressbar" aria-label="Пройдено" aria-valuemin="0" aria-valuemax="${ses.total}" aria-valuenow="${ses.n}"><i style="width:${ses.n / ses.total * 100}%"></i></div></div><div class="task">${VIEW[t.type](t)}</div>${foot(t)}</div>`;
  if ((t.type === "type" || t.type === "dictation") && !ses.st.fb) $("ti").focus({ preventScroll: true });
}
function pick(k) {
  const t = task(); if (ses.st?.fb || !t.options?.[k]) return; ses.st = { pick: k }; const o = t.options[k];
  if (t.word) {
    const ok = o.id === t.word.id;
    return answer(ok, ok ? "" : `«${o.es}» значит «${o.ru}».`, `${t.word.es} = ${t.word.ru}`, t.word.es);
  }
  if (t.type === "gap") { if (!t.again && o === t.q.a) ses.first = (ses.first || 0) + 1; return answer(o === t.q.a, "", filled(t.q), filled(t.q)); }
  if (t.type === "hear") return answer(o === t.ru, `${t.es} = ${t.ru}`, "", t.es);
  if (t.type === "quiz") return answer(o === t.q.a, o === t.q.a ? "" : `Верный ответ: ${t.q.a}`);
  if (t.type === "twin") return answer(o === t.target, "", `${t.target.es} = ${t.target.ru}`, t.target.es);
  const r = t.scene.s[t.at].u[0]; answer(o === r, "", r, r);
}
function check() {
  const t = task(), s = ses.st;
  if (t.type === "build") { const ok = checkBuilt(s.put.map(k => t.bank[k]), t.es); return answer(ok, t.ear ? t.ru : "", t.es, t.es); }
  s.val = $("ti").value; if (!s.val.trim()) return toast("Напиши ответ или нажми «Не знаю»");
  if (t.type === "dictation") { const r = checkPhrase(s.val, t.es); return answer(r.ok, [r.note, t.ru].filter(Boolean).join(" "), t.es, t.es); }
  const r = checkTyped(s.val, t.word.es, all().map(w => w.es)), same = !r.ok && all().find(w => clean(w.ru) === clean(t.word.ru) && checkTyped(s.val, w.es).ok);
  answer(r.ok || !!same, same ? "Так тоже можно." : r.note, t.word.es, t.word.es);
}
function pair(side, id) {
  const t = task(), s = ses.st; s[side] = s[side] === id ? null : id;
  if (side === "a" && s.a) speak(t.words.find(w => w.id === id).es);
  if (s.a && s.b) {
    if (s.a === s.b) s.ok.push(s.a); else { s.bad++; ses.miss.add(s.a); toast("Не пара, попробуй ещё"); }
    s.a = s.b = null;
  }
  if (s.ok.length === t.words.length) { ses.tries++; ses.right += s.bad ? 0 : 1; s.fb = { ok: true, note: s.bad ? "Слова с ошибками вернутся в повторении раньше." : "", right: "" }; }
  draw(); s.fb ? $("next").focus() : main.querySelector(`[data-pair="${side}|${CSS.escape(id)}"]`)?.focus();
}
/* Запись остаётся в памяти страницы. В распознавание она уходит только по кнопке «Проверить речь» */
let rec = null;
const stopRec = () => { if (rec?.on) { rec.drop = true; rec.r.stop(); } };
async function capture(alive, done, max) {
  if (rec?.on) return rec.r.stop();
  hush();
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    if (!alive()) return stream.getTracks().forEach(x => x.stop());
    const r = new MediaRecorder(stream), buf = []; const me = rec = { r, on: true }, timer = setTimeout(() => me.on && r.stop(), max * 1000);
    r.ondataavailable = e => buf.push(e.data);
    r.onstop = () => { me.on = false; clearTimeout(timer); stream.getTracks().forEach(x => x.stop()); if (!me.drop && alive()) done(new Blob(buf, { type: r.mimeType })); };
    r.start(); return true;
  } catch { toast("Нет доступа к микрофону. Можно просто сказать вслух."); }
}
async function record() {
  const mine = ses.st, tell = task().type === "tell";
  if (await capture(() => ses?.st === mine, async blob => {
    if (mine.url) URL.revokeObjectURL(mine.url); mine.url = URL.createObjectURL(blob); mine.blob = blob; mine.said = null; draw();
    if (tell) try { await tapes.put({ id: day(), blob }); } catch { toast("Браузер не сохранил запись"); }
  }, tell ? 120 : 15) === true) draw();
}
async function listenTo(blob) { return (await api("hear", { audio: await toBase64(blob) })).text; }
async function judge() {
  if (!nick) return toast("Проверка речи работает после входа. Кнопка «Войти» вверху главной страницы.");
  const s = ses.st, t = task(); s.wait = true; draw();
  try { const x = await listenTo(s.blob); s.said = x; s.like = likeness(x, t.es); } catch (e) { toast(e.message); }
  s.wait = false; if (ses?.st === s) draw();
}
let playing = 0;
async function playAll(s) { const me = ++playing; for (const x of s.s) { if (me !== playing || !ses) return; await speak(x.es || (x.b || x.u)[0]); } }
function quit() { const h = ses?.c ? "lesson-" + (ses.i + 1) : "home"; location.hash = h; }

/* Повторение */
function review() {
  const list = due(), rules = dueRules(), later = [...all(), ...GRAMMAR].filter(w => S[w.id]?.f && S[w.id].due > day()).map(w => S[w.id].due);
  const what = [list.length && plural(list.length, "слово", "слова", "слов"), rules.length && plural(rules.length, "правило", "правила", "правил")].filter(Boolean).join(" и ");
  main.innerHTML = `<div class="wrap page"><h1>Повторение</h1>${what ? `<p>Сегодня пора вспомнить ${what}. За один подход до 15 слов и 4 правил, вперемешку.</p><p style="margin-top:18px"><button class="main" data-act="review">Начать</button></p>` : `<p>${later.length ? `На сегодня всё. Ближайшее повторение через ${ivText(Math.min(...later) - day())}` : "Слова и правила появятся здесь после первого занятия. Каждое вернётся через день, потом реже."}</p><p style="margin-top:18px"><a class="btn main" href="#home">К курсу</a></p>`}</div>`;
}
const run = (tasks, more) => { ses = { tasks, n: 0, total: tasks.length, miss: new Set(), rules: {}, skill: {}, right: 0, tries: 0, st: null, ...more }; open(); };
function startReview() { const tasks = reviewSession(due().slice(0, 15), dueRules().slice(0, 4)); if (tasks.length) run(tasks, { review: true }); }

/* Проверка раз в месяц */
const SKILL = { ear: "Слух", read: "Чтение", rule: "Грамматика", write: "Письмо" };
const bars = x => `<dl class="bars">${Object.entries(SKILL).map(([k, n]) => `<div><dt>${n}</dt><dd><span class="track"><i style="width:${x?.[k] || 0}%"></i></span>${x?.[k] ?? 0}%</dd></div>`).join("")}</dl>`;
const weak = x => { const l = Object.keys(SKILL).filter(k => (x?.[k] || 0) < 70); return l.length ? `Ниже 70%: ${l.map(k => SKILL[k].toLowerCase()).join(", ")}. На это стоит потратить следующий месяц.` : "Все навыки не ниже 70%. Можно идти дальше."; };
const dateOf = d => new Date(d * 864e5).toLocaleDateString("ru-RU", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
let urls = [];
async function exam() {
  const past = Object.keys(S).filter(k => k.startsWith("x-")).sort((a, b) => b.slice(2) - a.slice(2));
  main.innerHTML = `<div class="wrap page stack"><h1>Проверка</h1><p>Около 10 минут: история на слух, чтение, правила, письмо и рассказ о себе. Проходи раз в месяц и сравнивай с прошлым разом.</p><p class="soft">Это внутренняя проверка по темам курса, а не экзамен на сертификат.</p>
  <div class="row"><button class="main" data-exam="a1">Проверить A1</button><button data-exam="a2">Проверить A2</button></div>
  ${past.length ? `<h2 class="sec">Результаты</h2>${past.map(k => `<section><h3>${dateOf(+k.slice(2))}, A${S[k].lvl}</h3>${bars(S[k])}</section>`).join("")}` : ""}<div id="tapes"></div></div>`;
  warm(25);
  let l = []; try { l = await tapes.all(); } catch {}
  const box = $("tapes"); if (!box || !l.length) return;
  urls.forEach(u => URL.revokeObjectURL(u)); urls = l.map(x => URL.createObjectURL(x.blob));
  box.innerHTML = `<h2 class="sec">Рассказы о себе</h2><p class="soft">Хранятся только на этом устройстве.</p>${l.map((x, i) => `<div class="tape"><b>${dateOf(x.id)}</b><audio controls src="${urls[i]}"></audio><button class="quiet" data-tape="${x.id}">Удалить</button></div>`).join("")}`;
}
const startExam = level => run(checkSession(level, Object.keys(S).filter(k => k.startsWith("x-") && S[k].lvl === +level[1]).length, D), { exam: level });

/* Разговор с программой. Текст разговора живёт только на этой странице */
let chat = null;
function talk(i) {
  const c = COURSE[i]; if (chat?.i !== i) chat = { i, list: [], wait: false, done: false, text: "" };
  const s = c.scene && SCENES.find(x => x.id === c.scene);
  main.innerHTML = `<div class="wrap page chat"><a href="#lesson-${i + 1}">К уроку ${i + 1}</a><h1>Разговор</h1><p class="goal"><b>Задача:</b> ${esc(c.talk)}.</p>
  ${!nick ? `<p>Разговор работает после входа: так мы держим его бесплатным. Нужны только ник и пароль.</p><p><a class="btn main" href="#account">Войти или создать аккаунт</a></p>` : `<div class="talk" id="talk" aria-live="polite">${chat.list.length ? "" : `<p class="soft">Начни первым: например, «${esc(i > 5 ? "Hola, ¿qué tal?" : "¡Hola! Buenos días.")}» Собеседника играет программа, и она может ошибаться.</p>`}${chat.list.map((x, k) => x.who === "me" ? `<div class="bub me" lang="es">${esc(x.text)}</div>${x.fix ? `<div class="fix"><b>Лучше так:</b> <span lang="es">${esc(x.fix)}</span>${x.why ? `<br>${esc(x.why)}` : ""}</div>` : ""}` : `<div class="bub"><span lang="es">${esc(x.text)}</span>${x.open ? `<small>${esc(x.ru)}</small>` : ""}<div class="row">${canHear(x.text) ? `<button class="quiet" data-say="${esc(x.text)}">Послушать</button>` : ""}${x.ru && !x.open ? `<button class="quiet" data-tr="${k}">Перевод</button>` : ""}</div></div>`).join("")}${chat.wait ? `<p class="soft">Собеседник отвечает…</p>` : ""}</div>
  ${chat.done ? `<div class="verdict" role="status"><b>Цель достигнута</b><p>Можно продолжать разговор или вернуться к уроку.</p></div>` : ""}
  <form id="say"><label>Твоя реплика<textarea id="line" lang="es" rows="2" maxlength="300" ${chat.wait ? "disabled" : ""}>${esc(chat.text)}</textarea></label><div class="row">${navigator.mediaDevices?.getUserMedia && window.MediaRecorder ? `<button type="button" data-act="dictate" ${chat.wait ? "disabled" : ""}>${rec?.on ? "Остановить" : "Сказать голосом"}</button>` : ""}<button class="main" ${chat.wait ? "disabled" : ""}>Отправить</button></div></form><p class="soft">Реплики и голос обрабатывает ИИ Cloudflare. Сайт их не сохраняет. Не пиши личных данных.</p>`}</div>`;
  warm(i + 1);
}
const here = i => location.hash === "#talk-" + (i + 1);
async function reply(text) {
  const me = chat, line = { who: "me", text }; me.list.push(line); me.text = ""; me.wait = true; talk(me.i);
  try {
    const o = await api("talk", { lesson: COURSE[me.i].id, talk: me.list.map(x => ({ who: x.who, text: x.text })) });
    line.fix = o.fix; line.why = o.why; me.list.push({ who: "you", text: o.reply, ru: o.ru });
    if (o.done && !me.done) { me.done = true; put("p-" + COURSE[me.i].id + "-talk", { done: true }); markDay(); }
    me.wait = false; if (chat === me && here(me.i)) { talk(me.i); $("talk").lastElementChild.scrollIntoView({ block: "nearest" }); if (canHear(o.reply)) speak(o.reply); }
  } catch (e) { me.list.pop(); me.text = text; me.wait = false; if (e.status === 401) setNick(""); toast(e.message); if (chat === me && here(me.i)) talk(me.i); }
}
async function dictate() {
  const me = chat; me.text = $("line").value;
  if (await capture(() => chat === me && here(me.i), async blob => { me.wait = true; talk(me.i); try { me.text = (await listenTo(blob)) || me.text; } catch (e) { toast(e.message); } me.wait = false; if (here(me.i)) { talk(me.i); $("line").focus(); } }, 15) === true) talk(me.i);
}

/* Аккаунт */
let door = "login", code = "";
const pw = (id, l, a) => `<label>${l}<input id="${id}" name="${a}" type="password" autocomplete="${a}" autocapitalize="off" autocorrect="off" spellcheck="false" minlength="8" maxlength="100" required></label>`;
function account() {
  const nickIn = `<label>Ник<input id="aNick" name="username" type="text" autocomplete="username" autocapitalize="off" autocorrect="off" spellcheck="false" minlength="3" maxlength="24" required></label>`;
  main.innerHTML = `<div class="wrap page stack">${code ? `<h1>Сохрани код</h1><p>Это единственный способ вернуться, если забудешь пароль. Почту мы не спрашиваем, поэтому письмо прислать не сможем.</p><p class="word small code">${esc(code)}</p><div class="row"><button data-act="copycode">Скопировать код</button><button class="main" data-act="codeok">Код сохранён</button></div>`
    : nick ? `<h1>${esc(nick)}</h1><p>${synced === "ok" ? "Прогресс сохранён на сервере." : synced ? `Прогресс пока только на этом устройстве: ${esc(synced[0].toLowerCase() + synced.slice(1))}` : "Прогресс сохраняется на сервере после каждого занятия."}</p><div class="row"><button data-act="syncnow">Сохранить сейчас</button><button data-act="logout">Выйти</button></div><h2 class="sec">Удалить аккаунт</h2><p>Ник и прогресс будут стёрты с сервера сразу и навсегда. На этом устройстве прогресс останется.</p><form data-door="remove" method="post"><input name="username" autocomplete="username" value="${esc(nick)}" readonly hidden>${pw("aPass", "Пароль", "current-password")}<div><button>Удалить аккаунт</button></div></form>`
    : `<h1>${{ login: "Войти", signup: "Создать аккаунт", recover: "Новый пароль" }[door]}</h1><p>${{ login: "Вход нужен, чтобы прогресс был на всех устройствах, и для разговора с программой. Заниматься можно и без него.", signup: "Нужны только ник и пароль. Не бери в ник настоящие имя и фамилию.", recover: "Введи ник, код, который был при регистрации, и новый пароль." }[door]}</p>
    <form id="f-${door}" data-door="${door}" method="post" action="#account">${nickIn}${door === "recover" ? `<label>Код восстановления<input id="aCode" autocomplete="off" autocapitalize="characters" required></label>` : ""}${pw("aPass", door === "login" ? "Пароль" : "Пароль, не короче 8 знаков", door === "login" ? "current-password" : "new-password")}${door === "signup" ? `<label class="agree"><input type="checkbox" id="aAgree" required><span>Понимаю, <a href="#privacy">какие данные хранятся</a>, и соглашаюсь с этим</span></label>` : ""}<div><button class="main">${{ login: "Войти", signup: "Создать аккаунт", recover: "Сменить пароль" }[door]}</button></div></form>
    <div class="row">${[["login", "У меня есть аккаунт"], ["signup", "Создать аккаунт"], ["recover", "Не помню пароль"]].filter(x => x[0] !== door).map(([d, n]) => `<button class="quiet" data-turn="${d}">${n}</button>`).join("")}</div>`}</div>`;
}
async function enter(form) {
  const how = form.dataset.door, b = form.querySelector("button"), name = nick || $("aNick").value; b.disabled = true;
  try {
    const key = await stretch(name, $("aPass").value);
    if (how === "remove") { await api("remove", { key }); setNick(""); door = "login"; toast("Аккаунт удалён"); return account(); }
    const o = await api(how, { nick: name, key, code: $("aCode")?.value, agree: $("aAgree")?.checked });
    code = o.code || ""; setNick(o.nick);
    /* Форма исчезает, и меняется запись в истории: по этому iPhone и браузеры понимают, что вход удался, и предлагают сохранить пароль */
    account(); history.replaceState({ in: 1 }, "", "#account"); await sync();
    if (location.hash === "#account" && !code) account();
  } catch (e) { toast(e.message); b.disabled = false; }
}
function privacy() {
  main.innerHTML = `<div class="wrap page stack"><h1>Какие данные хранятся</h1>
  <h2>Без аккаунта</h2><p>Прогресс, настройки и записи голоса лежат только в этом браузере. На сервер ничего не уходит.</p>
  <h2>С аккаунтом</h2><ul class="links"><li>Ник и прогресс занятий.</li><li>Пароль и код восстановления только в виде необратимых хешей. Сам пароль не покидает твоё устройство.</li><li>Счётчики обращений, чтобы защитить вход от подбора. Вместо адреса в сети хранится его хеш, который меняется каждый день.</li></ul>
  <p>Имя, почту и телефон сайт не спрашивает. Пожалуйста, не указывай их в нике, своих словах и разговорах.</p>
  <h2>Разговор и проверка речи</h2><p>Текст реплик и запись голоса уходят в ИИ-сервис Cloudflare, только когда ты нажимаешь кнопку. Сайт их не сохраняет.</p>
  <h2>Где это лежит</h2><p>На серверах Cloudflare за пределами России. Ни рекламы, ни счётчиков посещений, ни сторонних кнопок входа на сайте нет. Одна cookie нужна только для входа.</p>
  <h2>Как удалить</h2><p>Кнопка «Удалить аккаунт» стирает ник и прогресс с сервера. Забрать прогресс можно в разделе <a href="#more">«Ещё»</a>.</p><p><a class="btn" href="#account">К аккаунту</a></p></div>`;
}
function grade(g) {
  const w = task().word; put(w.id, gradeWord(S[w.id], g, day())); markDay(); ses.tries++; if (g) ses.right++;
  else { ses.tasks.push({ type: "card", word: w }); ses.total++; }
  next();
}

/* Слова */
let find = "";
const wordRows = () => { const f = plain(find); return all().filter(w => !f || plain(w.es + " " + w.ru).includes(f)).map(w => { const s = S[w.id]; return `<div class="w"><div><b lang="es">${esc(w.es)}</b>${esc(w.ru)}<small>${esc(w.topic)}. ${s?.f ? s.due <= day() ? "Пора повторить" : "Повтор через " + ivText(s.due - day()) : "Ещё не начато"}</small></div>${say(w.es)}${w.id.startsWith("own-") ? `<button class="quiet" data-del="${esc(w.id)}">Удалить</button>` : ""}</div>`; }).join("") || "<p>Ничего не нашлось. Попробуй другую форму слова.</p>"; };
function words() {
  main.innerHTML = `<div class="wrap page"><h1>Слова</h1><details ${own().length ? "" : ""}><summary>Добавить своё слово</summary><form id="add"><label>По-испански<input id="aEs" lang="es" autocapitalize="off" required maxlength="80"></label><label>По-русски<input id="aRu" required maxlength="120"></label><label>Пример, если есть<input id="aEx" lang="es" maxlength="200"></label><button class="main">Добавить слово</button></form></details>
  <label style="margin:14px 0">Поиск<input id="find" type="search" autocapitalize="off" value="${esc(find)}"></label><div id="list">${wordRows()}</div></div>`;
}

/* Ещё: материалы и перенос прогресса */
const LINKS = [
  ["Слушать и смотреть", [["https://www.youtube.com/playlist?list=PLA5UIoabheFM7agDaTy7VItg8vu_UuFs6", "Super Easy Spanish", "короткие ролики для начинающих, с субтитрами"], ["https://www.languagetransfer.org/courses", "Language Transfer", "аудиокурс на английском, отвечаешь вслух"], ["https://holamundo.ru/listening", "¡Hola, mundo!", "аудиоуроки с объяснениями на русском"]]],
  ["Читать", [["https://holamundo.ru/reading", "Тексты A1 и A2", "с переводом на русский"], ["https://lingua.com/spanish/reading/", "Lingua.com", "короткие тексты с вопросами"]]],
  ["Заниматься глубже", [["https://www.open.edu/openlearn/languages/getting-started-spanish-1/content-section-overview", "Getting started with Spanish", "курс Открытого университета, на английском"], ["https://stepik.org/course/72211/promo", "Вводный курс на Stepik", "на русском"]]]
];
function more() {
  main.innerHTML = `<div class="wrap page stack"><h1>Ещё</h1>
  <p class="row"><a class="btn main" href="#check">Проверить себя</a><a class="btn" href="#account">${nick ? `Аккаунт: ${esc(nick)}` : "Войти или создать аккаунт"}</a></p>
  <h2>О себе и цели</h2>${who()}<fieldset><legend>Дней в неделю</legend>${[3, 5, 7].map(n => `<button data-goal="${n}" aria-pressed="${goal() === n}">${n}</button>`).join("")}</fieldset>
  <form id="bell"><label>Напоминать каждый день в<input id="at" type="time" value="19:30" required></label><div><button>Добавить в календарь</button></div></form><p class="soft">Откроется событие для календаря телефона. Отключить его можно там же.</p>
  <h2>Чтение с экрана</h2>${LOOKS.map(([k, t, l]) => `<fieldset><legend>${t}</legend>${l.map(([v, n]) => `<button data-look="${k}|${v}" aria-pressed="${(look[k] || "") === v}">${n}</button>`).join("")}</fieldset>`).join("")}
  <h2 class="sec">Бесплатные материалы</h2>${LINKS.map(([t, l]) => `<h3>${t}</h3><ul class="links">${l.map(([u, n, d]) => `<li><a href="${u}" rel="noopener noreferrer" target="_blank">${n}</a>, ${d}</li>`).join("")}</ul>`).join("")}
  <h2 class="sec">Карточки для Anki</h2><p>Колода с 199 словами курса. В Anki слова озвучивает голос устройства.</p><p><a class="btn" href="anki/spanish-a1.apkg" download>Скачать колоду</a></p>
  <h2 class="sec">Уроки звуков</h2><p class="soft">Они есть в уроках 1–6, а повторить можно отсюда.</p><div class="row">${COURSE.map((c, i) => [c, i]).filter(x => x[0].sound).map(([c, i]) => `<button data-start="${i}|${c.id}-snd">${esc(SOUNDS.find(s => s.id === c.sound).t)}</button>`).join("")}</div>
  <h2 class="sec">Об озвучке</h2><p>Фразы курса записаны синтезом речи с произношением Испании. Голос собеседника в диалогах обучен на записях <a href="https://datashare.ed.ac.uk/handle/10283/574" rel="noopener noreferrer" target="_blank">Sharvard Corpus</a> (<a href="https://creativecommons.org/licenses/by/3.0/" rel="noopener noreferrer" target="_blank">CC BY 3.0</a>).</p>
  <h2 class="sec">Перенести прогресс</h2><p>Проще всего <a href="#account">войти в аккаунт</a> на обоих устройствах. Без аккаунта скопируй код здесь и вставь там.</p>
  <div class="row"><button data-act="copy">Скопировать код</button></div><label>Код с другого устройства<textarea id="code" rows="3"></textarea></label><div class="row"><button data-act="paste">Добавить прогресс из кода</button></div>
  <p><a href="#privacy">Какие данные хранятся</a></p></div>`;
}
/* Чужой код проверяем: берём только известные виды записей и простые поля. Более поздняя запись побеждает */
function merge(text, quiet) {
  const o = JSON.parse(text); let n = 0;
  if (!o || typeof o !== "object" || Array.isArray(o)) throw 0;
  for (const [k, v] of Object.entries(o)) {
    if (!/^(w|g|d|p|x|own)-[\w-]{1,80}$|^(days|me)$/.test(k) || !v || typeof v !== "object") continue;
    const c = {};
    for (const f of ["iv", "due", "f", "last", "lapses", "best", "t", "goal", "lvl", "ear", "read", "rule", "write"]) if (Number.isFinite(v[f])) c[f] = v[f];
    for (const f of ["done", "del"]) if (v[f] === true) c[f] = true;
    if (k === "me" && (v.who === "m" || v.who === "f")) c.who = v.who;
    if (k.startsWith("own-")) for (const f of ["es", "ru", "ex"]) if (typeof v[f] === "string") c[f] = v[f].slice(0, 200);
    if (k === "days") { if (!Array.isArray(v.list)) continue; S.days = { list: [...new Set([...(S.days?.list || []), ...v.list.filter(Number.isInteger)])].sort((a, b) => a - b), t: S.days?.t || c.t || 1 }; n++; continue; }
    if (S[k] && (S[k].t || 0) >= (c.t || 0)) continue;
    c.t ||= 1; S[k] = c; n++;
  }
  save(); if (!quiet) later();
  return n;
}

/* События */
const ACT = {
  next, check, quit, rec: record, hear: judge, dictate, review: startReview,
  show() { const s = ses.st ||= {}; stopRec(); s.show = true; draw(); const t = task(); if (canHear(t.es || t.word.es)) speak(t.es || t.word.es); (main.querySelector(".foot .main"))?.focus(); },
  again() { ses.tasks.push(task()); ses.total++; next(); },
  skip() { const t = task(), es = t.es || t.word.es; ses.st.val = $("ti").value; answer(false, t.ru || "", es, es); },
  playall() { playAll(task().scene || task().st); },
  async syncnow() { await sync(); if (location.hash === "#account") account(); if (synced === "ok") toast("Прогресс сохранён"); },
  async logout() { await sync(); if (synced !== "ok" && nick) return toast("Сначала нужно сохранить прогресс, а связи с сервером нет"); try { await api("logout"); } catch (e) { return toast(e.message); } try { localStorage.removeItem(KEY); } catch {} S = {}; setNick(""); location.hash = "home"; location.reload(); },
  async copycode() { try { await navigator.clipboard.writeText(code); toast("Код скопирован"); } catch { toast("Не получилось. Выдели код и скопируй вручную."); } },
  codeok() { code = ""; location.hash = "home"; },
  async copy() { const t = JSON.stringify(S); try { await navigator.clipboard.writeText(t); toast("Код скопирован"); } catch { $("code").value = t; $("code").select(); toast("Скопируй код из поля вручную"); } },
  paste() { const v = $("code").value.trim(); if (!v) return toast("Сначала вставь код в поле"); try { const n = merge(v); $("code").value = ""; toast(n ? `Добавлено записей: ${n}` : "Нового прогресса в коде нет"); } catch { toast("Код не читается. Скопируй его целиком ещё раз."); } }
};
document.addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b || b.disabled) return; const d = b.dataset;
  if (d.say) { playing++; speak(d.say); }
  else if (d.start) { const [i, k] = d.start.split("|"); start(+i, k); }
  else if (d.pick) pick(+d.pick);
  else if (d.pair) { const [s, id] = d.pair.split("|"); pair(s, id); }
  else if (d.in) { ses.st.put.push(+d.in); draw(); main.querySelector(".bank button:not(.used)")?.focus(); }
  else if (d.out) { ses.st.put.splice(+d.out, 1); draw(); }
  else if (d.let) { const x = $("ti"), p = x.selectionStart ?? x.value.length; x.setRangeText(d.let, p, x.selectionEnd ?? p, "end"); x.focus(); }
  else if (d.grade) grade(+d.grade);
  else if (d.who) { put("me", { ...S.me, who: d.who }); clearTimeout(syncT); nick ? sync().finally(() => location.reload()) : location.reload(); }
  else if (d.goal) { put("me", { ...S.me, goal: +d.goal }); more(); main.querySelector(`[data-goal="${d.goal}"]`).focus(); }
  else if (d.exam) startExam(d.exam);
  else if (d.tape) { if (b.dataset.sure) tapes.del(+d.tape).then(exam); else { b.dataset.sure = 1; b.textContent = "Точно удалить?"; } }
  else if (d.tr) { chat.list[d.tr].open = true; chat.text = $("line").value; talk(chat.i); }
  else if (d.turn) { door = d.turn; account(); $("aNick").focus(); }
  else if (d.del) { put(d.del, { del: true }); $("list").innerHTML = wordRows(); toast("Слово удалено"); }
  else if (d.look) { const [k, v] = d.look.split("|"); look[k] = v; delete document.documentElement.dataset[k]; dress(); try { localStorage.setItem("es-look", JSON.stringify(look)); } catch {} more(); main.querySelector(`[data-look="${d.look}"]`).focus(); }
  else if (d.act) ACT[d.act]();
});
document.addEventListener("submit", e => {
  e.preventDefault();
  if (e.target.dataset.door) return enter(e.target);
  if (e.target.id === "say") { const t = $("line").value.trim(); if (t && !chat.wait) reply(t); return; }
  if (e.target.id === "bell") { location.href = "api/reminder.ics?t=" + $("at").value.replace(":", ""); return; }
  if (e.target.id === "tf") { if (!ses.st.fb) check(); }
  if (e.target.id === "add") {
    const es = $("aEs").value.trim(), ru = $("aRu").value.trim(), ex = $("aEx").value.trim(); if (!es || !ru) return;
    if (all().some(w => clean(w.es) === clean(es))) return toast("Такое слово уже есть");
    const d = day(); put("own-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), { es, ru, ex, f: d, due: d, iv: 0 });
    e.target.reset(); $("aEs").focus(); $("list").innerHTML = wordRows(); toast("Слово добавлено в повторение");
  }
});
document.addEventListener("input", e => { if (e.target.id === "find") { find = e.target.value; $("list").innerHTML = wordRows(); } });
document.addEventListener("keydown", e => {
  if (!ses || ses.end || !document.body.classList.contains("playing") || e.ctrlKey || e.metaKey || e.altKey || e.target.matches("input,textarea,summary,audio")) return;
  const t = task(), s = ses.st || {};
  if (/^[1-4]$/.test(e.key)) { if (t.type === "card" && s.show) grade(+e.key - 1); else if (t.options) pick(+e.key - 1); }
  else if (e.key === " " && !e.target.matches("button")) { e.preventDefault(); if (t.type === "card" && !s.show) ACT.show(); else if (t.word) speak(t.word.es); else if (heard(t)) speak(heard(t)); }
  else if (e.key === "Enter" && !e.target.matches("button,a")) { e.preventDefault(); $("next")?.click(); }
});
function route() {
  if (fresh && !(location.hash === "#go" && ses)) return location.reload();
  const h = location.hash.slice(1), m = /^(lesson|talk)-(\d+)$/.exec(h), go = h === "go" && ses;
  if (!go) { stopRec(); playing++; hush(); ses = null; }
  document.body.classList.toggle("playing", !!go);
  const at = m && COURSE[m[2] - 1] ? m[2] - 1 : -1, pages = { home, review, words, more, check: exam, account, privacy }, v = at < 0 && Object.hasOwn(pages, h) ? h : "home", tab = ["check", "account", "privacy"].includes(v) ? "more" : v;
  document.querySelectorAll("nav a").forEach(a => a.hash === "#" + tab ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
  if (go) { draw(); auto(); } else if (at >= 0) (m[1] === "talk" ? talk : lesson)(at); else pages[v]();
  scrollTo(0, 0);
}
addEventListener("hashchange", () => { route(); if (!document.body.classList.contains("playing")) main.focus({ preventScroll: true }); });
setNick(nick); route(); sync();
if ("serviceWorker" in navigator && location.protocol === "https:" && !/claude/.test(location.hostname)) {
  /* Новая версия включается сама, как только закончено занятие */
  if (navigator.serviceWorker.controller) navigator.serviceWorker.addEventListener("controllerchange", () => { fresh = true; if (location.hash === "" || location.hash === "#home") location.reload(); });
  navigator.serviceWorker.register("sw.js").catch(() => {});
}
}
