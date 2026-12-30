import { plain } from './match.ts'

/**
 * Words that name one fault by themselves. They come before the guess of the AI, which has not learned them:
 * the problems "slips", "falls", "drifts", "short", "jam", "leaks", "cuts-out" and "versions" are younger than it, and people type "ESD" or "loop time" only when they know what they mean.
 * Written in the letters that plain() leaves: small, without ё, й and the letters that only Kazakh has.
 */
const LIFT = 'lift|arm|slides?|elevator|лифт\\p{L}*|рук[аиу]|подъемник\\p{L}*|стрел[аыу]|выдвижн\\p{L}*|кол|колы|кольш\\p{L}*|котерг\\p{L}*'
const DOWN = 'falls?|fell|falling|drops?|dropp\\p{L}*|sinks?|sinking|sags?|sagging|slides? down|goes down|comes? down|пада\\p{L}*|упал\\p{L}*|опуска\\p{L}*|сполза\\p{L}*|съезжа\\p{L}*|просед\\p{L}*|проса\\p{L}*|тусип|туседи|туси\\p{L}*|сыргып'
const HOLD = '(?:not|doesnt|dont|wont|cant) (?:hold|stay)|не держ\\p{L}*|не фиксиру\\p{L}*|тура алма\\p{L}*|турма\\p{L}*|устама\\p{L}*'
const AUTO = 'auto|autonomous|auton|автоном\\p{L}*|авто'
const APART = 'differen\\p{L}*|inconsisten\\p{L}*|inaccura\\p{L}*|not accurate|misses|по[ -]?разному|разн\\p{L}*|неточн\\p{L}*|промахива\\p{L}*|мимо|ар ?турли|дал емес|баска жер\\p{L}*|somewhere else|в разн\\p{L}*|бир жерге туспе\\p{L}*|all over the place'
const DIFFERENT = `${APART}|every (?:time|run)|each (?:time|run)|drifts?|off by|каждыи раз|ар (?:жолы|кезде)`
const BALL = 'balls?|artifacts?|pollen|nectar|game pieces?|shots?|shoots?|shooter|shooting|flywheel|launch\\p{L}*|мяч\\p{L}*|шар(?!нир)\\p{L}*|шутер\\p{L}*|маховик\\p{L}*|стреля\\p{L}*|броса\\p{L}*|доп|допт\\p{L}*|доптар\\p{L}*|атады|лактыр\\p{L}*|nectars?|нектар\\p{L}*|пыльц\\p{L}*|выстрел\\p{L}*|аткан\\p{L}*'
const SHORT = 'short|weak|weakly|far enough|too slow|undershoot\\p{L}*|недолет\\p{L}*|слаб\\p{L}*|пада\\p{L}* (?:\\p{L}+ )?близко|не долета\\p{L}*|жетпеи|жетпеиди|алсиз|жакын (?:жерге )?тус\\p{L}*|barely|(?:drop|fall|land)s? (?:\\p{L}+ )?in front|пада\\p{L}* (?:\\p{L}+ )?перед робот\\p{L}*|арен|кыска|алыска|weaker|(?:not|doesnt|dont|wont) (?:go|get|land) (?:\\p{L}+ ){0,3}(?:far|high|hive|goal|basket)|fl(?:y|ies) lower|не попада\\p{L}* в (?:ул|корзин|цел)\\p{L}*|не доки\\p{L}*|разброс\\p{L}*|(?:сразу|резко) пада\\p{L}*|томен уш\\p{L}*|асып кет\\p{L}*|недалеко|низко|уяга туспе\\p{L}*|дал атпа\\p{L}*|жакын лактыр\\p{L}*'
const JAMS = 'stuck|jam|jams|jammed|jamming|not (?:come|go(?! (?:\\p{L}+ ){0,3}(?:far|high|hive|goal|basket))|pick\\p{L}*|grab\\p{L}*|pull\\p{L}*)|(?:doesnt|dont) (?:come|go(?! (?:\\p{L}+ ){0,3}(?:far|high|hive|goal|basket))|pick|grab|pull|take)|wont (?:come|go(?! (?:\\p{L}+ ){0,3}(?:far|high|hive|goal|basket))|pick|grab|pull|take)|застр\\p{L}*|застя\\p{L}*|не (?:заход\\p{L}*|затягива\\p{L}*|захватыва\\p{L}*|берет)|турып кал\\p{L}*|кептел\\p{L}*|кирмеи\\p{L}*|тартпаи\\p{L}*|jaming|wedged|spit\\p{L}*|bounc\\p{L}*|клинит|заклини\\p{L}*|выплев\\p{L}*|не (?:заезжа|пролеза|бер[уе])\\p{L}*|тыгыл\\p{L}*|калып кои\\p{L}*|(?:cant|cannot) (?:grab|pick|pull)|не (?:лез|тян|влеза)\\p{L}*|сыимаи\\p{L}*|(?:not|doesnt|dont|wont|cant) (?:collect|fit)|не (?:подбира|собира|доход)\\p{L}*|заеда\\p{L}*|жинама\\p{L}*'
const STOPPER = 'stoppers?|gate|стоп+[ео]р(?!н)\\p{L}*|заслонк\\p{L}*|какпакша\\p{L}*'
const SHAKES = 'shak\\p{L}*|jitter\\p{L}*|twitch\\p{L}*|hot|дерга\\p{L}*|дрож\\p{L}*|тряс\\p{L}*|гре\\p{L}*|дирилд\\p{L}*|кыз\\p{L}*|stopped moving|(?:not|doesnt|dont|wont) mov\\p{L}*|dead|не двига\\p{L}*|не шевел\\p{L}*|козгалма\\p{L}*'
const SHOOTER = 'shooter|flywheel|launcher|шутер\\p{L}*|маховик\\p{L}*'
const INTAKE = 'intake|интеик\\p{L}*|transfer'
const DEAD = '(?:not|doesnt|dont|wont) (?:work|shoot|launch|fire)\\p{L}*|never shoots|не (?:работа|стреля|броса|вылета)\\p{L}*|истемеи\\p{L}*|атпаи\\p{L}*|лактырмаи\\p{L}*'
const STILL = '(?:not|doesnt|dont|wont) (?:spin|turn|rotate)\\p{L}*|не (?:крут|враща)\\p{L}*|аинал?маи\\p{L}*'
const OUT = 'fall\\p{L}* out|spit\\p{L}*|drops? out|вылета\\p{L}*|выпада\\p{L}*|выплев\\p{L}*|push\\p{L}* (?:\\p{L}+ ){0,2}(?:out|away)|шыгарып\\p{L}*|шыгып кет\\p{L}*|алмаиды'
const SLOW = 'slow\\p{L}*|takes? (?:forever|too long|long)|los\\p{L}* speed|overshoot\\p{L}*|not \\p{L}+ far|долго|медленно|теря\\p{L}* скорость|не доб[ир]\\p{L}*|далеко|баяу|жогалт\\p{L}*|алыс|rpm (?:drops?|falls?|dips?)|los\\p{L}* rpm|теря\\p{L}* обороты|не успева\\p{L}* (?:раз|наб)\\p{L}*|не (?:раскруч|разгон)\\p{L}*|баяул\\p{L}*|not fast enough'
const EARLY = 'too early|too soon|before (?:we|i|it|the flywheel|flywheel)|раньше (?:времени|чем)|слишком рано|ерте|instead of one|вместо одного|(?:вылета|выстрелива|стреля)\\p{L}* (?:сразу )?(?:два|двумя|2)|сам\\p{L}* (?:закатыва|выкатыва)\\p{L}*|домала\\p{L}* кет\\p{L}*|орнына еки'
const MOTORS = 'motors?|wheels?|drivetrain|мотор\\p{L}*|колес\\p{L}*|донгелек\\p{L}*'
const STOPS = 'stop|stops|stopped|stopping|cut(?:s|ting)? out|freezes?|froze|fails?|(?:not|dont|doesnt|wont) (?:respond|work|move)\\p{L}*|переста\\p{L}*|остан\\p{L}*|глохн\\p{L}*|заглох\\p{L}*|замира\\p{L}*|замер\\p{L}*|замолка\\p{L}*|встает|встают|встал\\p{L}*|завис\\p{L}*|не (?:работа|крут|реагир|едет|едут|двига)\\p{L}*|токта\\p{L}*|катып\\p{L}*|истемеи\\p{L}*|аиналмаи\\p{L}*|козгалмаи\\p{L}*'
const NOW_AND_THEN = 'sometimes|randomly|occasionally|intermittent\\p{L}*|now and then|from time to time|at times|for (?:a|some|a few|a couple of) (?:seconds?|moments?|while)|(?:during|in|mid) ?(?:a |the |our )?(?:middle of )?(?:a |the |our )?match\\p{L}*|иногда|временами|периодически|время от времени|случаино|порои|то и дело|на (?:пару |несколько )?секунд\\p{L}*|(?:во время|в середине|посреди) (?:\\p{L}+ )?матч\\p{L}*|кеиде|анда санда|кеи кезде|матч (?:кезинде|ортасында|устинде)|бирнеше секунд\\p{L}*'
/** With one motor alone the fault is another one. */
const ONE = '(?<!(?:ни|not|no|бирде)\\P{L})(?:one|1|single|left|right|front|back|rear|один|одно|лев\\p{L}*|прав\\p{L}*|передн\\p{L}*|задн\\p{L}*|бир|сол|он жак\\p{L}*) (?:\\p{L}+ )?(?:motor|wheel|мотор|мотора|колесо|колеса|донгелек|донгелеги)'
/** "Moves" with a direction or a way is another fault than "does not move". */
const HOW = '(?! (?:\\p{L}+ )?(?:straight|to|in|forward|backward|sideways|fast|прям\\p{L}*|ровн\\p{L}*|вперед|назад|боком|вбок|быстр\\p{L}*|до|в|по|туз\\p{L}*)(?=\\P{L}|$))'
const STANDS = `(?:not|doesnt|dont|wont|isnt|didnt|cant) (?:want to )?(?:move|moving|drive|driving)${HOW}|nothing happens|не (?:хочет )?(?:едет|ехать|двигается|двигаться|движется|поехал|трогается)${HOW}|ничего не происходит|козгалмаи\\p{L}*|журмеи\\p{L}*|ештене болмаи\\p{L}*`
/** These say that it is not the whole robot. */
const ONLY = 'sticks?|стик\\p{L}*|рычаж\\p{L}*|тетик\\p{L}*|gamepad|геимпад\\p{L}*|пульт\\p{L}*|dpad|camera|камер\\p{L}*|light|огонек|шам\\p{L}*|туз\\p{L}*|тура\\p{L}*|straight|sensor\\p{L}*|датчик\\p{L}*|сенсор\\p{L}*|stop|стоп'
const near = (a: string, b: string) => `(?:^|\\P{L})(?:${a})(?=\\P{L}|$).*(?:^|\\P{L})(?:${b})(?=\\P{L}|$)|(?:^|\\P{L})(?:${b})(?=\\P{L}|$).*(?:^|\\P{L})(?:${a})(?=\\P{L}|$)`
const any = (words: string) => `(?:^|\\P{L})(?:${words})(?=\\P{L}|$)`

/** All of them stand in the sentence, in any order. */
const each = (...lists: string[]) => `^${lists.map((l) => `(?=.*${any(l)})`).join('')}`
const TERMS = (
  [
    ['cuts-out', `^(?!.*${any(ONE)})(?:${each(MOTORS, `${STOPS}|отключа\\p{L}*`, NOW_AND_THEN).slice(1)}|${each('robot|bot|робот\\p{L}*', STOPS, NOW_AND_THEN).slice(1)})`],
    ['no-motors', `^(?!.*${any(ONLY)})(?=.*(?:${near('robot|bot|робот|роботы?', STANDS)}|${near('init|инит|start|старт|play|плеи|пуск', `${STANDS}|и ничего|nothing`)}))|${any('test ?hardware')}`],
    ['brown-out', any('brown(?:s|ed|ing)? ?outs?|браунаут\\p{L}*|просадк\\p{L}*')],
    ['versions', any('obsolete|incompatible|versions?|update required|устарел\\p{L}*|несовместим\\p{L}*|верси\\p{L}*|ескирген|нуска|нускасы|нускалар\\p{L}*')],
    ['slips', `^(?!.*(?:${near('motors?|мотор\\p{L}*', STILL)})).*` + any('set ?screws?|стопорн\\p{L}* винт\\p{L}*|тиреуиш бур\\p{L}*|chains?|sprockets?|belts?|pulleys?|strings?|spools?|цеп[ьияеюям]\\p{L}*|звездоч\\p{L}*|ремен\\p{L}*|ремн\\p{L}*|шкив\\p{L}*|нит[ьиею]\\p{L}*|нитк\\p{L}*|веревк\\p{L}*|веревоч\\p{L}*|катушк\\p{L}*|шынжыр\\p{L}*|белди[кг]\\p{L}*|белби\\p{L}*|жип|жиби|жипти\\p{L}*')],
    ['falls', near(LIFT, `(?<!(?:not|doesnt|dont|didnt|wont|cant|never|не) )(?:${DOWN})|${HOLD}`)],
    ['drifts', `${any('odometry|odometer|pinpoint|dead ?wheels?|localization|localizer|одометр\\p{L}*|пинпоинт\\p{L}*')}|^(?!.*${any('errors?|crash\\p{L}*|list|(?:not|doesnt|dont|wont) start|ошибк\\p{L}*|списк\\p{L}*|не запуска\\p{L}*|кате\\p{L}*|тизим\\p{L}*')})(?=.*(?:${near(AUTO, DIFFERENT)}))`],
    ['servo', near(STOPPER, SHAKES)],
    ['leaks', `${any(STOPPER)}|${near(BALL, EARLY)}|${any('еки доп (?:\\p{L}+ )?(?:катар|бирден)')}`],
    ['one-motor', `${near(`${SHOOTER}|${INTAKE}`, STILL)}|${near(ONE, `${NOW_AND_THEN}|${STOPS}`)}`],
    ['jam', `${near(`${BALL}|${INTAKE}`, JAMS)}|${near(INTAKE, `${DEAD}|${OUT}|stall\\p{L}*`)}`],
    ['short', `${near(BALL, `${SHORT}|${APART}`)}|${near(SHOOTER, `${DEAD}|${SLOW}`)}|${near(BALL, 'влево|вправо|в сторону|to the (?:left|right|side)|sideways|солга|онга|бурыс')}|${any('miss\\p{L}* the hive|не попада\\p{L}* в ул\\p{L}*|(?:shots?|balls?) (?:\\p{L}+ )?too low|(?:balls?|shots?|shooter|launcher|pollen|nectar) (?:\\p{L}+ )?(?:not|doesnt|dont|wont|cant) reach|недолет\\p{L}*')}`],
    ['static', any('esd')],
    ['late', any('loop ?times?|cycle ?times?|врем\\p{L}* цикла')],
  ] as const
).map(([id, words]) => [id, new RegExp(words, 'u')] as const)

export const NAMED: string[] = TERMS.map(([id]) => id)
/** "The robot stopped" can be many faults, so it names none of them, and our AI understands it wrongly. Then the site asks (ask.ts). */
const FILL = '(?:(?!(?:не|not|never|doesnt|does|dont|wont|cant) )\\p{L}+ ){0,2}'
const HALTED = new RegExp(
  any(`why (?:did|does|has|is) (?:our|the|my|a) robot (?:\\p{L}+ )?stop(?:ped|ping)?|robot ${FILL}(?:stopped|stops|died|dies|froze|freezes)(?! (?:turning|spinning|shooting))|робот ${FILL}(?:остановил\\p{L}*|останавлива\\p{L}*|встал|встает|заглох|замер|завис)|(?:остановил\\p{L}*|встал|заглох|завис) (?:\\p{L}+ ){0,2}робот|робот (?:\\p{L}+ ){0,2}токтап кал\\p{L}*`),
  'u',
)
/** "The lift stops now and then" can be the mechanism, but also the power or a cable. */
const PART_HALTED = new RegExp(each(`${LIFT}|${SHOOTER}|${INTAKE}|servos?|серв\\p{L}*`, `stops?|stopped|остан\\p{L}*|токта\\p{L}*`, NOW_AND_THEN), 'u')
export const halted = (query: string): string[] => {
  const words = plain(query)
  if (HALTED.test(words)) return ['power-cut', 'brown-out', 'drops-out', 'gamepad', 'cuts-out', 'no-power', 'red-error', 'no-motors']
  return PART_HALTED.test(words) ? ['stuck', 'one-motor', 'servo', 'brown-out', 'expansion-hub', 'slips', 'position'] : []
}
/** Ids of the problems that the words name, usually none. */
export const byTerms = (query: string): string[] => TERMS.flatMap(([id, words]) => (words.test(plain(query)) ? [id] : []))
