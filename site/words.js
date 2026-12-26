// Тема, затем строки: испанский | русский | пример | перевод примера.
// [cansado/cansada]: слева говорит мужчина, справа женщина. Нужный вариант подставляет speakAs из logic.js.
const WORDS_RAW = `
# Знакомство и вежливость
hola|привет|¡Hola! ¿Qué tal?|Привет! Как дела?
buenos días|доброе утро|Buenos días, señora.|Доброе утро, сеньора.
buenas tardes|добрый день (после обеда)|Buenas tardes, ¿en qué puedo ayudarle?|Добрый день, чем могу помочь?
buenas noches|добрый вечер, спокойной ночи|Buenas noches, hasta mañana.|Спокойной ночи, до завтра.
adiós|до свидания|Adiós, Marta.|До свидания, Марта.
hasta luego|пока, до скорого|Hasta luego, nos vemos.|Пока, увидимся.
por favor|пожалуйста (просьба)|Un café, por favor.|Один кофе, пожалуйста.
gracias|спасибо|Muchas gracias por todo.|Большое спасибо за всё.
de nada|не за что|De nada, es un placer.|Не за что, мне приятно.
perdón|извините|Perdón, ¿dónde está el metro?|Извините, где метро?
lo siento|мне жаль, прошу прощения|Lo siento, llego tarde.|Простите, я опаздываю.
el nombre|имя|Mi nombre es Ana.|Моё имя Ана.
llamarse|зваться, называться|¿Cómo te llamas?|Как тебя зовут?
[encantado/encantada]|очень приятно|[Encantado/Encantada] de conocerte.|Очень приятно познакомиться.
¿de dónde eres?|откуда ты?|¿De dónde eres? Soy de Rusia.|Откуда ты? Я из России.
sí|да|Sí, claro.|Да, конечно.
no|нет, не|No, gracias.|Нет, спасибо.
no entiendo|я не понимаю|Perdón, no entiendo.|Извините, я не понимаю.
más despacio|помедленнее|Más despacio, por favor.|Помедленнее, пожалуйста.
¿cómo se dice?|как сказать?|¿Cómo se dice esto en español?|Как это сказать по-испански?
# Вопросы и связки
qué|что, какой|¿Qué quieres?|Что ты хочешь?
quién|кто|¿Quién es ella?|Кто она?
dónde|где|¿Dónde vives?|Где ты живёшь?
cuándo|когда|¿Cuándo llega el tren?|Когда прибывает поезд?
cómo|как|¿Cómo estás?|Как ты?
cuánto|сколько|¿Cuánto cuesta?|Сколько это стоит?
por qué|почему|¿Por qué estudias español?|Почему ты учишь испанский?
porque|потому что|Estudio porque me gusta.|Учу, потому что мне нравится.
y|и|Pan y agua.|Хлеб и вода.
o|или|¿Té o café?|Чай или кофе?
pero|но|Es caro, pero bueno.|Это дорого, но хорошо.
también|тоже|Yo también quiero ir.|Я тоже хочу пойти.
tampoco|тоже не|Yo tampoco lo sé.|Я тоже этого не знаю.
con|с|Vivo con mi familia.|Я живу с семьёй.
sin|без|Café sin azúcar.|Кофе без сахара.
para|для, чтобы|Es un regalo para ti.|Это подарок для тебя.
muy|очень|La casa es muy grande.|Дом очень большой.
mucho|много|Trabajo mucho.|Я много работаю.
# Люди и семья
la familia|семья|Mi familia es grande.|Моя семья большая.
la madre|мать|Mi madre es médica.|Моя мама врач.
el padre|отец|Mi padre cocina bien.|Мой отец хорошо готовит.
los padres|родители|Mis padres viven en Moscú.|Мои родители живут в Москве.
el hermano|брат|Tengo un hermano.|У меня есть брат.
la hermana|сестра|Mi hermana se llama Olga.|Мою сестру зовут Ольга.
el hijo|сын|Su hijo tiene dos años.|Его сыну два года.
la hija|дочь|La hija de Ana es alta.|Дочь Аны высокая.
el amigo|друг|Es mi mejor amigo.|Это мой лучший друг.
la mujer|женщина, жена|La mujer lee un libro.|Женщина читает книгу.
el hombre|мужчина|El hombre espera el autobús.|Мужчина ждёт автобус.
el niño|ребёнок, мальчик|El niño juega en el parque.|Мальчик играет в парке.
la gente|люди|La gente aquí es amable.|Люди здесь приветливые.
el vecino|сосед|Mi vecino tiene un perro.|У моего соседа есть собака.
joven|молодой|Es muy joven.|Он очень молод.
mayor|старший, пожилой|Mi hermano mayor vive en Madrid.|Мой старший брат живёт в Мадриде.
# Числа и время
hoy|сегодня|Hoy es lunes.|Сегодня понедельник.
mañana|завтра, утро|Mañana trabajo.|Завтра я работаю.
ayer|вчера|Ayer fue domingo.|Вчера было воскресенье.
ahora|сейчас|Ahora no puedo.|Сейчас не могу.
después|потом, после|Después vamos al cine.|Потом идём в кино.
siempre|всегда|Siempre desayuno en casa.|Я всегда завтракаю дома.
nunca|никогда|Nunca como carne.|Я никогда не ем мясо.
el día|день|El día es largo.|День длинный.
la semana|неделя|Estudio tres veces por semana.|Занимаюсь три раза в неделю.
el mes|месяц|Vuelvo en un mes.|Вернусь через месяц.
el año|год|Tengo treinta años.|Мне тридцать лет.
la hora|час|¿Qué hora es?|Который час?
el fin de semana|выходные|El fin de semana descanso.|В выходные я отдыхаю.
# Главные глаголы
ser|быть (кто, какой)|[Soy ruso/Soy rusa].|Я [русский/русская].
estar|быть, находиться|Estoy en casa.|Я дома.
tener|иметь|Tengo una pregunta.|У меня есть вопрос.
hacer|делать|¿Qué haces?|Что ты делаешь?
ir|идти, ехать|Voy al trabajo.|Я иду на работу.
venir|приходить|¿Vienes conmigo?|Пойдёшь со мной?
querer|хотеть, любить|Quiero aprender español.|Хочу выучить испанский.
poder|мочь|¿Puedes repetir?|Можешь повторить?
saber|знать, уметь|No sé la respuesta.|Я не знаю ответа.
conocer|быть знакомым|Conozco a tu hermano.|Я [знаком/знакома] с твоим братом.
decir|сказать|¿Qué dices?|Что ты говоришь?
hablar|говорить|Hablo un poco de español.|Я немного говорю по-испански.
ver|видеть, смотреть|Veo una serie en español.|Смотрю сериал на испанском.
escuchar|слушать|Escucho un pódcast.|Я слушаю подкаст.
comer|есть, обедать|Comemos a las dos.|Мы обедаем в два.
beber|пить|Bebo mucha agua.|Я пью много воды.
vivir|жить|Vivo en Moscú.|Я живу в Москве.
trabajar|работать|Trabajo en una oficina.|Я работаю в офисе.
estudiar|учиться, учить|Estudio cada día.|Я занимаюсь каждый день.
necesitar|нуждаться|Necesito ayuda.|Мне нужна помощь.
gustar|нравиться|Me gusta la música.|Мне нравится музыка.
comprar|покупать|Compro pan todos los días.|Я покупаю хлеб каждый день.
dormir|спать|Duermo ocho horas.|Я сплю восемь часов.
leer|читать|Leo antes de dormir.|Я читаю перед сном.
escribir|писать|Escribo un mensaje.|Я пишу сообщение.
# Еда и кафе
el agua|вода|Una botella de agua, por favor.|Бутылку воды, пожалуйста.
el café|кофе|Un café con leche.|Кофе с молоком.
el té|чай|¿Tienen té verde?|У вас есть зелёный чай?
el pan|хлеб|El pan está caliente.|Хлеб горячий.
la leche|молоко|No bebo leche.|Я не пью молоко.
el queso|сыр|Un bocadillo de queso.|Бутерброд с сыром.
la carne|мясо|No como carne.|Я не ем мясо.
el pescado|рыба (еда)|El pescado está rico.|Рыба вкусная.
el pollo|курица|Arroz con pollo.|Рис с курицей.
la fruta|фрукты|La fruta es barata.|Фрукты дешёвые.
la manzana|яблоко|Una manzana roja.|Красное яблоко.
la verdura|овощи|Como verdura cada día.|Я ем овощи каждый день.
el vino|вино|Una copa de vino tinto.|Бокал красного вина.
la cerveza|пиво|Una cerveza fría, por favor.|Холодное пиво, пожалуйста.
el desayuno|завтрак|El desayuno es a las ocho.|Завтрак в восемь.
la cena|ужин|La cena está lista.|Ужин готов.
la cuenta|счёт|La cuenta, por favor.|Счёт, пожалуйста.
el camarero|официант|El camarero trae la carta.|Официант приносит меню.
la carta|меню, письмо|¿Me trae la carta?|Принесёте меню?
rico|вкусный, богатый|¡Qué rico!|Как вкусно!
# Город и дорога
la ciudad|город|Es una ciudad bonita.|Это красивый город.
la calle|улица|Vivo en esta calle.|Я живу на этой улице.
la plaza|площадь|La plaza está cerca.|Площадь рядом.
el metro|метро|Voy en metro.|Я еду на метро.
la estación|станция, вокзал|La estación está lejos.|Вокзал далеко.
el autobús|автобус|El autobús llega tarde.|Автобус опаздывает.
el tren|поезд|El tren sale a las seis.|Поезд отходит в шесть.
el avión|самолёт|El avión sale mañana.|Самолёт вылетает завтра.
el aeropuerto|аэропорт|Un taxi al aeropuerto.|Такси в аэропорт.
el billete|билет|Un billete a Sevilla.|Билет до Севильи.
el coche|машина|Mi coche es viejo.|Моя машина старая.
a la derecha|направо, справа|Gira a la derecha.|Поверни направо.
a la izquierda|налево, слева|El banco está a la izquierda.|Банк слева.
todo recto|прямо|Siga todo recto.|Идите прямо.
cerca|близко|¿Hay un bar cerca?|Поблизости есть бар?
lejos|далеко|No está lejos.|Это недалеко.
aquí|здесь|Estoy aquí.|Я здесь.
allí|там|El hotel está allí.|Отель там.
la playa|пляж|Vamos a la playa.|Идём на пляж.
el mapa|карта|Necesito un mapa.|Мне нужна карта.
# Дом и вещи
la casa|дом|Mi casa es tu casa.|Мой дом — твой дом.
el piso|квартира, этаж|Alquilo un piso.|Я снимаю квартиру.
la habitación|комната|La habitación es pequeña.|Комната маленькая.
la cocina|кухня|Está en la cocina.|Он на кухне.
el baño|ванная, туалет|¿Dónde está el baño?|Где туалет?
la cama|кровать|La cama es cómoda.|Кровать удобная.
la mesa|стол|El libro está en la mesa.|Книга на столе.
la silla|стул|Hay cuatro sillas.|Есть четыре стула.
la puerta|дверь|Cierra la puerta.|Закрой дверь.
la ventana|окно|Abre la ventana.|Открой окно.
la llave|ключ|No encuentro la llave.|Не нахожу ключ.
el teléfono|телефон|¿Cuál es tu número de teléfono?|Какой у тебя номер телефона?
el libro|книга|Es un libro interesante.|Это интересная книга.
la ropa|одежда|La ropa está limpia.|Одежда чистая.
los zapatos|обувь|Estos zapatos son nuevos.|Эта обувь новая.
el dinero|деньги|No tengo dinero.|У меня нет денег.
la tienda|магазин|La tienda está cerrada.|Магазин закрыт.
barato|дешёвый|Es muy barato.|Это очень дёшево.
caro|дорогой|El hotel es caro.|Отель дорогой.
abierto|открытый|¿Está abierto?|Открыто?
# Какой он
grande|большой|Una casa grande.|Большой дом.
pequeño|маленький|Un perro pequeño.|Маленькая собака.
bueno|хороший|Es un buen libro.|Это хорошая книга.
malo|плохой|Hace mal tiempo.|Плохая погода.
bonito|красивый|¡Qué bonito!|Как красиво!
nuevo|новый|Tengo un trabajo nuevo.|У меня новая работа.
viejo|старый|Es un coche viejo.|Это старая машина.
fácil|лёгкий|Es muy fácil.|Это очень легко.
difícil|трудный|No es difícil.|Это не трудно.
importante|важный|Es importante practicar.|Важно практиковаться.
cansado|уставший|Estoy [cansado/cansada].|Я [устал/устала].
contento|довольный|Está contento hoy.|Сегодня он доволен.
enfermo|больной|Mi hijo está enfermo.|Мой сын болен.
caliente|горячий|La sopa está caliente.|Суп горячий.
frío|холодный, холод|Tengo frío.|Мне холодно.
rojo|красный|Un vestido rojo.|Красное платье.
azul|синий|El cielo es azul.|Небо синее.
verde|зелёный|Una camisa verde.|Зелёная рубашка.
blanco|белый|Vino blanco.|Белое вино.
negro|чёрный|Un gato negro.|Чёрный кот.
# Досуг и подкасты
la música|музыка|La música está muy alta.|Музыка очень громкая.
la película|фильм|Es una película española.|Это испанский фильм.
el vídeo|видео|Veo vídeos en español.|Я смотрю видео на испанском.
el pódcast|подкаст|Este pódcast es fácil.|Этот подкаст простой.
el episodio|выпуск, серия|El episodio dura diez minutos.|Выпуск длится десять минут.
bienvenidos|добро пожаловать|Bienvenidos a un nuevo episodio.|Добро пожаловать в новый выпуск.
la noticia|новость|Es una buena noticia.|Это хорошая новость.
la historia|история|Es una historia real.|Это реальная история.
el tema|тема|Hoy el tema es la comida.|Сегодня тема — еда.
la palabra|слово|No conozco esta palabra.|Я не знаю этого слова.
la pregunta|вопрос|Es una buena pregunta.|Это хороший вопрос.
por ejemplo|например|Por ejemplo, el cine.|Например, кино.
entonces|тогда, итак|Entonces, empezamos.|Итак, начинаем.
además|кроме того|Además, es gratis.|Кроме того, это бесплатно.
sobre todo|прежде всего|Me gusta, sobre todo, leer.|Больше всего мне нравится читать.
es decir|то есть|El lunes, es decir, mañana.|В понедельник, то есть завтра.
el viaje|путешествие|¡Buen viaje!|Хорошей поездки!
el tiempo|время, погода|No tengo tiempo.|У меня нет времени.
el trabajo|работа|Me gusta mi trabajo.|Мне нравится моя работа.
las vacaciones|отпуск, каникулы|Estoy de vacaciones.|Я в отпуске.
# Дни, месяцы, погода
el lunes|понедельник|El lunes empiezo el curso.|В понедельник я начинаю курс.
el martes|вторник|El martes tengo una reunión.|Во вторник у меня встреча.
el miércoles|среда|Nos vemos el miércoles.|Увидимся в среду.
el jueves|четверг|El jueves voy al gimnasio.|В четверг я иду в спортзал.
el viernes|пятница|El viernes cenamos fuera.|В пятницу мы ужинаем в городе.
el sábado|суббота|El sábado no trabajo.|В субботу я не работаю.
el domingo|воскресенье|El domingo como con mis padres.|В воскресенье я обедаю с родителями.
enero|январь|En enero hace frío.|В январе холодно.
julio|июль|En julio vamos a la playa.|В июле мы едем на пляж.
diciembre|декабрь|Mi cumpleaños es en diciembre.|Мой день рождения в декабре.
el cumpleaños|день рождения|¡Feliz cumpleaños!|С днём рождения!
el verano|лето|En verano hace mucho calor.|Летом очень жарко.
el invierno|зима|El invierno es largo.|Зима длинная.
la primavera|весна|Me gusta la primavera.|Мне нравится весна.
el otoño|осень|En otoño llueve mucho.|Осенью часто идёт дождь.
hace calor|жарко|Hoy hace calor.|Сегодня жарко.
hace sol|солнечно|Hace sol, vamos al parque.|Солнечно, идём в парк.
llueve|идёт дождь|Llueve, necesito un paraguas.|Идёт дождь, мне нужен зонт.
nieva|идёт снег|En Moscú nieva en invierno.|В Москве зимой идёт снег.
# Числа до тысячи
treinta|тридцать|Cuesta treinta euros.|Это стоит тридцать евро.
cuarenta|сорок|El libro cuesta cuarenta euros.|Книга стоит сорок евро.
cincuenta|пятьдесят|Tengo cincuenta euros.|У меня пятьдесят евро.
sesenta|шестьдесят|Mi padre tiene sesenta años.|Моему отцу шестьдесят лет.
setenta|семьдесят|La habitación cuesta setenta euros.|Номер стоит семьдесят евро.
ochenta|восемьдесят|Mi abuela tiene ochenta años.|Моей бабушке восемьдесят лет.
noventa|девяносто|Son noventa euros.|Это девяносто евро.
cien|сто|Son cien euros.|Это сто евро.
doscientos|двести|Está a doscientos metros.|Это в двухстах метрах.
quinientos|пятьсот|El alquiler es de quinientos euros.|Аренда стоит пятьсот евро.
mil|тысяча|Mil gracias.|Огромное спасибо.
primero|первый|Es mi primer día.|Это мой первый день.
# Тело и здоровье
la cabeza|голова|Me duele la cabeza.|У меня болит голова.
el estómago|желудок, живот|Me duele el estómago.|У меня болит живот.
la espalda|спина|Tengo dolor de espalda.|У меня болит спина.
la mano|рука (кисть)|Lávate las manos.|Помой руки.
el pie|нога (ступня)|Voy a pie.|Я иду пешком.
los ojos|глаза|Tiene los ojos azules.|У неё голубые глаза.
me duele|у меня болит|Me duele la garganta.|У меня болит горло.
la fiebre|температура, жар|Tengo fiebre.|У меня температура.
el médico|врач|Necesito ir al médico.|Мне нужно к врачу.
la farmacia|аптека|¿Hay una farmacia cerca?|Поблизости есть аптека?
el hospital|больница|El hospital está lejos.|Больница далеко.
la pastilla|таблетка|Tome una pastilla cada ocho horas.|Принимайте таблетку каждые восемь часов.
tener hambre|хотеть есть|Tengo mucha hambre.|Я очень [голоден/голодна].
tener sed|хотеть пить|¿Tienes sed?|Хочешь пить?
# Работа и учёба
la profesión|профессия|¿Cuál es tu profesión?|Какая у тебя профессия?
el ingeniero|инженер|Soy [ingeniero/ingeniera].|Я инженер.
el profesor|учитель, преподаватель|Mi profesor es de Sevilla.|Мой преподаватель из Севильи.
el estudiante|студент|Soy estudiante de español.|Я изучаю испанский.
la empresa|компания|Trabajo en una empresa grande.|Я работаю в большой компании.
la oficina|офис|La oficina está en el centro.|Офис в центре.
el jefe|начальник|Mi jefe es simpático.|Мой начальник приятный.
el compañero|коллега, товарищ|Mis compañeros son amables.|Мои коллеги приветливые.
la reunión|встреча, совещание|Tengo una reunión a las diez.|У меня совещание в десять.
el ordenador|компьютер|Trabajo con el ordenador.|Я работаю за компьютером.
el correo|почта, письмо|Te escribo un correo.|Напишу тебе письмо.
la clase|урок, занятие|La clase empieza a las seis.|Занятие начинается в шесть.
# Мой день
levantarse|вставать|Me levanto a las siete.|Я встаю в семь.
ducharse|принимать душ|Me ducho por la mañana.|Я принимаю душ утром.
desayunar|завтракать|Desayuno café y tostadas.|На завтрак у меня кофе и тосты.
cenar|ужинать|Cenamos a las nueve.|Мы ужинаем в девять.
acostarse|ложиться спать|Me acuesto a las once.|Я ложусь в одиннадцать.
salir|выходить|Salgo de casa a las ocho.|Я выхожу из дома в восемь.
volver|возвращаться|Vuelvo a casa tarde.|Я возвращаюсь домой поздно.
empezar|начинать|El trabajo empieza a las nueve.|Работа начинается в девять.
terminar|заканчивать|Termino a las seis.|Я заканчиваю в шесть.
por la mañana|утром|Estudio por la mañana.|Я занимаюсь утром.
por la tarde|днём, вечером|Por la tarde paseo.|Днём я гуляю.
por la noche|вечером, ночью|Por la noche leo.|Вечером я читаю.
temprano|рано|Me levanto temprano.|Я встаю рано.
tarde|поздно|Es tarde, me voy.|Поздно, я ухожу.
normalmente|обычно|Normalmente como en casa.|Обычно я обедаю дома.
a veces|иногда|A veces voy al cine.|Иногда я хожу в кино.
# Страны и языки
el país|страна|¿De qué país eres?|Из какой ты страны?
el idioma|язык (речь)|Hablo tres idiomas.|Я говорю на трёх языках.
España|Испания|Quiero viajar a España.|Я хочу поехать в Испанию.
Rusia|Россия|Soy de Rusia.|Я из России.
ruso|русский, русский язык|Mi idioma es el ruso.|Мой язык русский.
español|испанский, испанский язык|Estudio español.|Я учу испанский.
inglés|английский|Hablo inglés en el trabajo.|На работе я говорю по-английски.
francés|французский|También hablo francés.|Ещё я говорю по-французски.
Uruguay|Уругвай|Montevideo es la capital de Uruguay.|Монтевидео — столица Уругвая.
Latinoamérica|Латинская Америка|El español se habla en Latinoamérica.|На испанском говорят в Латинской Америке.
extranjero|иностранец, иностранный|Soy [extranjero/extranjera].|Я [иностранец/иностранка].
la capital|столица|Madrid es la capital de España.|Мадрид — столица Испании.
# Числа 0–20
cero|ноль|Mi número empieza por cero.|Мой номер начинается с нуля.
uno|один|Solo quiero uno.|Я хочу только один.
dos|два|Dos cafés, por favor.|Два кофе, пожалуйста.
tres|три|Son las tres.|Три часа.
cuatro|четыре|Somos cuatro.|Нас четверо.
cinco|пять|Cuesta cinco euros.|Это стоит пять евро.
seis|шесть|Llego a las seis.|Приеду в шесть.
siete|семь|La semana tiene siete días.|В неделе семь дней.
ocho|восемь|Trabajo ocho horas.|Я работаю восемь часов.
nueve|девять|Abren a las nueve.|Открывают в девять.
diez|десять|Llego en diez minutos.|Буду через десять минут.
once|одиннадцать|Son las once.|Одиннадцать часов.
doce|двенадцать|Doce huevos, por favor.|Двенадцать яиц, пожалуйста.
trece|тринадцать|Mi número es el trece.|Мой номер тринадцатый.
catorce|четырнадцать|Hay catorce mesas.|Есть четырнадцать столов.
quince|пятнадцать|Espera quince minutos.|Подожди пятнадцать минут.
dieciséis|шестнадцать|Tiene dieciséis años.|Ему шестнадцать лет.
diecisiete|семнадцать|La cena cuesta diecisiete euros.|Ужин стоит семнадцать евро.
dieciocho|восемнадцать|La mesa dieciocho, por favor.|Восемнадцатый стол, пожалуйста.
diecinueve|девятнадцать|El autobús diecinueve va al centro.|Девятнадцатый автобус идёт в центр.
veinte|двадцать|Tengo veinte euros.|У меня двадцать евро.
# Ещё о еде
la comida|еда, обед|La comida está muy rica.|Еда очень вкусная.
el bocadillo|бутерброд|Un bocadillo de jamón, por favor.|Бутерброд с хамоном, пожалуйста.
el jamón|хамон, ветчина|Quiero pan con jamón.|Я хочу хлеб с хамоном.
el huevo|яйцо|Desayuno dos huevos.|Я завтракаю двумя яйцами.
la sopa|суп|Hoy hay sopa de verduras.|Сегодня есть овощной суп.
el arroz|рис|Quiero arroz con verduras.|Я хочу рис с овощами.
el azúcar|сахар|Un té sin azúcar.|Чай без сахара.
la sal|соль|¿Me pasa la sal?|Передадите мне соль?
el zumo|сок|Un zumo de naranja, por favor.|Апельсиновый сок, пожалуйста.
el vaso|стакан|Un vaso de agua, por favor.|Стакан воды, пожалуйста.
el plato|тарелка, блюдо|El primer plato es sopa.|Первое блюдо суп.
el postre|десерт|De postre quiero fruta.|На десерт я хочу фрукты.
# В городе
el centro|центр|El hotel está en el centro.|Отель в центре.
el barrio|район|Es un barrio tranquilo.|Это спокойный район.
el parque|парк|El parque está enfrente.|Парк напротив.
el museo|музей|El museo abre a las diez.|Музей открывается в десять.
el supermercado|супермаркет|Hay un supermercado cerca.|Рядом есть супермаркет.
el banco|банк, скамейка|El banco está cerrado.|Банк закрыт.
la parada|остановка|La parada del autobús está aquí.|Автобусная остановка здесь.
la esquina|угол|El bar está en la esquina.|Бар на углу.
el puente|мост|Cruza el puente.|Перейди мост.
la dirección|адрес, направление|¿Cuál es la dirección?|Какой адрес?
enfrente|напротив|La farmacia está enfrente.|Аптека напротив.
al lado de|рядом с|El bar está al lado del banco.|Бар рядом с банком.
a pie|пешком|Voy a pie al trabajo.|Я хожу на работу пешком.
# Глаголы на каждый день
llamar|звать, звонить|Te llamo mañana.|Я позвоню тебе завтра.
pagar|платить|Pago con tarjeta.|Я плачу картой.
buscar|искать|Busco una farmacia.|Я ищу аптеку.
esperar|ждать, надеяться|Espero el autobús.|Я жду автобус.
llegar|приезжать, приходить|Llego a las nueve.|Я приезжаю в девять.
llevar|носить, везти|Llevo una camisa blanca.|На мне белая рубашка.
tomar|брать, пить|¿Qué quieres tomar?|Что будешь пить?
preguntar|спрашивать|Pregunto el precio.|Я спрашиваю цену.
entender|понимать|No entiendo la pregunta.|Я не понимаю вопрос.
aprender|учиться, изучать|Aprendo palabras nuevas.|Я учу новые слова.
abrir|открывать|La tienda abre a las diez.|Магазин открывается в десять.
cerrar|закрывать|El banco cierra a las dos.|Банк закрывается в два.
dar|давать|Te doy mi número.|Даю тебе свой номер.
poner|класть, ставить|Pongo las llaves en la mesa.|Я кладу ключи на стол.
pensar|думать|Pienso en el viaje.|Я думаю о поездке.
ayudar|помогать|¿Me ayudas, por favor?|Поможешь мне, пожалуйста?
# На рынке
el mercado|рынок|El mercado abre por la mañana.|Рынок открыт утром.
el tomate|помидор|Un kilo de tomates.|Килограмм помидоров.
la patata|картофель|Dos kilos de patatas.|Два килограмма картофеля.
la cebolla|лук|Necesito una cebolla.|Мне нужна луковица.
el limón|лимон|Un té con limón.|Чай с лимоном.
la naranja|апельсин|Las naranjas son dulces.|Апельсины сладкие.
el plátano|банан|Compro cuatro plátanos.|Я покупаю четыре банана.
el kilo|килограмм|¿Cuánto cuesta el kilo?|Сколько стоит килограмм?
medio|половина, пол-|Medio kilo de queso.|Полкило сыра.
la botella|бутылка|Una botella de aceite.|Бутылка масла.
el aceite|растительное масло|Aceite y sal, por favor.|Масло и соль, пожалуйста.
la bolsa|пакет, сумка|¿Quiere una bolsa?|Вам нужен пакет?
el precio|цена|El precio es bueno.|Цена хорошая.
más|больше, ещё|Un poco más, por favor.|Ещё немного, пожалуйста.
menos|меньше|Un poco menos, gracias.|Чуть меньше, спасибо.
todo|всё|Eso es todo, gracias.|Это всё, спасибо.
# В пути
la tarjeta|карта, карточка|¿Puedo pagar con tarjeta?|Можно заплатить картой?
el andén|платформа|El tren sale del andén dos.|Поезд отходит со второй платформы.
la ida y vuelta|туда и обратно|Un billete de ida y vuelta.|Билет туда и обратно.
el próximo|следующий|¿Cuándo sale el próximo tren?|Когда отходит следующий поезд?
el minuto|минута|Faltan cinco minutos.|Осталось пять минут.
la entrada|вход, входной билет|La entrada cuesta ocho euros.|Входной билет стоит восемь евро.
la salida|выход, отправление|La salida está a la derecha.|Выход справа.
pronto|скоро|El tren llega pronto.|Поезд скоро придёт.
rápido|быстрый, быстро|Este tren es rápido.|Этот поезд быстрый.
lento|медленный|El autobús es lento.|Автобус медленный.
antes|раньше, до|Llego antes de las ocho.|Я приеду до восьми.
la tarde|день, вечер|Trabajo toda la tarde.|Я работаю всю вторую половину дня.
# Привычки
ir a la compra|ходить за продуктами|Voy a la compra los sábados.|По субботам я хожу за продуктами.
limpiar|убирать, чистить|Limpio la cocina.|Я убираю кухню.
cocinar|готовить еду|Mi hermano cocina muy bien.|Мой брат очень хорошо готовит.
descansar|отдыхать|Descanso un poco después de comer.|После обеда я немного отдыхаю.
pasear|гулять|Paseamos por el parque.|Мы гуляем по парку.
lavarse|мыться|Me lavo las manos.|Я мою руки.
vestirse|одеваться|Me visto rápido.|Я быстро одеваюсь.
despertarse|просыпаться|Me despierto a las seis.|Я просыпаюсь в шесть.
el despertador|будильник|El despertador suena a las siete.|Будильник звонит в семь.
la ducha|душ|La ducha está ocupada.|Душ занят.
cada|каждый|Leo cada noche.|Я читаю каждый вечер.
casi|почти|Casi siempre como en casa.|Я почти всегда ем дома.
# Одежда
la camisa|рубашка|Busco una camisa blanca.|Я ищу белую рубашку.
la camiseta|футболка|Esta camiseta es muy cómoda.|Эта футболка очень удобная.
los pantalones|брюки|Los pantalones son largos.|Брюки длинные.
la falda|юбка|La falda roja es bonita.|Красная юбка красивая.
el vestido|платье|Ella lleva un vestido azul.|На ней синее платье.
el abrigo|пальто|Necesito un abrigo.|Мне нужно пальто.
la chaqueta|куртка, пиджак|La chaqueta está en la silla.|Куртка на стуле.
el sombrero|шляпа|Lleva un sombrero negro.|На нём чёрная шляпа.
la talla|размер одежды|¿Qué talla usas?|Какой размер ты носишь?
el número|номер, размер обуви|¿Qué número de zapatos usas?|Какой у тебя размер обуви?
probarse|примерять|¿Puedo probarme estos zapatos?|Можно примерить эти туфли?
amarillo|жёлтый|Un vestido amarillo.|Жёлтое платье.
gris|серый|Un abrigo gris.|Серое пальто.
marrón|коричневый|Unos zapatos marrones.|Коричневые туфли.
# В поездке
el hotel|отель|El hotel tiene ascensor.|В отеле есть лифт.
la reserva|бронь|Tengo una reserva para hoy.|У меня бронь на сегодня.
el pasaporte|паспорт|Aquí está mi pasaporte.|Вот мой паспорт.
la maleta|чемодан|Mi maleta es negra.|Мой чемодан чёрный.
la noche|ночь, вечер|Son dos noches.|Это две ночи.
la planta|этаж, растение|Está en la segunda planta.|Это на третьем этаже.
el ascensor|лифт|El ascensor no funciona.|Лифт не работает.
la contraseña|пароль|¿Cuál es la contraseña del wifi?|Какой пароль от вайфая?
libre|свободный|¿Hay una habitación libre?|Есть свободный номер?
ocupado|занятый|El baño está ocupado.|Туалет занят.
incluido|включённый|El desayuno está incluido.|Завтрак включён.
funcionar|работать (о технике)|La ducha no funciona.|Душ не работает.
# Самочувствие
la garganta|горло|Me duele la garganta.|У меня болит горло.
la pierna|нога|Me duele la pierna.|У меня болит нога.
el brazo|рука (от плеча до кисти)|No puedo mover el brazo.|Не могу двигать рукой.
la boca|рот|Abra la boca, por favor.|Откройте рот, пожалуйста.
el diente|зуб|Me duele un diente.|У меня болит зуб.
la tos|кашель|Tengo tos por la noche.|Ночью у меня кашель.
el resfriado|простуда|Es solo un resfriado.|Это просто простуда.
el dolor|боль|Tengo dolor de cabeza.|У меня головная боль.
la alergia|аллергия|Tengo alergia al polen.|У меня аллергия на пыльцу.
el jarabe|сироп|Un jarabe para la tos.|Сироп от кашля.
mejor|лучше|Hoy estoy mejor.|Сегодня мне лучше.
peor|хуже|Por la noche es peor.|Ночью хуже.
# Свободное время
el cine|кино|¿Vamos al cine?|Идём в кино?
el teatro|театр|Hay teatro en la plaza.|На площади спектакль.
el concierto|концерт|El concierto empieza a las nueve.|Концерт начинается в девять.
el deporte|спорт|Hago deporte dos veces por semana.|Я занимаюсь спортом два раза в неделю.
el fútbol|футбол|Vemos el fútbol en el bar.|Мы смотрим футбол в баре.
el juego|игра|Es un juego fácil.|Это простая игра.
jugar|играть|Mis hijos juegan al tenis.|Мои дети играют в теннис.
bailar|танцевать|Me gusta bailar.|Мне нравится танцевать.
cantar|петь|Ella canta en la ducha.|Она поёт в душе.
nadar|плавать|Nado en la piscina.|Я плаваю в бассейне.
la piscina|бассейн|La piscina abre en junio.|Бассейн открывается в июне.
quedar|договориться о встрече|¿Quedamos a las ocho?|Встретимся в восемь?
la fiesta|вечеринка, праздник|La fiesta es en mi casa.|Вечеринка у меня дома.
invitar|приглашать|Te invito a cenar.|Приглашаю тебя на ужин.
# Родные и друзья
la abuela|бабушка|Mi abuela vive con nosotros.|Моя бабушка живёт с нами.
el abuelo|дедушка|Mi abuelo cuenta historias.|Мой дедушка рассказывает истории.
el marido|муж|Su marido es profesor.|Её муж преподаватель.
el tío|дядя|Mi tío vive en Valencia.|Мой дядя живёт в Валенсии.
la tía|тётя|Mi tía tiene tres hijos.|У моей тёти трое детей.
el primo|двоюродный брат|Mi primo estudia inglés.|Мой двоюродный брат учит английский.
la pareja|пара, партнёр|Vivo con mi pareja.|Я живу со своей второй половиной.
el perro|собака|El perro duerme en el sofá.|Собака спит на диване.
el gato|кошка, кот|Nuestro gato es blanco.|Наш кот белый.
simpático|приятный, милый|Tu amigo es muy simpático.|Твой друг очень приятный.
alto|высокий|Mi hermano es alto.|Мой брат высокий.
bajo|низкий|Mi padre es bajo.|Мой отец невысокий.
guapo|красивый (о человеке)|¡Qué guapo es tu hijo!|Какой у тебя красивый сын!
casado|женатый|Mi hermano está casado.|Мой брат женат.
soltero|неженатый, холостой|Mi primo está soltero.|Мой двоюродный брат не женат.
# Дела по дому
el salón|гостиная|Los niños están jugando en el salón.|Дети играют в гостиной.
el dormitorio|спальня|El dormitorio es tranquilo.|Спальня тихая.
el sofá|диван|El gato está durmiendo en el sofá.|Кот спит на диване.
la lámpara|лампа|La lámpara está encima de la mesa.|Лампа на столе.
el armario|шкаф|La ropa está en el armario.|Одежда в шкафу.
la nevera|холодильник|La leche está en la nevera.|Молоко в холодильнике.
la lavadora|стиральная машина|La lavadora está funcionando.|Стиральная машина работает.
la basura|мусор|Estoy sacando la basura.|Я выношу мусор.
el suelo|пол|Estoy limpiando el suelo.|Я мою пол.
la pared|стена|Estamos pintando la pared.|Мы красим стену.
fregar|мыть (посуду, пол)|Ella está fregando los platos.|Она моет посуду.
barrer|подметать|Está barriendo la cocina.|Он подметает кухню.
planchar|гладить (утюгом)|Estoy planchando una camisa.|Я глажу рубашку.
ordenar|наводить порядок|Estoy ordenando mi habitación.|Я убираю в комнате.
arreglar|чинить|Mi padre está arreglando la puerta.|Мой отец чинит дверь.
romper|ломать, разбивать|El niño ha roto un vaso.|Ребёнок разбил стакан.
encender|включать, зажигать|¿Puedes encender la luz?|Можешь включить свет?
apagar|выключать|Apago la tele a las once.|Я выключаю телевизор в одиннадцать.
# Прямо сейчас
la luz|свет|No hay luz en casa.|Дома нет света.
el ruido|шум|¿Qué es ese ruido?|Что это за шум?
el silencio|тишина|Me gusta el silencio.|Мне нравится тишина.
el mensaje|сообщение|Estoy escribiendo un mensaje.|Я пишу сообщение.
la llamada|звонок|Estoy esperando una llamada.|Я жду звонка.
la tele|телевизор|Están viendo la tele.|Они смотрят телевизор.
la radio|радио|Mi abuelo escucha la radio.|Мой дедушка слушает радио.
el momento|момент|Un momento, estoy hablando.|Минутку, я разговариваю.
todavía|всё ещё, ещё|Todavía estoy trabajando.|Я всё ещё работаю.
ya|уже|Ya estoy en casa.|Я уже дома.
mientras|пока, в то время как|Yo cocino mientras tú descansas.|Я готовлю, пока ты отдыхаешь.
juntos|вместе|Estamos cenando juntos.|Мы ужинаем вместе.
solo|один, только|Vive solo.|Он живёт один.
tranquilo|спокойный|Es una noche tranquila.|Это спокойный вечер.
seguir|продолжать, следовать|Sigo estudiando español.|Я продолжаю учить испанский.
pasar|происходить, проходить|¿Qué está pasando?|Что происходит?
llorar|плакать|El bebé está llorando.|Малыш плачет.
reír|смеяться|¿Por qué te ríes?|Почему ты смеёшься?
# На кухне
la receta|рецепт|La receta es muy fácil.|Рецепт очень простой.
el ingrediente|ингредиент|Los ingredientes están en la mesa.|Ингредиенты на столе.
el cuchillo|нож|Necesito un cuchillo.|Мне нужен нож.
el tenedor|вилка|Falta un tenedor.|Не хватает вилки.
la cuchara|ложка|La cuchara está sucia.|Ложка грязная.
la sartén|сковорода|Pon aceite en la sartén.|Налей масло на сковороду.
el horno|духовка|El pollo está en el horno.|Курица в духовке.
la harina|мука|La harina está en el armario.|Мука в шкафу.
la mantequilla|сливочное масло|Pan con mantequilla.|Хлеб с маслом.
el ajo|чеснок|Sopa de ajo.|Чесночный суп.
la zanahoria|морковь|Las zanahorias las compro en el mercado.|Морковь я покупаю на рынке.
el pepino|огурец|Un pepino para la ensalada.|Огурец для салата.
la ensalada|салат|La ensalada la hago yo.|Салат делаю я.
la carne picada|фарш|Medio kilo de carne picada.|Полкило фарша.
cortar|резать|Corto el pan.|Я режу хлеб.
mezclar|смешивать|Mezclo la harina con los huevos.|Я смешиваю муку с яйцами.
freír|жарить|Frío las patatas en aceite.|Я жарю картофель в масле.
probar|пробовать|¿Quieres probarlo?|Хочешь попробовать?
# Покупки
la lista|список|Tengo una lista de la compra.|У меня есть список покупок.
la oferta|скидка, акция|Los tomates están de oferta.|На помидоры скидка.
la caja|касса, коробка|Pagamos en la caja.|Мы платим на кассе.
el paquete|пачка, посылка|Un paquete de arroz.|Пачка риса.
la lata|консервная банка|Una lata de tomate.|Банка томатов.
el trozo|кусок|Un trozo de queso.|Кусок сыра.
fresco|свежий, прохладный|El pescado es fresco.|Рыба свежая.
dulce|сладкий|El café me gusta dulce.|Кофе я люблю сладкий.
salado|солёный|La sopa está muy salada.|Суп очень солёный.
picante|острый|No me gusta la comida picante.|Я не люблю острое.
maduro|спелый|Los plátanos están maduros.|Бананы спелые.
suficiente|достаточно|Es suficiente, gracias.|Достаточно, спасибо.
demasiado|слишком|Es demasiado caro.|Это слишком дорого.
bastante|довольно, достаточно|Es bastante barato.|Это довольно дёшево.
vender|продавать|Aquí venden fruta.|Здесь продают фрукты.
elegir|выбирать|Elijo el pan más fresco.|Я выбираю самый свежий хлеб.
olvidar|забывать|Siempre olvido la bolsa.|Я всегда забываю сумку.
recoger|забирать, собирать|Lo recojo mañana.|Я заберу это завтра.
# Внешность и характер
el pelo|волосы|Tiene el pelo largo.|У неё длинные волосы.
la cara|лицо|Tiene la cara redonda.|У него круглое лицо.
la barba|борода|Mi hermano tiene barba.|У моего брата борода.
las gafas|очки|Llevo gafas para leer.|Для чтения я ношу очки.
rubio|светловолосый|Su hija es rubia.|Её дочь светловолосая.
moreno|темноволосый|Es más moreno que su hermano.|Он темнее своего брата.
delgado|худой, стройный|Está más delgado que antes.|Он похудел.
fuerte|сильный, крепкий|Es un café muy fuerte.|Это очень крепкий кофе.
serio|серьёзный|Parece serio, pero es divertido.|Он кажется серьёзным, но он весёлый.
divertido|весёлый, забавный|Es una película divertida.|Это весёлый фильм.
aburrido|скучный|El libro es aburrido.|Книга скучная.
inteligente|умный|Es una mujer inteligente.|Это умная женщина.
amable|любезный|El camarero es muy amable.|Официант очень любезный.
tímido|застенчивый|De niño era tímido.|В детстве он был застенчивым.
sociable|общительный|Es una persona muy sociable.|Это очень общительный человек.
vago|ленивый|Mi gato es muy vago.|Мой кот очень ленивый.
trabajador|трудолюбивый|Es más trabajador que yo.|Он трудолюбивее меня.
parecerse|быть похожим|Te pareces a tu madre.|Ты [похож/похожа] на маму.
# Сравниваем
igual|одинаковый, всё равно|Son casi iguales.|Они почти одинаковые.
diferente|другой, разный|Es un barrio diferente.|Это другой район.
el mismo|тот же самый|Vivimos en la misma calle.|Мы живём на одной улице.
otro|другой, ещё один|¿Tiene otro color?|Есть другой цвет?
largo|длинный|Es el viaje más largo.|Это самая длинная поездка.
corto|короткий|El vestido es demasiado corto.|Платье слишком короткое.
ancho|широкий|La calle es ancha.|Улица широкая.
estrecho|узкий|Es una calle estrecha.|Это узкая улица.
cómodo|удобный|Este sofá es más cómodo que el otro.|Этот диван удобнее другого.
moderno|современный|Es el barrio más moderno.|Это самый современный район.
antiguo|старинный|Es una plaza antigua.|Это старинная площадь.
limpio|чистый|Mi coche está limpio.|Моя машина чистая.
sucio|грязный|El suelo está sucio.|Пол грязный.
lleno|полный|El metro está lleno.|Метро переполнено.
vacío|пустой|La nevera está vacía.|Холодильник пустой.
la calidad|качество|Es de buena calidad.|Это хорошего качества.
el color|цвет|¿Qué color prefieres?|Какой цвет ты предпочитаешь?
preferir|предпочитать|Prefiero el tren.|Я предпочитаю поезд.
# В новом городе
visitar|посещать|Ayer visitamos el museo.|Вчера мы посетили музей.
la catedral|собор|La catedral es muy antigua.|Собор очень старинный.
el castillo|замок|El castillo está en la montaña.|Замок на горе.
la iglesia|церковь|La iglesia está al lado de la plaza.|Церковь рядом с площадью.
la torre|башня|Subimos a la torre.|Мы поднялись на башню.
el río|река|Paseamos junto al río.|Мы гуляли у реки.
el edificio|здание|Es un edificio moderno.|Это современное здание.
la foto|фотография|Hice muchas fotos.|Я [сделал/сделала] много фотографий.
el turista|турист|Hay muchos turistas.|Здесь много туристов.
el guía|гид|El guía habló muy despacio.|Гид говорил очень медленно.
la visita|визит, экскурсия|La visita dura una hora.|Экскурсия длится час.
el recuerdo|сувенир, воспоминание|Compré un recuerdo.|Я [купил/купила] сувенир.
perderse|потеряться|Nos perdimos en el centro.|Мы заблудились в центре.
encontrar|находить|Encontré un bar muy bueno.|Я [нашёл/нашла] очень хороший бар.
subir|подниматься|Subimos a pie.|Мы поднялись пешком.
bajar|спускаться|Bajamos al río.|Мы спустились к реке.
cruzar|переходить|Cruzaron la calle.|Они перешли улицу.
famoso|знаменитый|Es un cuadro famoso.|Это знаменитая картина.
# Когда это было
anoche|вчера вечером|Anoche cené fuera.|Вчера вечером я [ужинал/ужинала] не дома.
anteayer|позавчера|Anteayer llovió.|Позавчера шёл дождь.
la semana pasada|на прошлой неделе|La semana pasada trabajé mucho.|На прошлой неделе я много [работал/работала].
el año pasado|в прошлом году|El año pasado viajamos a Italia.|В прошлом году мы ездили в Италию.
hace dos días|два дня назад|Llegó hace dos días.|Он приехал два дня назад.
luego|потом|Luego tomamos un café.|Потом мы выпили кофе.
al final|в конце концов|Al final cogimos un taxi.|В итоге мы взяли такси.
en primer lugar|в первую очередь|En primer lugar, visitamos la plaza.|В первую очередь мы посмотрели площадь.
el siglo|век|Es una iglesia del siglo quince.|Это церковь пятнадцатого века.
nacer|родиться|Nació en Sevilla.|Он родился в Севилье.
morir|умереть|Murió en mil novecientos.|Он умер в тысяча девятисотом году.
cambiar|менять|La ciudad cambió mucho.|Город сильно изменился.
durar|длиться|El viaje duró tres horas.|Поездка длилась три часа.
decidir|решать|Decidimos volver a pie.|Мы решили вернуться пешком.
gastar|тратить|Gasté poco dinero.|Я [потратил/потратила] мало денег.
entrar|входить|Entramos en una tienda.|Мы зашли в магазин.
la vez|раз|Fue la primera vez.|Это был первый раз.
el sitio|место|Es un sitio muy bonito.|Это очень красивое место.
# Дорожные истории
el vuelo|рейс, полёт|El vuelo salió tarde.|Рейс вылетел поздно.
el retraso|задержка|El tren tuvo una hora de retraso.|Поезд опоздал на час.
el equipaje|багаж|Perdieron mi equipaje.|Мой багаж потеряли.
la mochila|рюкзак|Puse el agua en la mochila.|Я [положил/положила] воду в рюкзак.
la frontera|граница|Cruzamos la frontera en coche.|Мы пересекли границу на машине.
la carretera|дорога, шоссе|La carretera estuvo cerrada.|Дорога была закрыта.
el conductor|водитель|El conductor fue muy amable.|Водитель был очень любезен.
el pasajero|пассажир|Los pasajeros esperaron una hora.|Пассажиры ждали час.
el asiento|место, сиденье|Mi asiento estuvo ocupado.|Моё место было занято.
la gasolina|бензин|No hay gasolina en el coche.|В машине нет бензина.
alquilar|арендовать|Alquilamos un coche.|Мы взяли машину напрокат.
conducir|водить машину|Conduje toda la noche.|Я [вёл/вела] машину всю ночь.
volar|летать|Volamos a Barcelona.|Мы летели в Барселону.
viajar|путешествовать|Viajé con mis amigos.|Я [ездил/ездила] с друзьями.
el accidente|авария|Hubo un accidente en la carretera.|На дороге была авария.
tener suerte|повезти|Tuvimos mucha suerte.|Нам очень повезло.
la isla|остров|Fuimos a una isla pequeña.|Мы ездили на маленький остров.
el barco|корабль|El barco salió a las ocho.|Корабль отошёл в восемь.
# На природе
la montaña|гора|Fuimos a la montaña.|Мы ездили в горы.
el mar|море|El mar está tranquilo.|Море спокойное.
el bosque|лес|Hicimos una ruta por el bosque.|Мы прошли маршрут по лесу.
el campo|сельская местность, поле|Pasamos el día en el campo.|Мы провели день за городом.
el árbol|дерево|Comimos debajo de un árbol.|Мы поели под деревом.
la flor|цветок|Las flores son amarillas.|Цветы жёлтые.
el pueblo|посёлок, деревня|El pueblo tiene cien habitantes.|В посёлке сто жителей.
el sol|солнце|El sol salió a las siete.|Солнце взошло в семь.
la luna|луна|Vimos la luna sobre el mar.|Мы видели луну над морем.
la estrella|звезда|Vimos muchas estrellas.|Мы видели много звёзд.
el viento|ветер|Hizo mucho viento.|Был сильный ветер.
la nube|облако|No hay ni una nube.|Ни одного облака.
la tormenta|гроза|Hubo una tormenta por la noche.|Ночью была гроза.
la nieve|снег|Hay nieve en la montaña.|В горах снег.
el animal|животное|Vimos animales en el bosque.|Мы видели животных в лесу.
el pájaro|птица|El pájaro está en el árbol.|Птица на дереве.
el caballo|лошадь|Los caballos corren por el campo.|Лошади бегают по полю.
el camino|путь, дорога|El camino fue difícil.|Путь был трудным.
# Новости и события
el periódico|газета|He leído el periódico.|Я [прочитал/прочитала] газету.
la revista|журнал|Ayer compré una revista.|Вчера я [купил/купила] журнал.
la carta de presentación|сопроводительное письмо|He escrito la carta de presentación.|Я [написал/написала] сопроводительное письмо.
el premio|приз, премия|Ganó un premio el año pasado.|В прошлом году она получила премию.
la boda|свадьба|La boda fue en mayo.|Свадьба была в мае.
el regalo|подарок|He comprado un regalo.|Я [купил/купила] подарок.
la mudanza|переезд|La mudanza fue el sábado.|Переезд был в субботу.
el examen|экзамен|Esta mañana he hecho un examen.|Сегодня утром я [сдавал/сдавала] экзамен.
la entrevista|собеседование, интервью|Ayer tuve una entrevista.|Вчера у меня было собеседование.
ganar|выигрывать, зарабатывать|Hemos ganado el partido.|Мы выиграли матч.
perder|терять, проигрывать|He perdido las llaves.|Я [потерял/потеряла] ключи.
el partido|матч, партия|El partido empezó a las nueve.|Матч начался в девять.
conseguir|добиться, получить|He conseguido las entradas.|Я [достал/достала] билеты.
ocurrir|происходить|¿Qué ocurrió ayer?|Что вчера произошло?
casarse|жениться, выходить замуж|Se casaron en junio.|Они поженились в июне.
mudarse|переезжать|Nos mudamos en enero.|Мы переехали в январе.
celebrar|праздновать|Hoy hemos celebrado su cumpleaños.|Сегодня мы отпраздновали его день рождения.
enterarse|узнавать|Me he enterado esta mañana.|Я [узнал/узнала] об этом сегодня утром.
# Сегодня и раньше
esta mañana|сегодня утром|Esta mañana he corrido en el parque.|Сегодня утром я [бегал/бегала] в парке.
esta semana|на этой неделе|Esta semana he dormido poco.|На этой неделе я мало [спал/спала].
este año|в этом году|Este año hemos viajado mucho.|В этом году мы много путешествовали.
alguna vez|когда-нибудь|¿Has comido paella alguna vez?|Ты когда-нибудь [ел/ела] паэлью?
todavía no|ещё не|Todavía no he comido.|Я ещё не [ел/ела].
últimamente|в последнее время|Últimamente he trabajado mucho.|В последнее время я много [работал/работала].
de momento|пока что|De momento no ha llamado.|Пока он не звонил.
recientemente|недавно|Abrieron el bar recientemente.|Бар открыли недавно.
la experiencia|опыт|Fue una buena experiencia.|Это был хороший опыт.
el problema|проблема|Hemos tenido un problema.|У нас была проблема.
la solución|решение|He encontrado la solución.|Я [нашёл/нашла] решение.
el error|ошибка|Ha sido un error.|Это была ошибка.
la idea|идея|¡Qué buena idea!|Какая хорошая идея!
la verdad|правда|Me dijo la verdad.|Он сказал мне правду.
algo|что-то|¿Ha pasado algo?|Что-то случилось?
nada|ничего|No ha pasado nada.|Ничего не случилось.
alguien|кто-то|Alguien ha llamado a la puerta.|Кто-то постучал в дверь.
nadie|никто|No vino nadie.|Никто не пришёл.
# Детство
la infancia|детство|Tuve una infancia feliz.|У меня было счастливое детство.
la escuela|школа|Mi escuela estaba cerca de casa.|Моя школа была рядом с домом.
el maestro|учитель начальной школы|El maestro era muy serio.|Учитель был очень серьёзным.
el alumno|ученик|En la clase había veinte alumnos.|В классе было двадцать учеников.
el juguete|игрушка|Tenía muchos juguetes.|У меня было много игрушек.
la pelota|мяч|Jugábamos con una pelota.|Мы играли с мячом.
la muñeca|кукла|Mi hermana tenía una muñeca.|У моей сестры была кукла.
la bicicleta|велосипед|Iba a la escuela en bicicleta.|Я [ездил/ездила] в школу на велосипеде.
el cuento|сказка, рассказ|Mi abuela contaba cuentos.|Бабушка рассказывала сказки.
el dibujo|рисунок|Este dibujo es de mi hija.|Этот рисунок моей дочери.
dibujar|рисовать|Dibujaba todos los días.|Я [рисовал/рисовала] каждый день.
correr|бегать|Corríamos por la calle.|Мы бегали по улице.
crecer|расти|Crecí en un pueblo.|Я [вырос/выросла] в посёлке.
recordar|помнить|No recuerdo su nombre.|Я не помню его имя.
soñar|мечтать, видеть во сне|Soñaba con viajar.|Я [мечтал/мечтала] путешествовать.
pequeñito|совсем маленький|El perro era pequeñito.|Собака была совсем маленькой.
feliz|счастливый|Éramos muy felices.|Мы были очень счастливы.
travieso|озорной|Mi primo era muy travieso.|Мой двоюродный брат был очень озорным.
# Как было раньше
antiguamente|в старину|Antiguamente no había coches.|В старину не было машин.
de niño|в детстве|De niño vivía en Granada.|В детстве он жил в Гранаде.
a menudo|часто|Íbamos a menudo al río.|Мы часто ходили на реку.
todos los días|каждый день|Comía fruta todos los días.|Он ел фрукты каждый день.
de vez en cuando|время от времени|De vez en cuando nos llamaba.|Время от времени она нам звонила.
la costumbre|привычка, обычай|Era una costumbre de mi abuelo.|Это была привычка моего дедушки.
la vida|жизнь|La vida era más lenta.|Жизнь была медленнее.
la fábrica|завод|Mi abuelo trabajaba en una fábrica.|Мой дедушка работал на заводе.
el jardín|сад|Teníamos un jardín.|У нас был сад.
la huerta|огород|En la huerta había tomates.|На огороде росли помидоры.
la vaca|корова|Mis abuelos tenían una vaca.|У бабушки с дедушкой была корова.
la gallina|курица (живая)|Había diez gallinas.|Было десять кур.
la moneda|монета, валюта|Mi tío coleccionaba monedas.|Мой дядя собирал монеты.
barrio obrero|рабочий район|Era un barrio obrero.|Это был рабочий район.
propio|собственный|No tenía habitación propia.|У неё не было своей комнаты.
pobre|бедный|La familia era pobre.|Семья была бедной.
usar|использовать|No usábamos el teléfono.|Мы не пользовались телефоном.
cuidar|заботиться|Mi hermana cuidaba de mí.|Сестра заботилась обо мне.
# Случай на улице
de repente|вдруг|De repente empezó a llover.|Вдруг начался дождь.
la policía|полиция|Llamamos a la policía.|Мы позвонили в полицию.
el ladrón|вор|El ladrón corría muy rápido.|Вор бежал очень быстро.
robar|красть|Le robaron el móvil.|У него украли телефон.
el móvil|мобильный телефон|Sonó el móvil.|Зазвонил телефон.
la cartera|кошелёк, портфель|Encontré una cartera en el suelo.|Я [нашёл/нашла] кошелёк на земле.
caerse|падать|El niño se cayó de la bici.|Ребёнок упал с велосипеда.
gritar|кричать|Alguien gritó en la calle.|На улице кто-то закричал.
sonar|звонить, звучать|Dormía cuando sonó el teléfono.|Он спал, когда зазвонил телефон.
mirar|смотреть|Miraba por la ventana.|Она смотрела в окно.
oír|слышать|Oí un ruido.|Я [услышал/услышала] шум.
esconderse|прятаться|El gato se escondió.|Кот спрятался.
el semáforo|светофор|El semáforo estaba en rojo.|Горел красный свет.
la acera|тротуар|La cartera estaba en la acera.|Кошелёк лежал на тротуаре.
el peatón|пешеход|Los peatones esperaban.|Пешеходы ждали.
el susto|испуг|¡Qué susto!|Как [я испугался/я испугалась]!
la suerte|удача|¡Qué suerte!|Какая удача!
devolver|возвращать|Le devolví la cartera.|Я [вернул/вернула] ему кошелёк.
# Рассказать историю
el principio|начало|Al principio todo iba bien.|Сначала всё шло хорошо.
el final|конец|El final fue triste.|Конец был грустным.
la razón|причина, правота|Tenías razón.|Ты [был прав/была права].
la causa|причина|La causa era sencilla.|Причина была простой.
por eso|поэтому|Llovía, por eso no salimos.|Шёл дождь, поэтому мы не вышли.
sin embargo|однако|Era caro; sin embargo, lo compró.|Это было дорого, однако он купил.
aunque|хотя|Aunque llovía, salimos.|Хотя шёл дождь, мы вышли.
cuando|когда|Cuando llegué, ya no estaba.|Когда я [пришёл/пришла], его уже не было.
enseguida|сразу, тотчас|Vino enseguida.|Он пришёл сразу.
por suerte|к счастью|Por suerte, no pasó nada.|К счастью, ничего не случилось.
por desgracia|к сожалению|Por desgracia, perdimos el tren.|К сожалению, мы опоздали на поезд.
triste|грустный|Estaba triste.|Он был грустным.
enfadado|сердитый|Mi jefe estaba enfadado.|Мой начальник был сердит.
nervioso|нервный, взволнованный|El conductor estaba nervioso.|Водитель нервничал.
sorprendido|удивлённый|Me miró sorprendido.|Он удивлённо посмотрел на меня.
extraño|странный|Era un hombre extraño.|Это был странный человек.
contar|рассказывать, считать|Me contó una historia.|Он рассказал мне историю.
parar|останавливать|El autobús paró de repente.|Автобус вдруг остановился.
# Чувства и общение
regalar|дарить|Le regalé un libro.|Я [подарил/подарила] ему книгу.
prestar|одалживать|¿Me prestas tu bici?|Одолжишь мне велосипед?
pedir|просить, заказывать|Le pedí ayuda.|Я [попросил/попросила] его о помощи.
contestar|отвечать|No me contestó.|Она мне не ответила.
explicar|объяснять|¿Me lo explicas?|Объяснишь мне это?
prometer|обещать|Te lo prometo.|Обещаю тебе.
enviar|отправлять|Le envié un correo.|Я [отправил/отправила] ему письмо.
felicitar|поздравлять|La felicité por su cumpleaños.|Я [поздравил/поздравила] её с днём рождения.
parecer|казаться|Me parece bien.|По-моему, хорошо.
importar|быть важным|No me importa.|Мне всё равно.
interesar|интересовать|Me interesa la historia.|Меня интересует история.
molestar|мешать|El ruido me molesta.|Шум мне мешает.
preocuparse|беспокоиться|No te preocupes.|Не беспокойся.
echar de menos|скучать по|Echo de menos a mis amigos.|Я скучаю по друзьям.
el consejo|совет|Le di un consejo.|Я [дал/дала] ей совет.
el secreto|секрет|Es un secreto.|Это секрет.
la sorpresa|сюрприз|Le preparamos una sorpresa.|Мы готовим ему сюрприз.
el abrazo|объятие|Te mando un abrazo.|Обнимаю тебя.
# Подарки и праздники
las flores|цветы|Le regalé flores a mi madre.|Я [подарил/подарила] маме цветы.
el anillo|кольцо|El anillo es de oro.|Кольцо золотое.
el oro|золото|Un reloj de oro.|Золотые часы.
el reloj|часы|Me regalaron un reloj.|Мне подарили часы.
la tarta|торт|Hicimos una tarta de chocolate.|Мы сделали шоколадный торт.
el chocolate|шоколад|A los niños les gusta el chocolate.|Детям нравится шоколад.
la vela|свеча|La tarta tiene diez velas.|На торте десять свечей.
la Navidad|Рождество|¡Feliz Navidad!|Счастливого Рождества!
la Nochevieja|канун Нового года|En Nochevieja comemos doce uvas.|В новогоднюю ночь мы едим двенадцать виноградин.
las uvas|виноград|Las uvas son dulces.|Виноград сладкий.
la tradición|традиция|Es una tradición española.|Это испанская традиция.
el invitado|гость|Los invitados llegaron tarde.|Гости пришли поздно.
la canción|песня|Le cantamos una canción.|Мы спели ему песню.
el baile|танец|El baile duró toda la noche.|Танцы длились всю ночь.
el papel|бумага, роль|Necesito papel para el regalo.|Мне нужна бумага для подарка.
envolver|заворачивать|¿Me lo puede envolver?|Можете мне это завернуть?
brindar|поднимать тост|Brindamos por la familia.|Мы выпили за семью.
la alegría|радость|¡Qué alegría verte!|Как радостно тебя видеть!
# Здоровая жизнь
la salud|здоровье|Caminar es bueno para la salud.|Ходить пешком полезно для здоровья.
el gimnasio|спортзал|Ve al gimnasio dos veces por semana.|Ходи в спортзал два раза в неделю.
el ejercicio|упражнение|Haz ejercicio cada día.|Делай зарядку каждый день.
la dieta|диета|Sigue una dieta sana.|Он соблюдает здоровую диету.
sano|здоровый, полезный|La fruta es sana.|Фрукты полезны.
el estrés|стресс|Tengo mucho estrés en el trabajo.|У меня много стресса на работе.
el sueño|сон|Tengo sueño.|Я хочу спать.
la enfermera|медсестра|La enfermera me dio una pastilla.|Медсестра дала мне таблетку.
la cita|запись на приём, свидание|Tengo cita con el médico.|Я [записан/записана] к врачу.
el corazón|сердце|Es bueno para el corazón.|Это полезно для сердца.
el cuerpo|тело|Me duele todo el cuerpo.|У меня болит всё тело.
la rodilla|колено|Me duele la rodilla.|У меня болит колено.
caminar|ходить пешком|Camina media hora al día.|Ходи по полчаса в день.
respirar|дышать|Respira despacio.|Дыши медленно.
evitar|избегать|Evita el azúcar.|Избегай сахара.
dejar de|перестать|Deja de fumar.|Бросай курить.
fumar|курить|Aquí no se puede fumar.|Здесь нельзя курить.
relajarse|расслабиться|Relájate un poco.|Расслабься немного.
# Инструкции
el ordenador portátil|ноутбук|Enciende el ordenador portátil.|Включи ноутбук.
la pantalla|экран|Toca la pantalla.|Коснись экрана.
el botón|кнопка|Pulsa el botón verde.|Нажми зелёную кнопку.
la aplicación|приложение|Abre la aplicación.|Открой приложение.
el archivo|файл|Guarda el archivo.|Сохрани файл.
la página|страница|Lee la página diez.|Прочитай десятую страницу.
el enlace|ссылка|Te envío el enlace.|Отправляю тебе ссылку.
el enchufe|розетка|¿Hay un enchufe aquí?|Здесь есть розетка?
el cargador|зарядное устройство|He olvidado el cargador.|Я [забыл/забыла] зарядку.
la batería|батарея|No tengo batería.|У меня села батарея.
guardar|сохранять, хранить|Guarda la contraseña.|Сохрани пароль.
borrar|стирать, удалять|No lo borres.|Не удаляй это.
descargar|скачивать|Descarga el programa.|Скачай программу.
pulsar|нажимать|Pulsa aquí.|Нажми здесь.
conectar|подключать|Conecta el cable.|Подключи кабель.
repetir|повторять|Repite la frase.|Повтори фразу.
la frase|фраза|Escribe una frase.|Напиши фразу.
intentar|пытаться|Inténtalo otra vez.|Попробуй ещё раз.
# Работа и деньги
el sueldo|зарплата|El sueldo es bueno.|Зарплата хорошая.
el contrato|договор|Firmé el contrato ayer.|Вчера я [подписал/подписала] договор.
el horario|расписание|El horario es de nueve a cinco.|График с девяти до пяти.
el puesto|должность|Es un puesto nuevo.|Это новая должность.
el currículum|резюме|Envié mi currículum.|Я [отправил/отправила] своё резюме.
el cliente|клиент|Trabajo para un cliente grande.|Я работаю на крупного клиента.
el proyecto|проект|El proyecto es para mayo.|Проект нужен к маю.
el equipo|команда|Somos un equipo de cinco personas.|Мы команда из пяти человек.
la carrera|высшее образование, карьера|Estudió la carrera de Medicina.|Она училась на медицинском.
la cuenta bancaria|банковский счёт|Quiero abrir una cuenta bancaria.|Я хочу открыть банковский счёт.
el cajero|банкомат, кассир|Busco un cajero.|Я ищу банкомат.
el efectivo|наличные|¿Paga en efectivo?|Вы платите наличными?
el impuesto|налог|Pagamos muchos impuestos.|Мы платим много налогов.
ahorrar|копить, экономить|Ahorro para viajar.|Я коплю на путешествия.
firmar|подписывать|Firme aquí, por favor.|Подпишите здесь, пожалуйста.
rellenar|заполнять|Rellene este formulario.|Заполните эту анкету.
el formulario|анкета, бланк|El formulario es para el banco.|Бланк для банка.
la firma|подпись|Falta la firma.|Не хватает подписи.
# Для чего и почему
el motivo|причина, мотив|¿Cuál es el motivo de su visita?|Какова цель вашего визита?
el objetivo|цель|Mi objetivo es hablar bien.|Моя цель хорошо говорить.
la ayuda|помощь|Gracias por la ayuda.|Спасибо за помощь.
la oportunidad|возможность|Es una gran oportunidad.|Это большая возможность.
la ventaja|преимущество|Tiene muchas ventajas.|У этого много преимуществ.
necesario|необходимый|No es necesario.|Это не обязательно.
posible|возможный|¿Es posible pagar mañana?|Можно заплатить завтра?
seguro|уверенный, надёжный|¿Estás seguro?|Ты уверен?
listo|готовый; умный|Todo está listo.|Всё готово.
la mitad|половина|Pago la mitad.|Я плачу половину.
según|согласно, по|Según el contrato, son dos meses.|По договору это два месяца.
hacia|в сторону, к|Vamos hacia el centro.|Мы идём к центру.
hasta|до|Trabajo hasta las seis.|Я работаю до шести.
desde|с, от|Vivo aquí desde enero.|Я живу здесь с января.
durante|в течение|Estudié durante dos horas.|Я [занимался/занималась] два часа.
entre|между|Entre las dos y las tres.|Между двумя и тремя.
contra|против|Un jarabe contra la tos.|Сироп от кашля.
sobre|о, на|Es un libro sobre España.|Это книга об Испании.
# Планы и мечты
el futuro|будущее|Pienso en el futuro.|Я думаю о будущем.
el plan|план|Tengo un plan.|У меня есть план.
el sueño dorado|заветная мечта|Es mi sueño dorado.|Это моя заветная мечта.
la meta|цель, финиш|Llegaremos a la meta.|Мы дойдём до цели.
el cambio|перемена, сдача|Será un cambio grande.|Это будет большая перемена.
el próximo año|следующий год|El próximo año iré a España.|В следующем году я поеду в Испанию.
algún día|когда-нибудь|Algún día viviré junto al mar.|Когда-нибудь я буду жить у моря.
dentro de|через (о времени), внутри|Volveré dentro de una semana.|Я вернусь через неделю.
quizás|возможно|Quizás sí, quizás no.|Может, да, может, нет.
seguramente|наверняка|Seguramente lloverá.|Наверняка будет дождь.
construir|строить|Construirán una casa.|Они построят дом.
mejorar|улучшать|Mi español mejorará.|Мой испанский станет лучше.
lograr|добиться|Lo lograrás.|У тебя получится.
la jubilación|пенсия|Piensa en la jubilación.|Он думает о пенсии.
el mundo|мир|Viajaré por el mundo.|Я буду путешествовать по миру.
el planeta|планета|Cuidaremos el planeta.|Мы будем беречь планету.
el robot|робот|Los robots ayudarán en casa.|Роботы будут помогать дома.
el coche eléctrico|электромобиль|Compraremos un coche eléctrico.|Мы купим электромобиль.
# Если
si|если|Si llueve, no saldré.|Если пойдёт дождь, я не выйду.
la condición|условие|Tengo una condición.|У меня есть условие.
depende|смотря как|Depende del tiempo.|Зависит от погоды.
el riesgo|риск|Hay un riesgo.|Есть риск.
el pronóstico|прогноз|El pronóstico es bueno.|Прогноз хороший.
la temperatura|температура (воздуха)|La temperatura bajará.|Температура понизится.
el grado|градус|Estaremos a treinta grados.|Будет тридцать градусов.
el paraguas|зонт|Lleva un paraguas.|Возьми зонт.
la excursión|экскурсия, поход|Haremos una excursión.|Мы пойдём в поход.
reservar|бронировать|Reservaré una mesa.|Я забронирую столик.
cancelar|отменять|Si llueve, cancelaremos el viaje.|Если будет дождь, мы отменим поездку.
aprobar|сдать (экзамен)|Si estudias, aprobarás.|Если будешь учиться, сдашь.
suspender|провалить (экзамен)|No quiero suspender.|Не хочу провалиться.
practicar|практиковать|Practico cada día.|Я практикуюсь каждый день.
avisar|предупреждать|Te avisaré mañana.|Я предупрежу тебя завтра.
venir bien|подходить, быть удобным|¿Te viene bien el lunes?|Тебе удобно в понедельник?
de acuerdo|согласен, хорошо|De acuerdo, te llamaré.|Хорошо, я тебе позвоню.
ojalá|хоть бы|¡Ojalá!|Хотелось бы!
`;
const WORDS = [];
{
  let topic = "";
  const male = s => s.replace(/\[([^\]\/]*)\/[^\]]*\]/g, "$1");
  for (const line of WORDS_RAW.trim().split("\n")) {
    if (line[0] === "#") { topic = line.slice(2); continue; }
    const [es, ru, ex, exRu] = line.split("|");
    const id = "w-" + male(es).normalize("NFD").replace(/n\u0303/g, "ny").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z]+/g, "-").replace(/^-|-$/g, "") + (/[áéíóú]/.test(male(es)) ? "_" : "");
    WORDS.push({ id, topic, es, ru, ex, exRu });
  }
}
if (typeof module !== "undefined") module.exports = { WORDS };
