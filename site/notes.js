// Подсказки рядом со словом: живые формы глаголов, женский род, частые ловушки для русскоязычных.
const NOTES = {
  "la gente": "По-русски «люди» во множественном числе, а la gente в единственном: la gente es amable, не son.",
  "el agua": "Слово женского рода: el agua fría. Артикль el стоит только ради звучания.",
  "la mano": "Кончается на -o, но женского рода.", "el día": "Кончается на -a, но мужского рода.", "el problema": "Кончается на -a, но мужского рода.", "el mapa": "Кончается на -a, но мужского рода.", "el tema": "Кончается на -a, но мужского рода.", "el planeta": "Кончается на -a, но мужского рода.", "la foto": "Кончается на -o, но женского рода: это сокращение от la fotografía.",
  "la leche": "По-русски «оно», а в испанском женский род: la leche fría.", "la sal": "Женский род, как и в русском.", "el árbol": "По-русски «оно», в испанском мужской род.", "la flor": "По-русски «он», в испанском женский род.",
  "la ropa": "Всегда в единственном числе: la ropa es cara.", "las vacaciones": "Обычно во множественном числе: las vacaciones son cortas.", "los padres": "Это «родители». «Отцы» по-испански звучит так же.",
  "ser": "По-русски «я врач», без глагола. В испанском глагол нужен всегда: soy médico.", "estar": "Где находится и в каком состоянии: está en casa, está cansado.",
  "ir": "«Иду!» в ответ на зов: ¡Voy!, а не vengo.", "venir": "Только сюда, к говорящему. От себя: ir.", "llevar": "Отсюда туда. Сюда, ко мне: traer.",
  "tener hambre": "Дословно «иметь голод»: tengo hambre, а не soy hambre.", "tener sed": "Дословно «иметь жажду»: tengo sed.", "tener suerte": "Дословно «иметь удачу»: tengo suerte.", "el sueño": "«Хочу спать» по-испански «имею сон»: tengo sueño.",
  "gustar": "Дословно «нравиться»: me gusta el café. Не yo gusto.", "saber": "Знать факт или уметь: sé nadar. Быть знакомым: conocer.", "conocer": "Знать человека или место: conozco Madrid. Знать факт: saber.",
  "por qué": "В вопросе два слова с ударением, в ответе одно: porque.", "porque": "Ответ пишется слитно и без ударения. Вопрос: ¿por qué?", "muy": "Перед прилагательным: muy grande. После глагола: mucho.", "mucho": "После глагола: trabajo mucho. Перед прилагательным: muy.",
  "mañana": "Одно слово на два смысла: «завтра» и «утро».", "y": "Перед звуком «и» превращается в e: ruso e inglés.", "o": "Перед звуком «о» превращается в u: siete u ocho.",
  "la planta": "В Испании первый этаж называется planta baja, а primera planta это наш второй.", "quedar": "С друзьями, врачами и встречами: ¿Quedamos a las ocho?", "si": "После si «если» будущее время не ставят: si llueve.",
  "la carta": "В кафе «меню», на почте «письмо».", "solo": "«Только» и «один». Женщина о себе: estoy sola.", "listo": "С estar «готов», с ser «умный»: está listo, es listo.", "el ordenador": "В Латинской Америке говорят la computadora.", "el móvil": "В Латинской Америке говорят el celular.", "el coche": "В Латинской Америке говорят el carro или el auto.", "el piso": "В Испании «квартира» и «этаж». В Латинской Америке квартира это el departamento или el apartamento.", "el zumo": "В Латинской Америке говорят el jugo.", "la patata": "В Латинской Америке говорят la papa."
};
// Формы «я, ты, он» для глаголов, которые нельзя получить по общему правилу
const IRREGULAR = Object.fromEntries(`ser: soy, eres, es
estar: estoy, estás, está
tener: tengo, tienes, tiene
hacer: hago, haces, hace
ir: voy, vas, va
venir: vengo, vienes, viene
querer: quiero, quieres, quiere
poder: puedo, puedes, puede
saber: sé, sabes, sabe
conocer: conozco, conoces, conoce
decir: digo, dices, dice
ver: veo, ves, ve
gustar: me gusta, te gusta, le gusta
dormir: duermo, duermes, duerme
acostarse: me acuesto, te acuestas, se acuesta
salir: salgo, sales, sale
volver: vuelvo, vuelves, vuelve
empezar: empiezo, empiezas, empieza
entender: entiendo, entiendes, entiende
cerrar: cierro, cierras, cierra
dar: doy, das, da
poner: pongo, pones, pone
pensar: pienso, piensas, piensa
vestirse: me visto, te vistes, se viste
despertarse: me despierto, te despiertas, se despierta
probarse: me pruebo, te pruebas, se prueba
jugar: juego, juegas, juega
fregar: friego, friegas, friega
encender: enciendo, enciendes, enciende
seguir: sigo, sigues, sigue
reír: río, ríes, ríe
freír: frío, fríes, fríe
probar: pruebo, pruebas, prueba
elegir: elijo, eliges, elige
recoger: recojo, recoges, recoge
parecerse: me parezco, te pareces, se parece
preferir: prefiero, prefieres, prefiere
perderse: me pierdo, te pierdes, se pierde
encontrar: encuentro, encuentras, encuentra
nacer: nazco, naces, nace
morir: muero, mueres, muere
conducir: conduzco, conduces, conduce
volar: vuelo, vuelas, vuela
perder: pierdo, pierdes, pierde
conseguir: consigo, consigues, consigue
crecer: crezco, creces, crece
recordar: recuerdo, recuerdas, recuerda
soñar: sueño, sueñas, sueña
caerse: me caigo, te caes, se cae
sonar: sueno, suenas, suena
oír: oigo, oyes, oye
devolver: devuelvo, devuelves, devuelve
contar: cuento, cuentas, cuenta
pedir: pido, pides, pide
enviar: envío, envías, envía
parecer: parezco, pareces, parece
importar: me importa, te importa, le importa
interesar: me interesa, te interesa, le interesa
molestar: me molesta, te molesta, le molesta
envolver: envuelvo, envuelves, envuelve
repetir: repito, repites, repite
construir: construyo, construyes, construye
aprobar: apruebo, apruebas, aprueba
tener hambre: tengo hambre, tienes hambre, tiene hambre
tener sed: tengo sed, tienes sed, tiene sed
tener suerte: tengo suerte, tienes suerte, tiene suerte
ir a la compra: voy a la compra, vas a la compra, va a la compra
venir bien: me viene bien, te viene bien, le viene bien
echar de menos: echo de menos, echas de menos, echa de menos`.split("\n").map(l => l.split(": ")));
const NOT_VERB = new Set(["ayer", "anteayer", "ocurrir", "durar"]);
function verbForms(es) {
  if (IRREGULAR[es]) return IRREGULAR[es];
  const m = /^([a-záéíóúñü]+)(ar|er|ir)(se)?$/.exec(es);
  if (!m || NOT_VERB.has(es) || m[1].length < 2 && es !== "oír") return "";
  const [, r, v, se] = m, e = v === "ar" ? ["o", "as", "a"] : ["o", "es", "e"];
  return e.map((x, i) => (se ? ["me ", "te ", "se "][i] : "") + r + x).join(", ");
}
const PAIRED = new Set(`rico barato caro abierto pequeño bueno malo bonito nuevo viejo cansado contento enfermo frío rojo blanco negro ruso extranjero primero medio lento rápido amarillo ocupado incluido simpático alto bajo guapo casado soltero solo tranquilo fresco salado maduro rubio moreno delgado serio divertido aburrido tímido vago otro largo corto ancho estrecho cómodo moderno antiguo limpio sucio lleno vacío famoso pequeñito travieso propio enfadado nervioso sorprendido extraño sano necesario seguro listo doscientos quinientos juntos trabajador inglés francés español`.split(" "));
const PEOPLE = new Set("el hermano,el amigo,el vecino,el camarero,el médico,el ingeniero,el profesor,el jefe,el compañero,el tío,el primo,el conductor,el pasajero,el maestro,el alumno,el invitado,el niño,el hijo,el gato,el perro".split(","));
const toFem = s => s.replace(/^el /, "la ").replace(/és$/, "esa").replace(/ñol$/, "ñola").replace(/or$/, "ora").replace(/os$/, "as").replace(/o$/, "a").replace(/jefe$/, "jefa");
/* Подсказки к слову: [подпись, испанский текст] или просто строка */
function hints(es) {
  const out = [], v = verbForms(es);
  if (v) out.push(["Я, ты, он", v]);
  if (PAIRED.has(es) || PEOPLE.has(es)) out.push(["Женский род", toFem(es)]);
  if (NOTES[es]) out.push(["", NOTES[es]]);
  return out;
}
if (typeof module !== "undefined") module.exports = { NOTES, hints, verbForms, PAIRED, PEOPLE, toFem };
