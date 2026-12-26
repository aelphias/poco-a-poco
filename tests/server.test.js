const test = require("node:test"), assert = require("node:assert");
const load = () => import("data:text/javascript;base64," + require("node:fs").readFileSync(__dirname + "/../server/_worker.js").toString("base64"));

test("прогресс с двух устройств складывается", async () => {
  const { mix } = await load();
  const a = { "w-hola": { iv: 3, t: 10 }, days: { list: [1, 3], t: 5 }, "own-a": { es: "sol", t: 1 } }, b = { "w-hola": { iv: 1, t: 9 }, "w-si_": { iv: 1, t: 1 }, days: { list: [2, 3], t: 7 }, "own-a": { del: true, t: 2 }, __proto__x: { t: 1 }, "чужое": { t: 1 }, "w-x": "нет" };
  assert.deepEqual(mix(a, b), { "w-hola": { iv: 3, t: 10 }, "w-si_": { iv: 1, t: 1 }, days: { list: [1, 2, 3], t: 7 }, "own-a": { del: true, t: 2 } });
  assert.deepEqual(mix(mix(a, b), b), mix(a, b)); assert.equal(Object.keys(mix({}, { "own-big": { es: "x".repeat(2000), t: 1 } })).length, 0);
});
test("ответ собеседника разбирается, мнимые исправления убираются", async () => {
  const { parseTalk } = await load();
  assert.deepEqual(parseTalk('```json\n{"reply":"¡Hola!","ru":"Привет!","fix":"No, gracias.","why":"запятая","done":false}\n```', "no gracias"), { reply: "¡Hola!", ru: "Привет!", fix: "", why: "", done: false });
  assert.equal(parseTalk({ reply: "Sí", fix: "Quiero un café" }, "quiere un café").fix, "Quiero un café"); assert.throws(() => parseTalk("нет", "x")); assert.throws(() => parseTalk({}, "x"));
});
