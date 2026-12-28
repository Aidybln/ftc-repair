import type { Lang } from '../src/t.ts'

/** Patterns of what teams say. {a|b} means a or b. scripts/ai.ts makes thousands of sentences out of them, and the AI learns from these. */
export const FRAMES: Record<string, Record<Lang, string[]>> = {
  'no-power': {
    en: ['{robot|bot|hub|control hub|whole robot|it} {wont|does not|doesnt|will not} {turn on|power on|start up|start|boot}', '{no|zero} {power|lights|light|sign of life} {on the robot|at all|on the hub|anywhere}', '{robot|hub|everything} is {completely |totally |}{dead|off|black}', '{nothing happens|nothing} when {we flip|I press|you press} the {switch|power button|main switch}', '{battery|new battery|charged battery} is {in|plugged in|connected} but {robot|hub|it} {is dead|has no power|does nothing|stays off}', 'hub light is {off|not on|dead}', '{fuse|battery fuse|the fuse} {blew|is blown|blows|burned out|keeps blowing|is broken}'],
    ru: ['{робот|хаб|контрол хаб|он|всё} {не включается|не запускается|не стартует|не подаёт признаков жизни|мёртвый|сдох|не оживает}', '{нет|вообще нет|пропало} {питания|света|энергии|тока} {на роботе|на хабе|}', '{нажимаю|щёлкаю|включаю|жму} {выключатель|кнопку|тумблер}, {ничего не происходит|и ничего|а он молчит|робот не включается}', '{батарея|аккумулятор|новый аккумулятор} {вставлен|подключена|заряжен}, {а|но} {робот|хаб} {мёртвый|не включается|не работает}', '{лампочка|огонёк|светодиод|индикатор} {не горит|потух|погас|не светится} {на хабе|}', '{предохранитель|предохранитель батареи} {сгорел|перегорел|горит|выбило|вылетел|постоянно сгорает}'],
    kk: ['{робот|хаб|контрол хаб|бәрі} {қосылмайды|қосылмай тұр|іске қосылмайды|өлі|жанбайды}', '{қуат|ток|жарық} {жоқ|мүлдем жоқ|келмейді}', '{қосқышты|батырманы} {бассам да|басамын}, {ештеңе болмайды|робот қосылмайды|үндемейді}', '{батарея|аккумулятор} {қосулы|зарядталған|салынған}, бірақ {робот|хаб} {қосылмайды|өлі|істемейді}', '{шам|лампочка|индикатор} {жанбайды|сөніп қалған|жанбай тұр}', '{сақтандырғыш|батареяның сақтандырғышы} {күйіп кетті|жанып кетті|күйе береді|істен шықты}'],
  },
  'brown-out': {
    en: ['{robot|bot|it} {slows down|gets slow|gets weak|dies|shuts down|restarts|disconnects} when {we drive|driving|the lift goes up|we lift|it lifts|motors run|we push}', '{voltage|battery voltage|volts} {drops|falls|goes down|sags} {when driving|under load|during the match|a lot}', '{battery|batteries} {dies|drains|runs out|goes flat|empties} {fast|too fast|quickly|in a minute}', '{low|weak|bad} {battery|voltage|power} {when driving|during match|}', '{motors|robot} {are|is} {slow|weak|sluggish} {today|after a while|at the end of the match}', 'not enough {power|battery} to {lift|drive}'],
    ru: ['{робот|он|бот} {слабеет|тормозит|вырубается|отключается|глохнет|перезагружается|умирает} {при движении|когда едет|когда едем|когда поднимаем лифт|под нагрузкой|когда поднимает груз}', '{напряжение|вольтаж|заряд} {падает|проседает|скачет|резко падает} {при езде|под нагрузкой|во время матча|}', '{батарея|батарейка|акум|аккумулятор} {быстро садится|сразу садится|быстро разряжается|не держит|слабая|дохлая}', '{моторы|робот|колёса} {медленные|слабые|еле крутятся|еле едет|вялые|тянут слабо}', 'не хватает {мощности|заряда|энергии|батареи}'],
    kk: ['{робот|ол} {баяулайды|өшіп қалады|әлсірейді|қайта қосылады|ажырап қалады} {жүргенде|лифт көтергенде|жүк көтергенде|күш түскенде}', '{кернеу|вольт|заряд} {түседі|түсіп кетеді|азаяды|қатты түседі} {жүргенде|матч кезінде|}', '{батарея|аккумулятор} {тез отырады|тез бітеді|ұстамайды|әлсіз}', '{моторлар|робот|дөңгелектер} {баяу|әлсіз|әрең айналады|әрең жүреді}', '{қуат|заряд|батарея} {жетпейді|аз}'],
  },
  'blinking-orange': {
    en: ['{light|hub light|led|status light|lamp} {is |}{blinking|flashing|blinks|flashes} {orange|amber}', '{orange|amber} {light|led|blink|flash} on {the |}{hub|control hub|box}', 'why is {the hub|the light} {orange|blinking orange}'],
    ru: ['{огонёк|лампочка|лампа|светодиод|индикатор|свет|хаб} {мигает|моргает|горит|светит} {оранжевым|рыжим}', '{оранжевый|рыжий} {огонёк|свет|индикатор|цвет} {на хабе|мигает|моргает}'],
    kk: ['{шам|хаб|лампа|индикатор|жарық} {қызғылт сары|сарғыш|оранж} {болып |}{жыпылықтайды|жанып тұр|жыпылықтап тұр|жанады}', '{қызғылт сары|сарғыш} {шам|жарық|индикатор} {жыпылықтайды|жанып тұр}'],
  },
  'light/blink-yellow': {
    en: ['{light|hub light|led|status light|lamp} {is |}{blinking|flashing|blinks|flashes} yellow', 'yellow {light|led|lamp} {blinks|flashes|is blinking|is flashing} {on the hub|on the control hub|}'],
    ru: ['{огонёк|лампочка|светодиод|индикатор|хаб} {мигает|моргает} {жёлтым|жёлтым светом}', 'жёлтый {огонёк|свет|индикатор} {мигает|моргает} {на хабе|}'],
    kk: ['{шам|хаб|лампа|индикатор} сары {болып |}{жыпылықтайды|жыпылықтап тұр}', '{хабта |}сары {шам|жарық|индикатор} {жыпылықтайды|жыпылықтап тұр}'],
  },
  'light/blink-magenta': {
    en: ['{light|hub light|led|status light|lamp} {is |}{blinking|flashing|blinks|flashes} {magenta|purple|pink|violet}', '{magenta|purple|pink|violet} {light|led|lamp} {blinks|flashes|is blinking|is flashing} {on the hub|}'],
    ru: ['{огонёк|лампочка|светодиод|индикатор|хаб} {мигает|моргает} {фиолетовым|розовым|пурпурным|сиреневым}', '{фиолетовый|розовый|пурпурный|сиреневый} {огонёк|свет|индикатор} {мигает|моргает} {на хабе|}'],
    kk: ['{шам|хаб|лампа|индикатор} {күлгін|алқызыл|қызғылт} {болып |}{жыпылықтайды|жыпылықтап тұр}', '{хабта |}{күлгін|алқызыл} {шам|жарық|индикатор} {жыпылықтайды|жыпылықтап тұр}'],
  },
  'power-cut': {
    en: ['{robot|it|hub} {turns off|shuts off|dies|loses power|restarts|reboots|resets} {when|after|if} {we hit something|we crash|it bumps the wall|someone rams us|we get pushed|a collision|I move the cable|it shakes}', '{power|battery} {plug|cable|connector|wire} is {loose|wobbly|falling out|coming off}', 'power {cuts out|goes off|is gone} {on impact|after a hit|when bumped}'],
    ru: ['{робот|он|хаб|всё} {выключается|вырубается|гаснет|отключается|перезагружается|теряет питание} {от удара|после удара|при столкновении|когда врезаемся|если толкнуть|от тряски|когда в нас врезались}', '{провод|кабель|разъём|штекер|контакт} {питания|батареи|} {болтается|отходит|шатается|выпадает|плохо держится}', '{питание|ток} {пропадает|отваливается|прерывается} {при ударе|если пошевелить|от толчка}'],
    kk: ['{робот|хаб|ол} {өшеді|өшіп қалады|сөнеді|қуаты жоғалады|қайта қосылады} {соғылғанда|соққыдан|соқтығысқанда|итергенде|шайқалғанда}', '{сым|кабель|жалғағыш|разъём} {босап қалған|қозғалады|шығып кетеді|нашар тұр}', '{қуат|ток} {жоғалады|үзіледі} {соққыдан|сымды қозғаса}'],
  },
  'solid-blue': {
    en: ['{hub|light|hub light|led} {stays|is|stuck on|keeps|remains} {blue|solid blue|just blue} {and never turns green|forever|for minutes|all the time|}', '{blue|solid blue} light {does not go away|never goes green|wont turn green|stays on}', '{control hub|hub} {wont go green|never gets green|only shows blue}'],
    ru: ['{огонёк|лампочка|свет|индикатор|хаб} {просто |всё время |постоянно |}{горит|светит|светится} {синим|голубым}', '{синий|голубой} {огонёк|свет|индикатор} {не гаснет|не меняется|горит и всё|не становится зелёным}', '{зелёный|зелёный огонёк} {не появляется|не загорается}, {только синий|горит синий}', 'хаб {завис|застрял} на {синем|голубом}'],
    kk: ['{шам|хаб|жарық|индикатор} {үнемі |тек |}көк {жанып тұр|болып тұр|жанады|тұрып қалды}', 'көк {шам|жарық} {өшпейді|өзгермейді|жасылға ауыспайды|тұрып қалды}', '{жасыл|жасыл шам} {жанбайды|шықпайды|болмайды}'],
  },
  'blinking-blue': {
    en: ['{light|hub|hub light|led} {keeps |is |}{blinking|flashing|blinks|flashes} blue {all the time|nonstop|and nothing works|}', '{blue|blue light} {flashing|blinking|blinks} {on the hub|nonstop|fast|again and again}'],
    ru: ['{огонёк|лампочка|свет|индикатор|хаб} {всё время |постоянно |}{мигает|моргает|мерцает} {синим|голубым}', '{синий|голубой} {огонёк|свет|индикатор} {мигает|моргает|мерцает}'],
    kk: ['{шам|хаб|жарық|индикатор} көк {болып |}{жыпылықтайды|жыпылықтап тұр|жанып-сөнеді}', 'көк {шам|жарық} {жыпылықтайды|жыпылықтап тұр|жанып-сөніп тұр}'],
  },
  'cannot-connect': {
    en: ['{phone|tablet|driver hub|driver station|ds|laptop} {cant|wont|does not|doesnt} {connect to|pair with|find|see|join} {the robot|robot|the hub|control hub|robot wifi}', '{no|cant find|cant see} {robot |hub |}{wifi|network|signal|connection} {in the list|on the phone|}', '{wifi|robot} {password|name} {is wrong|wrong|forgotten}', '{driver station|app} says {disconnected|not connected|no connection|searching}', '{pairing|connecting} {fails|does not work|is not working}', '{no ping|ping is missing}'],
    ru: ['{телефон|планшет|пульт|драйвер хаб|драйвер стейшн|дс} {не подключается|не видит|не находит|не может найти|не коннектится|не цепляется} {к роботу|робота|хаб|сеть робота|}', '{не видно|нет|не могу найти|пропала} {вайфая робота|вай-фай робота|сети робота|сеть|связи|подключения}', '{пароль|имя сети} {не подходит|неправильный|забыли}', '{не могу|не получается} {подключиться|соединиться|спарить} {к роботу|с роботом|}', '{пишет|показывает} {отключено|нет связи|disconnected|нет подключения}', '{нет пинга|пинга нет}'],
    kk: ['{телефон|планшет|пульт|драйвер хаб|драйвер стейшн} {роботқа қосылмайды|роботты көрмейді|роботты таппайды|хабты көрмейді|хабты таппайды}', '{роботтың|хабтың} {вайфайы|вай-файы|желісі} {көрінбейді|жоқ|шықпайды|табылмайды}', '{құпиясөз|пароль} {қате|сәйкес емес|ұмытып қалдық}', '{роботқа|хабқа} {қосыла алмаймын|қосылу мүмкін емес|жалғанбайды}', '{байланыс|пинг} жоқ {деп жазады|}'],
  },
  'drops-out': {
    en: ['{robot|it|driver station|connection|wifi|link} {disconnects|drops|cuts out|gets lost|keeps dropping|keeps disconnecting} {during the match|mid match|in the middle|at competitions|randomly|all the time}', '{lost|losing|lose} {connection|wifi|signal|the robot} {in the match|during the game|again and again}', '{wifi|connection|ping} is {bad|terrible|unstable|very high} {at the event|in the gym|}'],
    ru: ['{связь|вайфай|соединение|сигнал|робот|коннект} {пропадает|обрывается|отваливается|рвётся|теряется|отключается} {во время матча|посреди матча|на соревнованиях|постоянно|иногда|сам}', '{теряем|потеряли|теряется} {связь|робота|сигнал} {во время игры|в матче|}', '{плохой|ужасный|нестабильный|высокий} {вайфай|пинг|сигнал} {на соревнованиях|в зале|}'],
    kk: ['{байланыс|вайфай|вай-фай|сигнал|робот} {үзіледі|жоғалады|ажырап қалады|үзіле береді|жоғалып кетеді} {матч кезінде|ойын кезінде|жарыста|матч ортасында|}', '{вайфай|пинг|байланыс} {нашар|тұрақсыз|жоғары} {жарыста|залда|}'],
  },
  static: {
    en: ['{robot|it} {freezes|stops|glitches|goes crazy|acts weird|disconnects} {after|when} {touching the wall|it touches the wall|hitting another robot|touching a robot|it touches metal}', '{static|electric|static electricity} {shock|shocks|discharge} {from the robot|on the robot|when I touch it|}', 'robot {shocks|zaps|zapped} me'],
    ru: ['{робот|он} {зависает|глючит|останавливается|сходит с ума|тупит} {после касания стены|когда касается бортика|когда касается другого робота|после контакта с роботом|у бортика}', '{робот|корпус|рама} {бьётся током|бьёт током|бьёт статикой|щёлкает током}', '{статика|статическое электричество|статическое напряжение} {на роботе|от робота|}'],
    kk: ['{робот|ол} {қатып қалады|тоқтап қалады|глючит|дұрыс істемейді} {қабырғаға тигенде|басқа роботқа тигенде|бортқа соғылғанда|қабырғаға тиіп кеткенде}', 'робот {ток соғады|токпен ұрады|тоқ ұрады}', '{статика|статикалық ток|статикалық электр} {роботта|бар|}'],
  },
  late: {
    en: ['{robot|it|controls|joystick} {reacts|responds|moves|stops} {late|slowly|with a delay|too late}', '{lag|laggy|delay|big delay} {in controls|when driving|on the joystick|}', '{robot|it} {keeps moving|does not stop|still drives} {after I release it|when I release the stick|after releasing the joystick}'],
    ru: ['{робот|он|управление} {тормозит|лагает|запаздывает|отвечает с задержкой|реагирует медленно|опаздывает}', '{задержка|лаг|лаги|большая задержка} {в управлении|джойстика|при езде|}', '{отпускаю|отпустил|убрал палец со} {стик|джойстик|стика}, {а он едет|а робот ещё едет|он не останавливается}'],
    kk: ['{робот|ол|басқару} {кешігеді|кешігіп қозғалады|баяу жауап береді|лагтайды|кідіреді}', '{кідіріс|лаг|кешігу} {бар|үлкен|басқаруда}', '{стикті|джойстикті} {жіберсем де|босатсам да|жібердім}, {робот жүріп барады|тоқтамайды|әлі жүреді}'],
  },
  gamepad: {
    en: ['{gamepad|controller|joystick|xbox controller|ps4 controller|logitech} {not working|does nothing|not detected|not recognized|dead|wont connect|is ignored}', '{buttons|sticks} {do nothing|dont work|not working}', '{robot|it} {ignores|does not react to|doesnt listen to} the {controller|gamepad|joystick}'],
    ru: ['{геймпад|джойстик|контроллер|пад|джой} {не работает|не видно|не определяется|не подключается|не реагирует|мёртвый|не распознаётся}', '{кнопки|стики|кнопка} {не работают|не нажимаются|не реагируют|молчат}', 'робот {не реагирует|не отвечает|не слушается} {на джойстик|на геймпад|джойстика|кнопок}'],
    kk: ['{геймпад|джойстик|контроллер} {істемейді|жұмыс істемейді|көрінбейді|танылмайды|қосылмайды|жауап бермейді}', '{батырмалар|стиктер|батырма} {істемейді|басылмайды|жауап бермейді}', 'робот {джойстикке|геймпадқа|батырмаларға} {жауап бермейді|бағынбайды|әсер етпейді}'],
  },
  'left-stick': {
    en: ['left {stick|joystick|analog|thumbstick} {does not work|not working|is dead|does nothing|broken}', '{only|just} the right {stick|joystick} works', '{arrows|dpad|d-pad} {moves|drives|works} instead of {the |}left stick'],
    ru: ['левый {стик|джойстик|аналог|стик геймпада} {не работает|не реагирует|сломан|ничего не делает|мёртвый}', '{работает|реагирует} только правый {стик|джойстик}', '{стрелки|крестовина} {работают|едут} вместо {стика|левого стика}'],
    kk: ['сол {жақ |}{стик|джойстик} {істемейді|жауап бермейді|сынған|жұмыс істемейді}', 'тек оң {жақ |}{стик|джойстик} {істейді|жұмыс істейді}', '{көрсеткілер|крестовина} стиктің орнына {істейді|жұмыс істейді}'],
  },
  'drives-alone': {
    en: ['{robot|it|bot} {drives|moves|goes|turns|spins|rolls|creeps} {by itself|on its own|alone|without me|with no input}', '{nobody|no one} {is touching|presses} {it|the controller|anything} {but|and} {it moves|robot drives|wheels spin}', '{joystick|stick} drift', 'ghost {driving|movement}'],
    ru: ['{робот|он|бот} {едет|двигается|крутится|поворачивает|катится|ползёт} {сам|сам по себе|без команды|без джойстика|самостоятельно}', 'никто {не трогает|не нажимает|не касается} {джойстик|пульт|}, {а он едет|а робот едет|колёса крутятся}', '{дрифт|дрейф} {стика|джойстика}', 'робот {живёт своей жизнью|сошёл с ума и едет}'],
    kk: ['{робот|ол} {өзі|өздігінен|өзінен-өзі|бұйрықсыз} {жүреді|қозғалады|айналады|бұрылады|жылжиды}', 'ешкім {тимейді|баспайды}, {робот жүреді|ол қозғалады|дөңгелектер айналады}', '{стик|джойстик} дрифті'],
  },
  'driver-hub': {
    en: ['driver hub {turns off|shuts down|dies|wont charge|not charging|battery is empty|restarts|switches off}', '{tablet|ds} {turns off|dies|wont charge|has no battery} {by itself|in the match|}'],
    ru: ['{драйвер хаб|планшет|пульт|экран пульта} {выключается|гаснет|не заряжается|разряжается|вырубается|сел|быстро садится} {сам|во время матча|}', '{зарядка|зарядник} {драйвер хаба|планшета} не {работает|идёт}'],
    kk: ['{драйвер хаб|планшет|пульт} {өшіп қалады|сөнеді|зарядталмайды|заряды бітті|тез отырады|өздігінен өшеді}', '{драйвер хабтың|планшеттің} {заряды|зарядтағышы} {істемейді|жетпейді}'],
  },
  'one-motor': {
    en: ['{one|left|right|front|back|front left|a} {wheel|motor|drive motor} {does not spin|wont turn|is dead|stopped|is not moving|not working|stuck|quit|died}', 'motor {hums|buzzes|clicks|makes noise} but {does not turn|no movement|doesnt move}', '{robot|it} {pulls|curves} to {the left|the right|one side} {when driving straight|}'],
    ru: ['{одно|левое|правое|переднее|заднее|переднее левое|заднее правое} колесо {не крутится|стоит|не едет|не вращается|не работает|сдохло|заклинило}', '{один|левый|правый|передний|задний} {мотор|моторчик|двигатель} {не крутится|стоит|не работает|сдох|умер|не вращается|не тянет}', 'мотор {гудит|жужжит|щёлкает|пищит}, {но|а} не {крутится|вращается|едет}', 'робота {тянет|уводит|заносит} {влево|вправо|в сторону}'],
    kk: ['{бір|сол жақ|оң жақ|алдыңғы|артқы} {дөңгелек|мотор|қозғалтқыш} {айналмайды|істемейді|тұрып қалды|қозғалмайды|жүрмейді|өлі}', 'мотор {гүілдейді|ызыңдайды|дыбыс шығарады}, бірақ {айналмайды|қозғалмайды}', 'робот {солға|оңға|бір жаққа} {тартады|бұрыла береді|қисаяды}'],
  },
  'no-motors': {
    en: ['{all|none of the} {motors|wheels} {work|move|spin|turn|are dead|stopped}', '{robot|it} {does not move|wont drive|wont move|is not driving|just stands there} {at all|even though it is connected|when we press play|}', '{program|teleop|code} {runs|is running|started} but {nothing moves|robot stands still|no movement}', 'light is green but {nothing moves|robot does not drive}'],
    ru: ['{все|ни один|никакие} {моторы|мотор|колёса} {не крутятся|не крутится|не работают|стоят|не работает}', 'робот {не едет|не двигается|стоит|стоит на месте|не шевелится} {вообще|хотя подключён|когда жмём старт|}', '{программа|телеоп|код} {запущена|работает|идёт}, {а|но} {робот стоит|ничего не двигается|моторы молчат}', '{зелёный горит|связь есть}, {а|но} {не едет|робот не двигается}'],
    kk: ['{барлық|ешқандай|бірде-бір} {мотор|моторлар|дөңгелек|дөңгелектер} {айналмайды|істемейді|қозғалмайды}', 'робот {жүрмейді|қозғалмайды|орнында тұр|тұр} {мүлдем|қосулы болса да|старт басқанда|}', '{бағдарлама|телеоп|код} {қосулы|істеп тұр|іске қосылды}, бірақ {робот тұр|ештеңе қозғалмайды}', '{жасыл жанып тұр|байланыс бар}, бірақ {жүрмейді|робот қозғалмайды}'],
  },
  'wrong-way': {
    en: ['{wheel|one wheel|motor|left motor|right motor|front wheel|back wheel} {turns|spins|goes|runs} {backwards|the wrong way|in the opposite direction|in reverse}', '{robot|bot|it} {drives crooked|pulls to one side|does not drive straight|drifts to the side|goes sideways instead of forward|spins instead of driving forward|turns when we push forward}', '{strafing|strafe|mecanum|mecanum wheels} {does not work|is wrong|goes the wrong way|drives in circles}', '{forward|left and right|directions} {is backward|are swapped|are reversed|are mixed up}'],
    ru: ['{колесо|одно колесо|мотор|левый мотор|правый мотор|переднее колесо} {крутится|вращается|едет} {назад|не в ту сторону|в обратную сторону|наоборот}', '{робот|он} {едет криво|уводит в сторону|тянет вбок|не едет прямо|едет вбок вместо вперёд|крутится вместо того чтобы ехать прямо}', '{стрейф|меканум|меканумы|движение вбок} {не работает|работает неправильно|едет не туда|крутит робота}', '{перепутаны|перепутались|поменялись} {моторы|стороны|право и лево|вперёд и назад}'],
    kk: ['{дөңгелек|бір дөңгелек|мотор|сол жақ мотор|оң жақ мотор} {теріс айналады|кері айналады|қарсы жаққа айналады|артқа айналады}', '{робот|ол} {қисық жүреді|бір жаққа тартады|түзу жүрмейді|алға емес, бүйірге жүреді|түзу жүрудің орнына айналады}', '{стрейф|меканум|бүйірге жүру} {істемейді|дұрыс істемейді|басқа жаққа жүреді}', '{моторлар|оң мен сол|алға мен артқа} {ауысып кеткен|шатасып кеткен}'],
  },
  position: {
    en: ['{encoder|encoders|encoder value|ticks} {is zero|stays 0|does not change|counts backwards|is wrong|jumps}', '{motor|lift|arm|slide} {goes too far|overshoots|does not stop at the right place|misses the target|stops too early|does not reach the height}', '{motor|wheel} {speed|velocity} is {wrong|too fast|too slow|not what we set}', 'run to position {does not work|is not working|goes crazy}'],
    ru: ['{энкодер|энкодеры|значение энкодера} {показывает ноль|не считает|не меняется|врёт|считает наоборот|скачет|сбивается}', '{лифт|рука|мотор|подъёмник|слайдер} {проезжает дальше|не доезжает|не останавливается где надо|останавливается не там|проскакивает}', 'скорость {мотора|колеса} {не та|неправильная|слишком большая|слишком маленькая}', '{ран ту позишн|run to position} {не работает|глючит}'],
    kk: ['{энкодер|энкодер мәні} {нөл көрсетеді|санамайды|өзгермейді|кері санайды|қате|секіреді}', '{лифт|қол|мотор|көтергіш|слайдер} {әрі кетіп қалады|жетпейді|керек жерде тоқтамайды|басқа жерде тоқтайды}', '{мотор|дөңгелек} жылдамдығы {қате|тым жоғары|тым төмен|дұрыс емес}'],
  },
  servo: {
    en: ['{servo|claw|gripper|grabber|clamp} {does not move|wont open|wont close|is shaking|jitters|twitches|is hot|is buzzing|vibrates|not working|broke|stopped}', '{claw|gripper} {does not hold|drops everything|is weak}'],
    ru: ['{серва|серво|сервопривод|клешня|захват|сервомотор|хваталка} {не двигается|не открывается|не закрывается|дрожит|дёргается|греется|горячая|жужжит|трясётся|не работает|сломалась|не сжимает}', '{клешня|захват} {не держит|роняет всё|слабая|слабый}'],
    kk: ['{серво|сервожетек|қысқыш|қармауыш|сервомотор|клешня} {қозғалмайды|ашылмайды|жабылмайды|дірілдейді|қызып кетті|ызыңдайды|істемейді|селкілдейді|сынды}', '{қысқыш|қармауыш} {ұстамайды|түсіріп алады|әлсіз}'],
  },
  stuck: {
    en: ['{arm|lift|slide|elevator|intake|mechanism|slides} {stuck|jammed|blocked|wont move|does not go up|does not go down|binds|is bent}', 'something is {stuck|caught|jammed} in the {intake|lift|gears|mechanism|wheel}'],
    ru: ['{рука|лифт|подъёмник|механизм|интейк|сборщик|рейка|слайдер|захват} {застрял|застряла|заклинило|заело|не двигается|не поднимается|не опускается|туго идёт|клинит}', 'что-то {застряло|попало|зажало} в {механизме|лифте|интейке|шестернях|сборщике}'],
    kk: ['{робот қолы|лифт|көтергіш|механизм|интейк|рельс|слайдер} {тұрып қалды|кептеліп қалды|қозғалмайды|көтерілмейді|түспейді|қысылып қалды}', '{механизмге|лифтке|интейкке} бірдеңе {кептеліп қалды|түсіп кетті|қысылып қалды}'],
  },
  'expansion-hub': {
    en: ['{expansion hub|second hub|other hub|extra hub|exp hub} {is not found|missing|not detected|stops responding|disconnects|does not work|is offline|not working}', '{nothing|motors|servos} on the {expansion hub|second hub} {works|work|respond|dont work}'],
    ru: ['{экспеншн хаб|второй хаб|расширение|дополнительный хаб|expansion hub|экспансион хаб} {не виден|не найден|не работает|пропал|отключается|не отвечает|не определяется|отваливается}', '{моторы|серво|всё} на {втором хабе|экспеншн хабе|расширении} не {работает|работают|отвечает}'],
    kk: ['{экспеншн хаб|екінші хаб|қосымша хаб|expansion hub} {көрінбейді|табылмайды|істемейді|жоғалып кетті|ажырап қалады|жауап бермейді}', '{екінші|қосымша} хабтағы {моторлар|серво|бәрі} {істемейді|жауап бермейді}'],
  },
  camera: {
    en: ['{camera|webcam|cam|logitech camera} {is not found|not detected|does not work|is black|disconnected|shows nothing|not working|wont open|has no picture}', '{apriltags|april tags|tags} {are not detected|not found|not seen}', 'no {video|image|stream} from {the |}camera'],
    ru: ['{камера|вебка|веб-камера|камера логитек} {не работает|не видна|не найдена|не определяется|чёрная|не показывает|не подключается|отвалилась}', 'нет {картинки|изображения|видео} {с камеры|на камере|}', '{апрельтеги|эйприлтеги|метки|теги} не {видит|распознаёт|находит|определяются}'],
    kk: ['{камера|вебка|веб-камера} {істемейді|көрінбейді|табылмайды|қара экран|көрсетпейді|қосылмайды|танылмайды}', '{камерадан|камерада} {сурет|бейне|видео} жоқ', '{апрельтегтерді|белгілерді|тегтерді} {көрмейді|танымайды|таппайды}'],
  },
  imu: {
    en: ['{imu|gyro|heading|gyroscope|robot heading} {is wrong|is zero|does not work|drifts|resets|stopped working|gives wrong angle|is lost}', '{robot|it} {turns wrong|turns the wrong way|does not drive straight|turns too far} in {auto|autonomous}', '{robot|it} {loses its direction|does not know where it is facing}', 'field centric {is broken|does not work|goes the wrong way}'],
    ru: ['{гироскоп|иму|гиро|imu|угол|направление} {не работает|показывает ноль|врёт|сбивается|сбилось|плывёт|пропал|обнуляется}', 'робот {поворачивает не туда|едет криво|не едет прямо|поворачивает неправильно} в {автономе|автономке|автономном режиме}', 'робот {теряет направление|не понимает где перед}', '{филд центрик|field centric} {сломался|не работает|едет не туда}'],
    kk: ['{гироскоп|иму|imu|бұрыш|бағыт} {істемейді|нөл көрсетеді|қате|жаңылады|ауытқиды|жоғалып кетеді}', '{автономда|автоном режимде} робот {басқа жаққа бұрылады|қисық жүреді|түзу жүрмейді|дұрыс бұрылмайды}', 'робот бағытын {жоғалтады|жоғалтты|білмейді}'],
  },
  sensor: {
    en: ['{sensor|color sensor|distance sensor|touch sensor|limit switch} {is always zero|shows 0|does not work|gives wrong values|is wrong|does not react|reads nothing|not working}', '{sensor|distance} {value|reading} {never changes|is wrong|is stuck}'],
    ru: ['{датчик|датчик цвета|датчик расстояния|датчик касания|сенсор|концевик} {не работает|показывает ноль|врёт|не реагирует|всегда одинаковый|неправильно показывает|глючит}', '{расстояние|цвет|значение датчика} {определяется неправильно|не меняется|неверное}'],
    kk: ['{датчик|түс датчигі|қашықтық датчигі|жанасу датчигі|сенсор} {істемейді|нөл көрсетеді|қате көрсетеді|жауап бермейді|өзгермейді|дұрыс көрсетпейді}', '{түсті|қашықтықты} {қате анықтайды|көрмейді|танымайды}'],
  },
  'device-name': {
    en: ['{cannot|cant|unable to|could not} find {hardware device|device|motor|servo} {with the name|named|called} {motor|servo|claw|leftFront|imu|}', '{name|device name|motor name} {is wrong|does not match|is different} {in the config|in the code|}', 'hardware map {error|cannot find|returns null}'],
    ru: ['{не может найти|не найдено|не находит|не найден} {устройство|мотор|серво|девайс} {с таким именем|по имени|в конфигурации|в хардвер мап}', '{имя|название} {мотора|серво|устройства|датчика} {не совпадает|неправильное|другое|не то} {в коде|в конфиге|}', '{ошибка|error} {hardware device|хардвер мап|hardwaremap}'],
    kk: ['{құрылғы|мотор|серво} {табылмады|табылмайды} {конфигурациядан|атауы бойынша|деген қате|}', '{мотордың|сервоның|құрылғының|датчиктің} аты {сәйкес емес|қате|басқа} {кодта|конфигурацияда|}', '{hardwaremap|hardware device} {қатесі|қате береді}'],
  },
  'not-in-list': {
    en: ['{opmode|op mode|program|teleop|auto|autonomous|code|our program} {is not in the list|does not show up|is missing|is not showing|disappeared|not listed|not on the driver station}', '{cant|cannot} {find|see|select} {our|my|the} {opmode|program|teleop|auto|code}', '{uploaded|downloaded|installed} {the code|new code} but {it is not there|nothing new shows|old program is there}'],
    ru: ['{программа|опмод|телеоп|автоном|код|оп мод|наша программа} {не появляется|не видна|пропала|не отображается|не показывается|исчезла|нет в списке}', '{не вижу|не могу найти|нет} {программу|опмод|телеоп|автоном|нашей программы|кода} {в списке|на пульте|в меню|на драйвер стейшн}', '{загрузили|залили|установили} {код|программу}, {а её нет|а в списке старое|ничего не появилось}'],
    kk: ['{бағдарлама|опмод|телеоп|автоном|код} {тізімде жоқ|шықпайды|көрінбейді|жоғалып кетті|пайда болмады}', '{бағдарламаны|опмодты|телеопты|кодты} {таба алмаймын|көрмей тұрмын|таппаймыз} {тізімнен|мәзірден|пульттен|}', '{кодты|бағдарламаны} {жүктедік|салдық}, бірақ {ол жоқ|шықпады|ескісі тұр}'],
  },
  'red-error': {
    en: ['{app|program|code|opmode|robot controller} {crashes|crashed|shows an error|stops with an error|gives a red error|throws an exception}', '{red|error} {text|message|screen} {on the driver station|on the phone|appears|}', '{null pointer|nullpointerexception|uncaught exception|exception} {error|in the code|}'],
    ru: ['{программа|код|приложение|опмод} {вылетает|крашится|падает|выдаёт ошибку|останавливается с ошибкой|показывает ошибку}', '{красная|красный|красное} {ошибка|текст|надпись|сообщение} {на экране|на пульте|на телефоне|}', '{null pointer|нулл поинтер|исключение|exception} {в коде|ошибка|}'],
    kk: ['{бағдарлама|код|қолданба|опмод} {құлайды|жабылып қалады|қате береді|қатемен тоқтайды|қате көрсетеді}', 'қызыл {қате|жазу|мәтін|хабар} {экранда|пультте|шықты|шығады}', '{null pointer|exception} {қатесі|кодта|}'],
  },
  'moves-on-init': {
    en: ['{robot|motors|servo|it} {moves|starts|twitches|runs|drives} {on init|when I press init|before start|as soon as we init|right after init}', '{wait for start|waitforstart} {missing|does not work|ignored}'],
    ru: ['{робот|моторы|рука|серва|он} {едет|дёргается|двигается|запускаются|начинает двигаться} {на ините|при инициализации|после инит|до старта|как только нажали init|сразу после init}', '{начинает|едет} раньше старта'],
    kk: ['{робот|моторлар|қол|серво|ол} {қозғалады|жүріп кетеді|жұлқынады|іске қосылады} {инитте|инит басқанда|старттан бұрын|init басқан бойда|инициализацияда}', 'старттан ерте {жүреді|қозғалады}'],
  },
  'wont-stop': {
    en: ['{robot|it|program|opmode} {does not stop|wont stop|keeps running|never stops} {after stop|when I press stop|after pressing stop|at the end of the match|}', '{app|robot controller|program} {hangs|freezes|is stuck|restarts} {after stop|when stopping|on stop}', '{infinite|endless} loop', '{stuck in|stuck on} {stop|loop}'],
    ru: ['{робот|программа|он|опмод} {не останавливается|не выключается|продолжает работать|едет дальше|не тормозит} {после стоп|когда нажимаю стоп|после нажатия стоп|в конце матча|}', '{приложение|программа|робот контроллер} {зависает|виснет|перезапускается} {после стоп|при остановке|}', '{бесконечный|вечный} цикл', '{застрял|застряла} в {цикле|стопе}'],
    kk: ['{робот|бағдарлама|ол|опмод} {тоқтамайды|өшпейді|жүре береді|істей береді} {стоп басқанда|стоптан кейін|матч соңында|}', '{қолданба|бағдарлама|робот контроллер} {қатып қалады|қайта қосылады} {стоптан кейін|тоқтатқанда|}', '{шексіз|бітпейтін} цикл'],
  },
  '': {
    en: ['{which|what} {motor|wheels|battery|kit|sensor|robot} should {we|I} {buy|use|choose}', 'how much does {a robot|the kit|a motor} cost', 'when is the {next match|competition|championship}', 'how to {win|score points|join a team|build a robot|write code}', '{who|what} is {the best team|ftc|first}', '{hi|hello|hey|thanks|thank you|good morning|bye}', '{recipe|homework|song|movie|weather|football|music|money|school} {today|tomorrow|please|}', 'how {do I|to} {cook|sleep|draw|sing|swim|study} {better|well|}'],
    ru: ['{какой|какие} {мотор|колёса|аккумулятор|набор|датчик|робот} {купить|выбрать|лучше}', 'сколько стоит {робот|набор|мотор}', 'когда {следующий матч|соревнования|чемпионат}', 'как {победить|набрать очки|вступить в команду|собрать робота|писать код}', '{кто|что} такое {фтс|ftc|first|лучшая команда}', '{привет|здравствуйте|спасибо|доброе утро|пока|ку}', '{рецепт|домашка|песня|фильм|погода|футбол|музыка|деньги|школа} {сегодня|завтра|пожалуйста|}', 'как {готовить|спать|рисовать|петь|плавать|учиться} {лучше|хорошо|}'],
    kk: ['қандай {мотор|дөңгелек|батарея|жинақ|датчик|робот} {сатып алу керек|таңдау керек|жақсы}', '{робот|жинақ|мотор} қанша тұрады', '{келесі матч|жарыс|чемпионат} қашан', '{қалай жеңуге|қалай ұпай жинауға|командаға қалай кіруге|роботты қалай құрастыруға} болады', '{фтс|ftc|first} деген не', '{сәлем|рахмет|қайырлы таң|сау бол}', '{рецепт|үй жұмысы|ән|кино|ауа райы|футбол|музыка|ақша|мектеп} {бүгін|ертең|}', 'қалай {тамақ пісіруге|ұйықтауға|сурет салуға|жүзуге|оқуға} болады'],
  },
}

/** All sentences of a pattern, or an even selection of them when there are too many. */
export function sentences(frame: string, most = 48): string[] {
  const pieces = frame.split(/\{([^}]*)\}/).map((piece, i) => (i % 2 ? piece.split('|') : [piece]))
  const all = pieces.reduce((n, p) => n * p.length, 1)
  // A step that shares no factor with the number of sentences walks through all of them in a mixed order.
  const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a)
  let step = Math.max(1, Math.round(all * 0.381966))
  while (gcd(step, all) > 1) step++
  return Array.from({ length: Math.min(most, all) }, (_, i) => {
    let n = (i * step) % all
    return pieces.map((p) => { const word = p[n % p.length]; n = Math.floor(n / p.length); return word }).join('').replace(/\s+/g, ' ').trim()
  })
}
