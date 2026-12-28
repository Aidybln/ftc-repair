import type { Lang } from '../src/t.ts'

/** How teams say each problem, in their own words. The search compares a question with all of them. Run `npm run ai` after a change. */
export const PHRASES: Record<string, Record<Lang, string[]>> = {
  'no-power': {
    en: ['Hub has no power, status light is off', 'Robot does not turn on when we flip the main switch', 'Control Hub is completely dead', "robot won't turn on", 'no lights at all on the hub', 'nothing happens when I press the switch', 'battery is plugged in but the robot is dead'],
    ru: ['робот вообще не включается', 'нажали выключатель, ничего не происходит', 'хаб мёртвый, лампочка не горит', 'нет питания', 'включили, а он не запускается', 'батарея подключена, а робот мёртвый', 'на роботе ничего не горит', 'кнопка питания не работает'],
    kk: ['робот мүлдем қосылмай тұр', 'қосқышты бастық, ештеңе болмады', 'хаб өлі, шамы жанбайды', 'қуат жоқ', 'роботты қостық, бірақ ол іске қосылмайды', 'батарея қосулы, робот өлі', 'роботта ештеңе жанбайды', 'қуат батырмасы істемейді'],
  },
  'brown-out': {
    en: ['Robot loses power or disconnects when a mechanism runs', 'Battery voltage drops while driving, motors run slower than set', 'Driver Station shows 9 volts or lower when running code', 'robot gets weak after a few minutes', 'robot restarts when two motors run together', 'motors are slow and weak', 'low battery warning during the match', 'loses connection when the lift goes up'],
    ru: ['садится батарея, когда робот едет', 'напряжение падает во время движения', 'робот вырубается, когда поднимает лифт', 'моторы стали медленнее, чем обычно', 'батарейка быстро садится под нагрузкой', 'робот еле едет', 'слабый заряд, робот отключается', 'робот перезагружается, когда работают сразу два мотора', 'просадка напряжения'],
    kk: ['робот жүргенде батарея отырып қалады', 'қозғалыс кезінде кернеу түседі', 'лифт көтергенде робот өшіп қалады', 'моторлар бұрынғыдан баяу айналады', 'батарея тез отырады', 'робот әрең жүреді', 'заряд аз, робот өшіп қалады', 'екі мотор қатар істегенде робот қайта қосылады', 'кернеу төмендейді'],
  },
  'blinking-orange': {
    en: ['Hub status light is blinking orange', 'Hub battery voltage is lower than 7 volts', 'Orange light is flashing on the hub', 'hub keeps flashing amber', 'less than 7 volts on the hub'],
    ru: ['лампочка мигает оранжевым', 'оранжевый огонёк мигает на контрол хабе', 'низкое напряжение батареи на хабе', 'оранжевый индикатор мигает', 'хаб моргает рыжим', 'на хабе меньше 7 вольт'],
    kk: ['шам сарғыш түспен жыпылықтайды', 'контрол хабта қызғылт сары шам жыпылықтап тұр', 'хабтағы батарея кернеуі төмен', 'қызғылт сары индикатор жыпылықтап тұр', 'хаб қызғылт сары болып жыпылықтайды', 'хабта 7 вольттан аз'],
  },
  'power-cut': {
    en: ['Hub turns off or restarts when the robot is bumped', 'Power connector is loose or wiggly', 'Power cuts out after a collision', 'robot switches off after a crash', 'battery cable is loose', 'the robot turns off when I wiggle the wire', 'robot loses power when pushed'],
    ru: ['робот отключается при столкновении', 'от толчка пропадает питание', 'разъём питания шатается', 'врезались, и робот вырубился', 'питание пропадает, если пошевелить провод', 'провод батареи болтается', 'робот гаснет от толчка'],
    kk: ['соқтығысқанда робот өшеді', 'соққыдан қуат жоғалады', 'қуат ажыратқышы босап қалған', 'соғылдық та, робот өшіп қалды', 'сымды қозғаса қуат жоғалады', 'батарея сымы бос тұр', 'робот итергенде сөнеді'],
  },
  'solid-blue': {
    en: ['Control Hub status light stays solid blue', 'Control Hub light is blue and never turns green after start up', 'hub is stuck on blue', 'light stays blue forever after power on'],
    ru: ['лампочка просто горит синим и не становится зелёной', 'контрол хаб завис на синем', 'синий свет не гаснет после включения', 'горит синий, зелёный не появляется', 'лампа синяя и не меняется'],
    kk: ['шам көк болып тұр, жасылға ауыспайды', 'контрол хаб көк түсте қатып қалды', 'қосқаннан кейін көк шам өшпейді', 'көк жанып тұр, жасыл шықпайды', 'шам көк, өзгермейді'],
  },
  'blinking-blue': {
    en: ['Hub status light is blinking blue', 'Hub lost communication with the Robot Controller, keep alive timed out', 'blue light flashes all the time', 'hub blinks blue and nothing works'],
    ru: ['лампочка мигает синим', 'хаб мигает синим и не подключается к программе', 'синий огонёк моргает без остановки', 'хаб моргает синим и ничего не работает'],
    kk: ['көк шам жыпылықтап тұр', 'хаб көк болып жыпылықтайды, бағдарламаға қосылмайды', 'көк шам тоқтамай жыпылықтайды', 'хаб көкпен жыпылықтайды, ештеңе істемейді'],
  },
  'cannot-connect': {
    en: ['Driver Station cannot connect to the Control Hub Wi-Fi', 'Control Hub network does not appear in the list of Wi-Fi networks', 'Paired but there is no ping', 'Driver Hub shows no Wi-Fi networks after sleep', "phone can't connect to the robot", 'driver station says disconnected', "can't find the robot wifi", 'wrong wifi password', 'pairing does not work'],
    ru: ['планшет не подключается к роботу', 'не видно вай-фай робота', 'драйвер хаб не находит контрол хаб', 'нет пинга', 'не могу подключиться к роботу', 'пульт пишет, что нет связи', 'неправильный пароль от вайфая робота', 'не находит сеть контрол хаба', 'драйвер стейшн не видит робота'],
    kk: ['планшет роботқа қосылмайды', 'роботтың вай-файы көрінбейді', 'драйвер хаб контрол хабты таппай жатыр', 'пинг жоқ', 'роботқа қосыла алмаймын', 'пульт байланыс жоқ деп жазады', 'робот вай-файының паролі қате', 'контрол хаб желісін таппайды', 'драйвер стейшн роботты көрмейді'],
  },
  'drops-out': {
    en: ['Driver Station loses the robot during a match', 'Connection is slow or drops at events with many robots', 'High ping and laggy control because of Wi-Fi interference', 'connection is lost during the game', 'driver station disconnects and reconnects', 'wifi is bad at the competition', 'ping is over 100'],
    ru: ['связь пропадает во время матча', 'робот отключается от пульта на соревнованиях', 'большой пинг, всё тормозит из-за вай-фай', 'вайфай отваливается', 'робот отвалился во время игры', 'связь то есть, то нет', 'посреди матча всё отключилось', 'соединение прерывается'],
    kk: ['матч кезінде байланыс жоғалады', 'жарыста робот пульттен ажырап қалады', 'пинг жоғары, вай-фай нашар', 'вай-фай үзіле береді', 'ойын кезінде робот ажырап қалды', 'байланыс бірде бар, бірде жоқ', 'матчтың ортасында бәрі өшіп қалды', 'қосылым үзіледі'],
  },
  static: {
    en: ['Robot disconnects after touching the field wall, another robot or a game element', 'Static shock when touching the robot, control system resets while driving on foam tiles', 'robot freezes when it touches the wall', 'I get a shock when I touch the robot'],
    ru: ['робот глючит после удара о бортик', 'робот бьёт током, статическое электричество', 'робот перестаёт работать, когда касается стены', 'после столкновения с другим роботом всё заглючило', 'робот зависает у стены'],
    kk: ['қабырғаға соғылғаннан кейін робот дұрыс жұмыс істемейді', 'роботта статикалық электр бар, ток соғады', 'қабырғаға тигенде робот тоқтап қалады', 'басқа роботпен соқтығысқаннан кейін бәрі бұзылды', 'робот қабырға жанында қатып қалады'],
  },
  late: {
    en: ['Controls feel laggy or sticky', 'Robot keeps driving for a second after the joystick is released', 'there is a delay between the joystick and the robot', 'robot does not stop right away', 'the robot lags'],
    ru: ['робот реагирует с опозданием', 'отпустил джойстик, а робот ещё едет', 'управление тормозит, лагает', 'большая задержка управления', 'робот не сразу останавливается'],
    kk: ['робот кешігіп қозғалады', 'джойстикті жібердім, робот әлі жүріп барады', 'басқару баяу, лагтайды', 'басқаруда үлкен кідіріс бар', 'робот бірден тоқтамайды'],
  },
  gamepad: {
    en: ['Gamepad is not recognized', 'Controller is plugged in but the icon is not green and nothing happens', 'Gamepad stopped working in the middle of a match', 'controller does not work', 'xbox controller is not detected', 'buttons do nothing', 'pressing start and A does nothing'],
    ru: ['джойстик не работает', 'геймпад не определяется', 'контроллер подключён, но робот не слушается', 'кнопки на геймпаде не реагируют', 'пульт не управляет роботом', 'джойстик не подключается', 'нажимаю кнопки, ничего не происходит', 'робот не реагирует на джойстик'],
    kk: ['джойстик жұмыс істемейді', 'геймпад танылмайды', 'контроллер қосулы, бірақ робот тыңдамайды', 'геймпад батырмалары әсер етпейді', 'пульт роботты басқармайды', 'джойстик қосылмайды', 'батырмаларды басамын, ештеңе болмайды', 'робот джойстикке жауап бермейді'],
  },
  'left-stick': {
    en: ['Left joystick does not work but the right one does', 'D-pad and left stick are swapped', 'robot does not drive with the left stick', 'arrows work instead of the stick'],
    ru: ['левый джойстик не двигает робота', 'крестовина и левый стик поменялись местами', 'левый стик не реагирует', 'левая ручка джойстика не работает'],
    kk: ['сол джойстик роботты қозғамайды', 'крестовина мен сол стик орын ауыстырған', 'сол стик жауап бермейді', 'джойстиктің сол жақ тұтқасы істемейді'],
  },
  'drives-alone': {
    en: ['Robot drives by itself without touching the joysticks', 'Joystick was moved while the gamepad was being plugged in', 'Robot slowly turns although nobody touches the gamepad', 'robot moves on its own', 'robot creeps forward slowly', 'stick drift'],
    ru: ['робот поехал сам, никто не трогал джойстик', 'робот медленно крутится сам по себе', 'робот сам двигается', 'робот двигается без команды', 'колёса крутятся, хотя никто не нажимает', 'дрифт стика'],
    kk: ['робот өзі жүріп кетті, джойстикке ешкім тиген жоқ', 'робот өздігінен баяу айналады', 'робот өзі қозғалады', 'робот бұйрықсыз қозғалады', 'ешкім баспаса да дөңгелектер айналады', 'стик дрифті'],
  },
  'driver-hub': {
    en: ['Driver Hub shuts down unexpectedly', 'Driver Hub battery drains fast or does not charge', 'driver hub battery is dead', 'tablet turns off in the match'],
    ru: ['драйвер хаб быстро разряжается', 'планшет водителя сам выключается', 'драйвер хаб не заряжается', 'драйвер хаб вырубается', 'экран пульта погас', 'планшет не держит заряд'],
    kk: ['драйвер хаб тез отырып қалады', 'жүргізуші планшеті өздігінен өшеді', 'драйвер хаб зарядталмай жатыр', 'драйвер хаб сөніп қалады', 'пульт экраны сөніп қалды', 'планшет зарядты ұстамайды'],
  },
  'one-motor': {
    en: ['One motor does not spin', 'Motor does not respond to commands', 'One wheel does not move', 'front left motor is dead', 'motor makes noise but does not spin', 'robot pulls to one side because a wheel is off'],
    ru: ['одно колесо не крутится', 'мотор не реагирует', 'одно колесо не едет', 'мотор сломался', 'не работает один мотор', 'переднее колесо не крутится', 'мотор гудит, но не вращается', 'робота тянет в сторону, одно колесо стоит'],
    kk: ['бір дөңгелек айналмайды', 'мотор жауап бермейді', 'бір дөңгелек жүрмейді', 'мотор бұзылды', 'бір мотор істемейді', 'алдыңғы дөңгелек айналмайды', 'мотор гүілдейді, бірақ айналмайды', 'робот бір жаққа тартады, бір дөңгелек тұр'],
  },
  'no-motors': {
    en: ['Hub gives no power to any motor', 'Nothing moves although the light is green and the program runs', 'robot does not move at all', 'we press play but it does not drive', 'all motors stopped'],
    ru: ['ни одно колесо не крутится, хотя огонёк зелёный', 'робот подключён, но не двигается', 'программа запущена, а моторы стоят', 'робот не едет', 'робот включён, но стоит на месте', 'жмём старт, а он не двигается', 'моторы не работают'],
    kk: ['шам жасыл, бірақ ешқандай дөңгелек айналмайды', 'робот қосылған, бірақ қозғалмайды', 'бағдарлама қосулы, моторлар тұр', 'робот жүрмейді', 'робот қосулы, бірақ орнында тұр', 'старт басамыз, ол қозғалмайды', 'моторлар істемейді'],
  },
  'wrong-way': {
    en: ['One wheel spins backward when the robot drives forward', 'robot turns in place when we push the stick forward', 'mecanum robot cannot strafe', 'left and right are swapped', 'robot always pulls to the left', 'motor direction is wrong'],
    ru: ['одно колесо крутится назад', 'робот едет криво', 'робот крутится на месте, когда жмём вперёд', 'меканум не едет вбок', 'робота всё время уводит влево', 'моторы крутятся в разные стороны', 'перепутаны лево и право'],
    kk: ['бір дөңгелек артқа айналады', 'робот қисық жүреді', 'алға бассақ, робот орнында айналады', 'меканум бүйірге жүрмейді', 'робот үнемі солға тартады', 'мотор бағыты теріс', 'оң мен сол ауысып кеткен'],
  },
  position: {
    en: ['Encoder value does not change or counts the wrong way', 'Motor runs at full speed and ignores the target position', 'motor does not stop at the right place', 'encoder stays at zero', 'run to position goes too far', 'lift does not stop at the top'],
    ru: ['энкодер не считает', 'мотор крутится на полной скорости и не останавливается, где надо', 'лифт едет дальше, чем нужно', 'энкодер показывает не те числа', 'мотор не останавливается в нужном месте', 'энкодер всегда ноль', 'рука не доезжает до нужного положения', 'скорость мотора неправильная'],
    kk: ['энкодер санамайды', 'мотор толық жылдамдықпен айналып, керек жерде тоқтамайды', 'лифт керегінен әрі кетіп қалады', 'энкодер қате сан көрсетеді', 'энкодер үнемі нөл', 'қол керек жерге жетпейді', 'мотор жылдамдығы дұрыс емес'],
  },
  servo: {
    en: ['Servo does not move', 'Servo jitters, buzzes or gets hot', 'claw does not open', 'claw keeps twitching', 'servo burned', 'grabber does not close'],
    ru: ['серва не двигается', 'серво дёргается и гудит', 'клешня трясётся', 'сервопривод сильно нагрелся', 'клешня не открывается', 'серва жужжит', 'захват не сжимается', 'сервомотор сгорел'],
    kk: ['серво қозғалмайды', 'серво дірілдеп, ызыңдайды', 'қысқыш дірілдейді', 'сервожетек қатты қызып кетті', 'қысқыш ашылмайды', 'қармауыш қыспайды', 'сервомотор күйіп кетті', 'серво істемейді'],
  },
  stuck: {
    en: ['Mechanism is stuck or jammed', 'Linear slide or arm binds and does not move smoothly', 'arm is stuck', 'lift does not go up', 'intake is jammed', 'elevator does not go down'],
    ru: ['заклинило лифт', 'рука застряла', 'механизм не двигается, что-то мешает', 'рейки туго ходят', 'лифт не поднимается', 'что-то застряло в механизме', 'рука не поднимается', 'захват заклинило'],
    kk: ['лифт тұрып қалды', 'роботтың қолы қысылып қалды', 'механизм қозғалмайды, бірдеңе кедергі', 'рельстер ауыр жүреді', 'лифт көтерілмейді', 'механизмге бірдеңе тұрып қалды', 'қол көтерілмейді', 'қармауыш тұрып қалды'],
  },
  'expansion-hub': {
    en: ['Second hub or Expansion Hub is not detected', 'Everything on the second hub stopped working', 'Two hubs have the same address', 'expansion hub disconnects', 'motors on the expansion hub do not work'],
    ru: ['второй хаб не работает', 'расширительный хаб не определяется', 'всё, что подключено ко второму хабу, перестало работать', 'экспеншн хаб отключается', 'моторы на втором хабе не крутятся'],
    kk: ['екінші хаб жұмыс істемейді', 'қосымша хаб танылмайды', 'екінші хабқа қосылғанның бәрі істемей қалды', 'экспеншн хаб ажырап қалады', 'екінші хабтағы моторлар айналмайды'],
  },
  camera: {
    en: ['Webcam is not found or disconnects', 'Camera stream does not open', 'camera shows a black screen', 'april tags are not detected'],
    ru: ['камера не работает', 'вебка не определяется', 'нет картинки с камеры', 'камера показывает чёрный экран', 'робот не распознаёт апрельтеги'],
    kk: ['камера жұмыс істемейді', 'веб-камера танылмайды', 'камерадан сурет жоқ', 'камера қара экран көрсетеді', 'робот апрельтегтерді танымайды'],
  },
  imu: {
    en: ['IMU stops working during the match', 'Heading from the gyro is wrong or stays at zero', 'Field centric driving suddenly goes the wrong way', 'robot turns the wrong way in auto', 'robot does not drive straight in auto'],
    ru: ['гироскоп показывает ноль', 'робот сбился с направления', 'робот поворачивает не туда в автономе', 'угол поворота неправильный', 'гироскоп не работает', 'робот едет криво в автономе'],
    kk: ['гироскоп нөл көрсетеді', 'робот бағытын жоғалтты', 'автономда робот басқа жаққа бұрылады', 'бұрылу бұрышы дұрыс емес', 'гироскоп істемейді', 'автономда робот қисық жүреді'],
  },
  sensor: {
    en: ['Sensor returns zero or wrong values', 'Color, distance or touch sensor does not react', 'distance sensor always shows the same number', 'touch sensor is always pressed'],
    ru: ['датчик цвета не работает', 'датчик расстояния показывает ноль', 'датчик касания не реагирует', 'датчик всегда показывает одно и то же', 'сенсор цвета не видит цвет'],
    kk: ['түс датчигі істемейді', 'қашықтық датчигі нөл көрсетеді', 'жанасу датчигі жауап бермейді', 'датчик үнемі бірдей сан көрсетеді', 'түс сенсоры түсті көрмейді'],
  },
  'device-name': {
    en: ['Unable to find a hardware device with the name', 'Motor, servo or sensor name in the code does not match the robot configuration', 'the robot says it cannot find my motor', 'wrong name in the configuration', 'error with hardwareMap.get'],
    ru: ['имя мотора в коде не совпадает с конфигурацией', 'ошибка: не найдено устройство с таким именем', 'робот пишет, что не может найти мотор', 'неправильное имя в конфигурации', 'ошибка hardwareMap'],
    kk: ['кодтағы мотор аты конфигурациямен сәйкес емес', 'мұндай атпен құрылғы табылмады деген қате', 'робот моторды таба алмаймын деп жазады', 'конфигурациядағы атау қате', 'hardwareMap қатесі'],
  },
  'not-in-list': {
    en: ['OpMode is missing from the list on the Driver Station', 'My program does not show up on the Driver Hub', 'our code is not on the driver station', 'new program does not appear after upload'],
    ru: ['программа не появляется в списке', 'не вижу свой опмод на пульте', 'нашего кода нет в меню', 'загрузили код, а программы нет', 'не вижу автоном в списке'],
    kk: ['бағдарлама тізімде шықпайды', 'пультте өз опмодымды көрмей тұрмын', 'біздің код мәзірде жоқ', 'кодты жүктедік, бағдарлама жоқ', 'тізімнен автономды көрмеймін'],
  },
  'red-error': {
    en: ['User code threw an uncaught exception: null', 'OpMode crashes with a null pointer error', 'User code threw an uncaught exception: number is invalid', 'red text on the driver station', 'program crashes'],
    ru: ['программа вылетает с ошибкой', 'красный текст на экране и робот остановился', 'ошибка null в коде', 'программа крашится', 'приложение показывает красное сообщение'],
    kk: ['бағдарлама қатемен жабылады', 'экранда қызыл жазу шығып, робот тоқтады', 'кодта null қатесі', 'бағдарлама құлап қалады', 'қолданба қызыл хабар көрсетеді'],
  },
  'moves-on-init': {
    en: ['Robot starts moving as soon as INIT is pressed, before START', 'waitForStart is missing', 'robot moves before start', 'motors start during init'],
    ru: ['робот едет ещё до старта', 'нажали инит, и робот сразу дёрнулся', 'забыли waitForStart', 'моторы включаются до старта'],
    kk: ['робот старттан бұрын жүріп кетеді', 'инит бастық, робот бірден қозғалды', 'waitForStart ұмытылған', 'моторлар старттан бұрын қосылады'],
  },
  'wont-stop': {
    en: ['Robot does not stop after pressing STOP, app restarts', 'OpMode stuck in stop or took too long to exit', 'Endless loop in the code', 'robot keeps moving after stop', 'app freezes after stop'],
    ru: ['нажали стоп, а робот едет', 'приложение зависло после стоп', 'бесконечный цикл в программе', 'программа не заканчивается', 'не могу остановить робота'],
    kk: ['стоп бастық, робот әлі жүр', 'стоптан кейін қолданба қатып қалды', 'бағдарламада шексіз цикл', 'бағдарлама аяқталмайды', 'роботты тоқтата алмаймын'],
  },
}

/** Words that have nothing to do with robots. From them the AI learns to say that it does not know. */
export const NOT_ROBOTS = [
  'hello', 'how are you', 'what is your name', 'tell me a joke', 'what time is it', 'I am hungry', 'best pizza in town', 'who won the game', 'weather tomorrow', 'help me with my essay', 'play some music', 'how to lose weight', 'history of Kazakhstan', 'buy new shoes', 'translate this text', 'solve this equation', 'I love you', 'test test test', 'what can you do', 'abcdef',
  'привет', 'как дела', 'как тебя зовут', 'расскажи анекдот', 'сколько времени', 'я хочу есть', 'где купить пиццу', 'кто выиграл', 'какая погода завтра', 'помоги с сочинением', 'включи музыку', 'как похудеть', 'история Казахстана', 'купить кроссовки', 'переведи текст', 'реши уравнение', 'я тебя люблю', 'тест тест', 'что ты умеешь', 'ааа',
  'сәлем', 'қалайсың', 'атың кім', 'әзіл айтшы', 'сағат неше', 'қарным ашты', 'пицца қайдан алсам болады', 'кім жеңді', 'ертең ауа райы қандай', 'эссе жазуға көмектес', 'музыка қос', 'қалай арықтауға болады', 'Қазақстан тарихы', 'аяқ киім сатып алу', 'мәтінді аудар', 'теңдеуді шеш', 'мен сені сүйемін', 'не істей аласың', 'ыыы',
]
