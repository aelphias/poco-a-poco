// Короткие истории: сначала на слух, потом с текстом. Строка истории: испанский|русский. Вопрос начинается с «?»: вопрос|верно|неверно|неверно.
// t-NN — к урокам, x-… — для ежемесячной проверки (уровень в скобках).
const STORIES_RAW = `
# t-01 Новая соседка
Hola, me llamo Elena.|Привет, меня зовут Элена.
Soy de Sevilla, pero vivo en Madrid.|Я из Севильи, но живу в Мадриде.
Tengo un vecino nuevo.|У меня новый сосед.
Se llama Mark y es de Londres.|Его зовут Марк, он из Лондона.
Mark habla solo un poco de español.|Марк совсем немного говорит по-испански.
Siempre dice: «Más despacio, por favor».|Он всегда говорит: «Помедленнее, пожалуйста».
Yo hablo despacio y él entiende.|Я говорю медленно, и он понимает.
Hoy me dice: «¡Buenos días, vecina!».|Сегодня он мне говорит: «Доброе утро, соседка!»
¡Muy bien, Mark!|Молодец, Марк!
? Где живёт Элена?|В Мадриде|В Севилье|В Лондоне
? Что Марк всегда просит?|Говорить медленнее|Говорить по-английски|Повторить имя
? Кто такой Марк?|Новый сосед|Коллега|Преподаватель
# t-02 Завтрак Пако
Paco desayuna en un café cerca de su casa.|Пако завтракает в кафе рядом с домом.
El camarero se llama Luis.|Официанта зовут Луис.
Paco siempre quiere lo mismo: un café con leche y un bocadillo de jamón.|Пако всегда хочет одно и то же: кофе с молоком и бутерброд с хамоном.
Hoy no hay jamón.|Сегодня хамона нет.
—¿Quiere queso? —pregunta Luis.|— Хотите сыр? — спрашивает Луис.
—No, gracias. ¿Hay huevos?|— Нет, спасибо. Яйца есть?
—Sí, claro.|— Да, конечно.
Paco come dos huevos y paga siete euros.|Пако съедает два яйца и платит семь евро.
Mañana quiere su bocadillo.|Завтра он хочет свой бутерброд.
? Чего сегодня нет в кафе?|Хамона|Сыра|Кофе
? Что в итоге ест Пако?|Яйца|Бутерброд с сыром|Суп
? Сколько он платит?|Семь евро|Шесть евро|Два евро
# t-03 Где музей?
Marta es turista y busca el museo.|Марта туристка, она ищет музей.
Hay una plaza, un banco y un bar, pero no hay museo.|Есть площадь, банк и бар, но музея нет.
—Perdón, ¿dónde está el museo?|— Извините, где музей?
—Está cerca. Todo recto y a la derecha.|— Он рядом. Прямо и направо.
Marta va todo recto y gira a la derecha.|Марта идёт прямо и поворачивает направо.
Allí hay un parque muy bonito.|Там очень красивый парк.
Pero el museo está a la izquierda, al lado del puente.|Но музей слева, рядом с мостом.
Hoy es lunes y el museo está cerrado.|Сегодня понедельник, и музей закрыт.
Marta va al parque.|Марта идёт в парк.
? Что ищет Марта?|Музей|Вокзал|Банк
? Где на самом деле музей?|Рядом с мостом|В парке|На площади
? Почему Марта идёт в парк?|Музей закрыт|Она устала|Музей далеко
# t-04 Два сотрудника
Ana y Jorge trabajan en la misma oficina.|Ана и Хорхе работают в одном офисе.
Ana es ingeniera y trabaja con el ordenador.|Ана инженер и работает за компьютером.
Jorge habla mucho por teléfono.|Хорхе много говорит по телефону.
Hoy tienen una reunión a las diez.|Сегодня у них совещание в десять.
Ana llega a las nueve y prepara café.|Ана приходит в девять и готовит кофе.
Jorge llega a las once.|Хорхе приходит в одиннадцать.
—Lo siento, el autobús llega siempre tarde —dice Jorge.|— Простите, автобус всегда опаздывает, — говорит Хорхе.
El jefe no está contento.|Начальник недоволен.
Pero el café está muy rico.|Зато кофе очень вкусный.
? Кем работает Ана?|Инженером|Начальником|Врачом
? Во сколько совещание?|В десять|В девять|В одиннадцать
? Кто опоздал?|Хорхе|Ана|Начальник
# t-05 Суп для бабушки
Es sábado y Pablo está en el mercado.|Суббота, Пабло на рынке.
Quiere hacer una sopa para su abuela.|Он хочет сварить суп для бабушки.
Necesita patatas, cebollas y tomates.|Ему нужны картофель, лук и помидоры.
—¿Cuánto cuestan los tomates?|— Сколько стоят помидоры?
—Dos euros el kilo. Son muy buenos.|— Два евро за килограмм. Они очень хорошие.
Pablo compra un kilo de tomates y dos kilos de patatas.|Пабло покупает килограмм помидоров и два килограмма картофеля.
No tiene bolsa, pero la vendedora le da una.|У него нет пакета, но продавщица даёт ему один.
En casa ve el problema: ¡no hay cebolla!|Дома он видит проблему: нет лука!
La abuela dice: «La sopa sin cebolla también está rica».|Бабушка говорит: «Суп без лука тоже вкусный».
? Сколько стоит килограмм помидоров?|Два евро|Один евро|Четыре евро
? Что Пабло забыл купить?|Лук|Картофель|Помидоры
? Что говорит бабушка?|Суп и так вкусный|Нужно вернуться на рынок|Она не хочет суп
# t-06 Поезд в Толедо
Son las nueve y media de la mañana.|Половина десятого утра.
Sofía está en la estación y busca el tren a Toledo.|София на вокзале и ищет поезд в Толедо.
El tren sale a las diez menos cuarto.|Поезд отходит без четверти десять.
Primero va al andén dos, pero allí hay un tren a Valencia.|Сначала она идёт на вторую платформу, но там поезд в Валенсию.
—Perdón, ¿de qué andén sale el tren a Toledo?|— Извините, с какой платформы отходит поезд в Толедо?
—Del andén cinco. ¡Rápido, faltan tres minutos!|— С пятой. Быстрее, осталось три минуты!
Sofía corre y llega al tren.|София бежит и успевает на поезд.
En el tren mira su billete.|В поезде она смотрит на свой билет.
¡El billete es para mañana!|Билет на завтра!
? Во сколько отходит поезд?|В 9:45|В 9:30|В 10:15
? С какой платформы он отходит?|С пятой|Со второй|С третьей
? Что не так с билетом?|Он на завтра|Он в Валенсию|Он только туда
# t-07 Ночная работа
Carmen es enfermera y trabaja por la noche.|Кармен медсестра и работает ночью.
Se levanta a las cinco de la tarde.|Она встаёт в пять вечера.
Se ducha, se viste y desayuna.|Она принимает душ, одевается и завтракает.
Sus hijos cenan y ella toma café con leche.|Её дети ужинают, а она пьёт кофе с молоком.
A las nueve sale de casa y va al hospital.|В девять она выходит из дома и едет в больницу.
Termina a las siete de la mañana.|Она заканчивает в семь утра.
Entonces sus hijos se despiertan.|В это время её дети просыпаются.
Carmen desayuna con ellos y se acuesta.|Кармен завтракает с ними и ложится спать.
Los domingos no trabaja y duerme por la noche, como todos.|По воскресеньям она не работает и спит ночью, как все.
? Когда Кармен встаёт?|В пять вечера|В семь утра|В девять вечера
? Где она работает?|В больнице|В школе|В кафе
? Что она делает по воскресеньям?|Отдыхает от работы|Работает днём|Ездит к детям
# t-08 Красное пальто
Clara quiere comprar un abrigo negro.|Клара хочет купить чёрное пальто.
En la primera tienda los abrigos son bonitos, pero muy caros.|В первом магазине пальто красивые, но очень дорогие.
En la segunda tienda hay un abrigo negro barato.|Во втором магазине есть недорогое чёрное пальто.
Pero es pequeño, y Clara usa la talla L.|Но оно маленькое, а Клара носит размер L.
—¿Tiene una talla más grande?|— Есть размер побольше?
—En negro no. Tengo este abrigo rojo.|— Чёрного нет. Есть вот это красное.
Clara se prueba el abrigo rojo.|Клара примеряет красное пальто.
Es cómodo, es bonito y cuesta cincuenta euros.|Оно удобное, красивое и стоит пятьдесят евро.
—Me lo llevo —dice Clara.|— Я его беру, — говорит Клара.
? Какое пальто Клара хотела сначала?|Чёрное|Красное|Синее
? Почему она не взяла дешёвое чёрное?|Оно маленькое|Оно некрасивое|Оно дорогое
? Сколько стоит красное пальто?|50 евро|15 евро|500 евро
# t-09 Номер 205
Diego llega al hotel a las once de la noche.|Диего приезжает в отель в одиннадцать вечера.
Está muy cansado y su maleta es grande.|Он очень устал, и чемодан у него большой.
—Su habitación es la doscientos cinco, en la segunda planta.|— Ваш номер двести пять, на третьем этаже.
El ascensor no funciona y Diego sube a pie.|Лифт не работает, и Диего поднимается пешком.
Abre la puerta y ve a un hombre en la cama.|Он открывает дверь и видит в кровати мужчину.
—¡Perdón! —dice Diego, y cierra la puerta.|— Извините! — говорит Диего и закрывает дверь.
En la recepción dicen: «Lo siento, su habitación es la doscientos quince».|На стойке говорят: «Извините, ваш номер двести пятнадцать».
Ahora Diego tiene una habitación grande con vistas al mar.|Теперь у Диего большой номер с видом на море.
Y el desayuno es gratis.|А завтрак бесплатный.
? Почему Диего идёт пешком?|Лифт не работает|Чемодан лёгкий|Он любит спорт
? Кого он видит в номере?|Чужого мужчину|Друга|Администратора
? Какой у него на самом деле номер?|215|205|502
# t-10 Хуан болеет
Hoy Juan no va al trabajo.|Сегодня Хуан не идёт на работу.
Le duele la garganta y tiene tos.|У него болит горло и кашель.
No tiene fiebre, pero está muy cansado.|Температуры нет, но он очень устал.
Su mujer va a la farmacia.|Его жена идёт в аптеку.
El farmacéutico le da un jarabe.|Фармацевт даёт ей сироп.
—Tres veces al día, después de comer.|— Три раза в день, после еды.
Juan tiene que beber mucha agua y descansar.|Хуану нужно пить много воды и отдыхать.
Por la tarde está en el sofá y ve el fútbol.|После обеда он на диване и смотрит футбол.
—¿Estás mejor? —pregunta su mujer. —Sí, pero mañana tampoco puedo trabajar.|— Тебе лучше? — спрашивает жена. — Да, но завтра я тоже не могу работать.
? Что болит у Хуана?|Горло|Голова|Живот
? Как принимать сироп?|После еды три раза в день|Перед сном|Каждые три часа
? Что он делает после обеда?|Смотрит футбол|Работает|Идёт к врачу
# t-11 Планы и дождь
Es viernes y Lucas habla con Nuria.|Пятница, Лукас говорит с Нурией.
—Mañana vamos a ir a la playa. ¿Vienes?|— Завтра мы поедем на пляж. Поедешь?
—¡Sí! Me gusta mucho nadar.|— Да! Я очень люблю плавать.
Quedan a las diez en la estación.|Они договариваются на десять у вокзала.
El sábado Lucas se levanta y mira por la ventana: llueve.|В субботу Лукас встаёт и смотрит в окно: идёт дождь.
Llama a Nuria: «¿Qué hacemos?».|Он звонит Нурии: «Что будем делать?»
—Vamos al cine y después comemos juntos.|— Пойдём в кино, а потом вместе пообедаем.
La película es muy divertida.|Фильм очень весёлый.
El domingo hace sol, pero Lucas tiene que trabajar.|В воскресенье солнечно, но Лукас должен работать.
? Куда они хотели поехать в субботу?|На пляж|В горы|В кино
? Почему план изменился?|Пошёл дождь|Нурия заболела|Поезд опоздал
? Что Лукас делает в воскресенье?|Работает|Едет на пляж|Идёт в кино
# t-12 День рождения дедушки
Mi abuelo se llama Tomás y hoy cumple ochenta años.|Моего дедушку зовут Томас, сегодня ему исполняется восемьдесят.
Toda la familia ha venido a su casa.|Вся семья приехала к нему домой.
Mis padres han comprado una tarta muy grande.|Мои родители купили очень большой торт.
Mi hermana ha hecho paella para doce personas.|Моя сестра приготовила паэлью на двенадцать человек.
Mi tío ha llegado tarde, como siempre.|Дядя опоздал, как всегда.
El abuelo ha abierto los regalos: libros, un sombrero y un teléfono nuevo.|Дедушка открыл подарки: книги, шляпу и новый телефон.
—¿Un teléfono? Yo ya tengo uno —ha dicho.|— Телефон? У меня уже есть, — сказал он.
Pero ha llamado a todos sus amigos con el nuevo.|Но с нового обзвонил всех друзей.
Ha sido un día muy bonito.|Это был очень хороший день.
? Сколько лет дедушке?|80|70|18
? Кто приготовил паэлью?|Сестра|Мама|Дядя
? Что дедушка сделал с новым телефоном?|Обзвонил друзей|Отдал дяде|Не стал брать
# t-13 Все заняты
Son las ocho de la tarde y en casa de los García nadie descansa.|Восемь вечера, и дома у семьи Гарсия никто не отдыхает.
El padre está cocinando y la radio está sonando.|Отец готовит, играет радио.
La madre está hablando por teléfono en el salón.|Мать говорит по телефону в гостиной.
Los niños están haciendo los deberes, o eso dicen.|Дети делают уроки, по крайней мере так говорят.
En realidad están jugando con el móvil.|На самом деле они играют в телефоне.
El perro está durmiendo en el sofá.|Собака спит на диване.
De repente se va la luz.|Вдруг гаснет свет.
Ahora nadie está trabajando: todos están sentados en la cocina con una vela.|Теперь никто не занят: все сидят на кухне со свечой.
Están hablando y riendo.|Они разговаривают и смеются.
Media hora después vuelve la luz, pero ellos siguen en la mesa.|Через полчаса свет возвращается, но они всё ещё за столом.
? Что на самом деле делают дети?|Играют в телефоне|Делают уроки|Спят
? Что случилось вдруг?|Погас свет|Зазвонил телефон|Пришли гости
? Что было, когда свет вернулся?|Все остались за столом|Все вернулись к делам|Дети легли спать
# t-14 Тортилья без яиц
Raúl quiere hacer una tortilla de patatas.|Рауль хочет приготовить картофельную тортилью.
Las patatas las tiene, la cebolla también.|Картофель у него есть, лук тоже.
El aceite lo encuentra en el armario.|Масло он находит в шкафу.
Pero ¿y los huevos? No los ve en la nevera.|А яйца? В холодильнике он их не видит.
Llama a su vecina: «¿Tienes huevos?».|Он звонит соседке: «У тебя есть яйца?»
—Sí, tengo seis. Te los llevo ahora.|— Да, шесть. Сейчас принесу.
La vecina llega con los huevos y una botella de vino.|Соседка приходит с яйцами и бутылкой вина.
Raúl corta las patatas y ella las fríe.|Рауль режет картофель, а она его жарит.
La tortilla está un poco salada, pero la comen toda.|Тортилья немного пересолена, но они съедают её всю.
? Чего не хватало Раулю?|Яиц|Масла|Картофеля
? Кто жарит картофель?|Соседка|Рауль|Никто
? Какой получилась тортилья?|Немного солёной|Сладкой|Сгоревшей
# t-15 Два брата
Andrés y Mateo son hermanos, pero son muy diferentes.|Андрес и Матео братья, но они очень разные.
Andrés es mayor y más alto que Mateo.|Андрес старше и выше Матео.
Mateo es más divertido y habla más que su hermano.|Матео веселее и говорит больше, чем брат.
Andrés vive en el centro, en un piso pequeño y caro.|Андрес живёт в центре, в маленькой дорогой квартире.
Mateo vive en un pueblo, en una casa más grande y más barata.|Матео живёт в посёлке, в доме побольше и подешевле.
Andrés dice que la ciudad es mejor porque hay teatros y museos.|Андрес говорит, что город лучше, потому что там театры и музеи.
Mateo dice que el pueblo es menos moderno, pero más tranquilo.|Матео говорит, что посёлок не такой современный, зато спокойнее.
Los domingos comen juntos en casa de su madre.|По воскресеньям они вместе обедают у мамы.
Allí están de acuerdo: la paella de mamá es la mejor del mundo.|Тут они согласны: мамина паэлья лучшая в мире.
? Кто старше?|Андрес|Матео|Они близнецы
? Почему Матео нравится посёлок?|Там спокойнее|Там есть театры|Там современнее
? В чём они согласны?|Мамина паэлья лучшая|Город лучше|Дом слишком дорогой
# t-16 Один день в Гранаде
El sábado pasado Irene visitó Granada con su hermana.|В прошлую субботу Ирене с сестрой посетили Гранаду.
Salieron de casa muy temprano y cogieron el primer tren.|Они вышли из дома очень рано и сели на первый поезд.
Por la mañana visitaron el castillo y sacaron muchas fotos.|Утром они посетили замок и сделали много фотографий.
Después comieron en un bar pequeño.|Потом поели в маленьком баре.
El camarero les explicó la historia del barrio.|Официант рассказал им историю района.
Por la tarde se perdieron en las calles estrechas.|После обеда они заблудились на узких улицах.
Una mujer mayor las ayudó a encontrar la estación.|Пожилая женщина помогла им найти вокзал.
Llegaron cinco minutos tarde y perdieron el tren.|Они опоздали на пять минут, и поезд ушёл.
Al final durmieron en Granada y volvieron el domingo.|В итоге переночевали в Гранаде и вернулись в воскресенье.
? Что они делали утром?|Осматривали замок|Обедали в баре|Искали вокзал
? Кто помог им найти вокзал?|Пожилая женщина|Официант|Полицейский
? Когда они вернулись домой?|В воскресенье|В субботу вечером|В понедельник
# t-17 Остров
El verano pasado fuimos a una isla pequeña.|Прошлым летом мы ездили на маленький остров.
El primer día hizo mucho viento y el barco no pudo salir.|В первый день был сильный ветер, и корабль не смог выйти.
Tuvimos que esperar en el puerto toda la noche.|Нам пришлось ждать в порту всю ночь.
Un pescador vino y nos dio café caliente.|Пришёл рыбак и дал нам горячего кофе.
Nos dijo: «La isla no se va, tranquilos».|Он сказал нам: «Остров не уйдёт, спокойно».
Por la mañana salió el sol y el viaje fue muy bonito.|Утром вышло солнце, и поездка была чудесной.
Estuvimos en la isla tres días sin teléfono.|Мы пробыли на острове три дня без телефона.
Nadamos, comimos pescado y vimos miles de estrellas.|Мы плавали, ели рыбу и видели тысячи звёзд.
Fue el mejor viaje de mi vida.|Это была лучшая поездка в моей жизни.
? Почему корабль не вышел в первый день?|Был сильный ветер|Он сломался|Не было билетов
? Что сделал рыбак?|Дал им кофе|Отвёз на остров|Продал рыбу
? Сколько дней они были на острове?|Три|Один|Неделю
# t-18 Ключи
Esta semana Óscar ha tenido muy mala suerte.|На этой неделе Оскару очень не везло.
El lunes perdió las llaves de casa.|В понедельник он потерял ключи от дома.
El martes llegó tarde a una entrevista.|Во вторник опоздал на собеседование.
El miércoles se rompió su móvil.|В среду сломался его телефон.
Hoy es jueves y todavía no ha pasado nada malo.|Сегодня четверг, и пока ничего плохого не случилось.
Esta mañana ha recibido un correo de la empresa.|Сегодня утром он получил письмо из компании.
¡Ha conseguido el trabajo!|Он получил работу!
Ha llamado a su madre desde el teléfono de un amigo.|Он позвонил маме с телефона друга.
—Yo también tengo una noticia —ha dicho ella—. He encontrado tus llaves en mi cocina.|— У меня тоже новость, — сказала она. — Я нашла твои ключи у себя на кухне.
? Что случилось в среду?|Сломался телефон|Потерялись ключи|Было собеседование
? Какую новость он получил сегодня?|Его взяли на работу|Ему отказали|Перенесли встречу
? Где были ключи?|У мамы на кухне|На работе|У друга
# t-19 Лето у бабушки
Cuando Rosa era niña, pasaba los veranos en el pueblo de su abuela.|Когда Роса была маленькой, она проводила лето в бабушкином посёлке.
La casa era vieja y tenía un jardín muy grande.|Дом был старый, с очень большим садом.
Por la mañana Rosa iba a buscar huevos.|Утром Роса ходила за яйцами.
Las gallinas corrían y ella reía.|Куры бегали, а она смеялась.
Después nadaba en el río con sus primos.|Потом она плавала в реке с двоюродными братьями.
No había televisión, pero nunca estaban aburridos.|Телевизора не было, но им никогда не было скучно.
Por la noche la abuela contaba cuentos y todos escuchaban.|Вечером бабушка рассказывала сказки, и все слушали.
Ahora Rosa vive en la ciudad y trabaja mucho.|Сейчас Роса живёт в городе и много работает.
Pero cada verano vuelve al pueblo y cuenta los mismos cuentos a sus hijos.|Но каждое лето она возвращается в посёлок и рассказывает те же сказки своим детям.
? Что Роса делала по утрам?|Ходила за яйцами|Плавала в реке|Смотрела телевизор
? Чего не было в доме?|Телевизора|Сада|Кур
? Что она делает теперь каждое лето?|Возвращается в посёлок|Работает в городе|Едет на море
# t-20 Сумка в метро
Eran las ocho de la mañana y el metro estaba lleno.|Было восемь утра, метро было переполнено.
Inés leía un libro y no miraba su bolso.|Инес читала книгу и не смотрела за сумкой.
De repente un chico gritó: «¡Señora, su bolso!».|Вдруг какой-то парень крикнул: «Сеньора, ваша сумка!»
Un hombre corría hacia la salida con el bolso de Inés.|К выходу бежал мужчина с сумкой Инес.
El chico corrió detrás de él.|Парень побежал за ним.
En la puerta había dos policías que tomaban café.|У дверей двое полицейских пили кофе.
El ladrón los vio, tuvo miedo y tiró el bolso al suelo.|Вор увидел их, испугался и бросил сумку на пол.
Dentro estaba todo: la cartera, las llaves y el móvil.|Внутри было всё: кошелёк, ключи и телефон.
Inés invitó al chico a desayunar, y ahora son buenos amigos.|Инес пригласила парня позавтракать, и теперь они хорошие друзья.
? Что делала Инес в метро?|Читала|Спала|Говорила по телефону
? Почему вор бросил сумку?|Увидел полицейских|Она была пустой|Он упал
? Что пропало из сумки?|Ничего|Телефон|Кошелёк
# t-21 Два одинаковых подарка
Es el cumpleaños de Marta y sus amigos quieren darle una sorpresa.|У Марты день рождения, и друзья хотят сделать ей сюрприз.
Álex le compra un reloj y se lo da a Juan para guardarlo.|Алекс покупает ей часы и отдаёт Хуану на хранение.
Juan no le dice nada a nadie, pero olvida el reloj en el autobús.|Хуан никому ничего не говорит, но забывает часы в автобусе.
Está muy preocupado y le compra otro igual.|Он очень волнуется и покупает такие же.
Por la tarde llaman a la puerta: es el conductor del autobús.|Вечером звонят в дверь: это водитель автобуса.
—He encontrado esto. En la caja está su dirección.|— Я нашёл вот это. На коробке ваш адрес.
Ahora tienen dos relojes.|Теперь у них двое часов.
Uno se lo dan a Marta y el otro se lo regalan al conductor.|Одни они дарят Марте, а другие водителю.
A los dos les encanta el regalo.|Обоим подарок очень нравится.
? Где Хуан забыл часы?|В автобусе|В магазине|Дома у Марты
? Кто их вернул?|Водитель|Алекс|Полицейский
? Кому достались вторые часы?|Водителю|Хуану|Алексу
# t-22 Совет бабушки
Víctor no duerme bien y va al médico.|Виктор плохо спит и идёт к врачу.
—Haz deporte y no mires el móvil por la noche —le dice el médico.|— Занимайся спортом и не смотри в телефон на ночь, — говорит ему врач.
Su amiga le dice: «Bebe leche caliente».|Подруга говорит ему: «Пей горячее молоко».
Su jefe le dice: «Trabaja menos», y le da más trabajo.|Начальник говорит: «Работай меньше» и даёт ему ещё работы.
Víctor lo prueba todo, pero sigue sin dormir.|Виктор пробует всё, но так и не спит.
Entonces llama a su abuela.|Тогда он звонит бабушке.
—Abre la ventana, apaga la luz y escucha esta historia —dice ella.|— Открой окно, выключи свет и послушай эту историю, — говорит она.
La abuela empieza a contar la historia de su primer trabajo.|Бабушка начинает рассказывать историю своей первой работы.
Cinco minutos después, Víctor ya está durmiendo.|Через пять минут Виктор уже спит.
? Что советует врач?|Спорт и без телефона на ночь|Горячее молоко|Работать меньше
? Что делает начальник?|Даёт ещё работы|Даёт отпуск|Звонит врачу
? Что в итоге помогло?|Рассказ бабушки|Молоко|Спорт
# t-23 Первое собеседование
Laura busca trabajo para pagar sus estudios.|Лаура ищет работу, чтобы платить за учёбу.
Ha enviado su currículum a diez empresas.|Она отправила резюме в десять компаний.
Una la ha llamado para una entrevista el jueves.|Одна позвала её на собеседование в четверг.
Por la mañana sale tarde de casa por la lluvia.|Утром она поздно выходит из дома из-за дождя.
Corre por el parque y llega con los zapatos sucios.|Она бежит через парк и приходит в грязных туфлях.
—Perdón por los zapatos —dice.|— Простите за туфли, — говорит она.
La directora se ríe: «Yo también he venido por el parque».|Директор смеётся: «Я тоже шла через парк».
Hablan durante una hora de libros y de proyectos.|Они час говорят о книгах и проектах.
El trabajo es para tres meses, pero para Laura es un buen principio.|Работа на три месяца, но для Лауры это хорошее начало.
? Зачем Лауре работа?|Платить за учёбу|Купить туфли|Переехать
? Почему она вышла поздно?|Из-за дождя|Проспала|Искала резюме
? На какой срок работа?|Три месяца|Год|Десять недель
# t-24 Письмо себе
Hugo escribe una carta para abrirla dentro de cinco años.|Уго пишет письмо, чтобы открыть его через пять лет.
«Hola, Hugo del futuro», empieza.|«Привет, Уго из будущего», начинает он.
«Seguramente vivirás en otra ciudad y hablarás bien español.|«Наверняка ты будешь жить в другом городе и хорошо говорить по-испански.
Quizás tendrás un perro.|Может, у тебя будет собака.
Si todavía trabajas en el banco, cambia de trabajo.|Если ты всё ещё работаешь в банке, смени работу.
Si has aprendido a cocinar, invita a mamá a cenar.|Если научился готовить, пригласи маму на ужин.
Y si lees esta carta en un tren hacia el mar, sonríe.»|А если читаешь это письмо в поезде к морю, улыбнись».
Hugo guarda la carta en un libro.|Уго прячет письмо в книгу.
Mañana comprará el libro de cocina.|Завтра он купит кулинарную книгу.
? Когда Уго откроет письмо?|Через пять лет|Завтра|Через год
? Что он советует, если всё ещё работает в банке?|Сменить работу|Завести собаку|Попросить повышения
? Что он сделает завтра?|Купит кулинарную книгу|Поедет к морю|Позвонит маме
# x-a1a Проверка A1: письмо от Сильвии
Hola, soy Silvia y vivo en Valencia con mi marido y dos hijos.|Привет, я Сильвия, живу в Валенсии с мужем и двумя детьми.
Trabajo en una farmacia cerca de la playa.|Я работаю в аптеке рядом с пляжем.
Empiezo a las nueve y termino a las tres.|Я начинаю в девять и заканчиваю в три.
Por la tarde voy a la piscina con mi hija.|После обеда я хожу с дочкой в бассейн.
A mi hijo no le gusta nadar, le gusta el fútbol.|Сын не любит плавать, он любит футбол.
Los sábados vamos al mercado y compramos pescado.|По субботам мы ходим на рынок и покупаем рыбу.
Este verano vamos a ir a la montaña.|Этим летом мы поедем в горы.
? Где работает Сильвия?|В аптеке|В бассейне|На рынке
? До которого часа она работает?|До трёх|До девяти|До шести
? Что любит её сын?|Футбол|Плавание|Рыбалку
? Куда семья едет летом?|В горы|На пляж|В Валенсию
# x-a1b Проверка A1: день в городе
Hoy es domingo y hace sol.|Сегодня воскресенье, солнечно.
Pedro y su mujer quieren visitar el centro.|Педро с женой хотят посмотреть центр.
Van en autobús porque su coche es viejo y no funciona.|Они едут на автобусе, потому что машина у них старая и не работает.
Primero toman un café en la plaza.|Сначала они пьют кофе на площади.
El museo abre a las once y la entrada cuesta seis euros.|Музей открывается в одиннадцать, вход стоит шесть евро.
A las dos tienen hambre y comen arroz con pollo.|В два они хотят есть и едят рис с курицей.
Después Pedro compra un sombrero y su mujer, un libro.|Потом Педро покупает шляпу, а его жена книгу.
? Почему они едут на автобусе?|Машина не работает|Автобус дешевле|Идёт дождь
? Во сколько открывается музей?|В 11|В 6|В 2
? Что они едят?|Рис с курицей|Рыбу|Суп
? Что покупает Педро?|Шляпу|Книгу|Кофе
# x-a2a Проверка A2: возвращение
Julia nació en un pueblo pequeño, pero se fue cuando tenía dieciocho años.|Хулия родилась в маленьком посёлке, но уехала, когда ей было восемнадцать.
En la ciudad trabajaba en un banco y vivía sola.|В городе она работала в банке и жила одна.
Ganaba bastante dinero, pero no era feliz.|Она неплохо зарабатывала, но не была счастлива.
Un día su padre la llamó: «Voy a vender la panadería».|Однажды ей позвонил отец: «Я продаю пекарню».
Julia lo pensó durante una semana y dejó el banco.|Хулия думала неделю и ушла из банка.
Al principio todo fue difícil, porque no sabía hacer pan.|Сначала всё было трудно, потому что она не умела печь хлеб.
Ahora su pan es el más famoso de la región.|Теперь её хлеб самый известный в области.
Si todo va bien, el año que viene abrirá otra panadería.|Если всё пойдёт хорошо, в следующем году она откроет ещё одну пекарню.
? Почему Хулия вернулась?|Отец решил продать пекарню|Её уволили из банка|Она заболела
? Какой была её жизнь в городе?|Денег хватало, но счастья не было|Бедной, но весёлой|Очень короткой
? Почему сначала было трудно?|Она не умела печь хлеб|Не было покупателей|Отец был против
? Что она сделает в следующем году?|Откроет ещё одну пекарню|Вернётся в город|Продаст пекарню
# x-a2b Проверка A2: чужой чемодан
Cuando Bruno llegó a casa, abrió la maleta y no encontró su ropa.|Когда Бруно приехал домой, он открыл чемодан и не нашёл своей одежды.
Dentro había vestidos, zapatos de baile y una carta.|Внутри были платья, танцевальные туфли и письмо.
La maleta era igual que la suya, pero no era la suya.|Чемодан был такой же, как у него, но не его.
En la carta leyó un nombre y el número de un teatro.|В письме он прочёл имя и номер театра.
Llamó enseguida y contestó una mujer muy nerviosa.|Он сразу позвонил, и ответила очень взволнованная женщина.
—¡Bailo esta noche y no tengo los zapatos! ¿Me los puede traer?|— Я танцую сегодня вечером, а туфель нет! Можете мне их привезти?
Bruno cogió un taxi y se los llevó.|Бруно взял такси и отвёз их ей.
Ella le devolvió su maleta y le regaló dos entradas.|Она вернула ему чемодан и подарила два билета.
? Как Бруно понял, что чемодан чужой?|Там не было его одежды|Он был другого цвета|Ему позвонили
? Как он нашёл владелицу?|По номеру театра в письме|Через аэропорт|Через полицию
? Почему женщина волновалась?|Вечером ей выступать|Она опоздала на рейс|Потеряла письмо
? Что она ему подарила?|Два билета|Туфли|Чемодан
`;
const STORIES = [];
for (const line of STORIES_RAW.trim().split("\n")) {
  if (line[0] === "#") { const [, id, t] = /^# (\S+) (.+)$/.exec(line); STORIES.push({ id, t, s: [], q: [] }); continue; }
  const [a, b, ...w] = line.replace(/^\? /, "").split("|"), last = STORIES.at(-1);
  if (line[0] === "?") last.q.push({ q: a, a: b, w }); else last.s.push({ es: a, ru: b });
}
if (typeof module !== "undefined") module.exports = { STORIES };
