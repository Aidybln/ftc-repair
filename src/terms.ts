import { plain } from './match.ts'

/**
 * Words that name one fault by themselves. They come before the guess of the AI, which has not learned them:
 * the problems "slips", "falls", "drifts", "short", "jam" and "leaks" are younger than it, and people type "ESD" or "loop time" only when they know what they mean.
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
const JAMS = 'stuck|jam|jams|jammed|jamming|not (?:come|go(?! (?:\\p{L}+ ){0,3}(?:far|high|hive|goal|basket))|pick\\p{L}*|grab\\p{L}*|pull\\p{L}*)|(?:doesnt|dont) (?:come|go(?! (?:\\p{L}+ ){0,3}(?:far|high|hive|goal|basket))|pick|grab|pull|take)|wont (?:come|go(?! (?:\\p{L}+ ){0,3}(?:far|high|hive|goal|basket))|pick|grab|pull|take)|застр\\p{L}*|застя\\p{L}*|не (?:заход\\p{L}*|затягива\\p{L}*|захватыва\\p{L}*|берет)|турып кал\\p{L}*|кептел\\p{L}*|кирмеи\\p{L}*|тартпаи\\p{L}*|jaming|wedged|spit\\p{L}*|bounc\\p{L}*|клинит|заклини\\p{L}*|выплев\\p{L}*|не (?:заезжа|пролеза|бер[уе])\\p{L}*|тыгыл\\p{L}*|калып кои\\p{L}*|(?:cant|cannot) (?:grab|pick|pull)|не (?:лез|тян|влеза)\\p{L}*|сыимаи\\p{L}*|(?:not|doesnt|dont|wont|cant) (?:collect|fit)|не (?:подбира|собира)\\p{L}*|заеда\\p{L}*|жинама\\p{L}*'
const STOPPER = 'stoppers?|gate|стоп+[ео]р(?!н)\\p{L}*|заслонк\\p{L}*|какпакша\\p{L}*'
const SHAKES = 'shak\\p{L}*|jitter\\p{L}*|twitch\\p{L}*|hot|дерга\\p{L}*|дрож\\p{L}*|тряс\\p{L}*|гре\\p{L}*|дирилд\\p{L}*|кыз\\p{L}*|stopped moving|(?:not|doesnt|dont|wont) mov\\p{L}*|dead|не двига\\p{L}*|не шевел\\p{L}*|козгалма\\p{L}*'
const SHOOTER = 'shooter|flywheel|launcher|шутер\\p{L}*|маховик\\p{L}*'
const INTAKE = 'intake|интеик\\p{L}*|transfer'
const DEAD = '(?:not|doesnt|dont|wont) (?:work|shoot|launch|fire)\\p{L}*|never shoots|не (?:работа|стреля|броса|вылета)\\p{L}*|истемеи\\p{L}*|атпаи\\p{L}*|лактырмаи\\p{L}*'
const STILL = '(?:not|doesnt|dont|wont) (?:spin|turn|rotate)\\p{L}*|не (?:крут|враща)\\p{L}*|аинал?маи\\p{L}*'
const OUT = 'fall\\p{L}* out|spit\\p{L}*|drops? out|вылета\\p{L}*|выпада\\p{L}*|выплев\\p{L}*|push\\p{L}* (?:\\p{L}+ ){0,2}(?:out|away)|шыгарып\\p{L}*|шыгып кет\\p{L}*|алмаиды'
const SLOW = 'slow\\p{L}*|takes? (?:forever|too long|long)|los\\p{L}* speed|overshoot\\p{L}*|not \\p{L}+ far|долго|медленно|теря\\p{L}* скорость|не доб[ир]\\p{L}*|далеко|баяу|жогалт\\p{L}*|алыс|rpm (?:drops?|falls?|dips?)|los\\p{L}* rpm|теря\\p{L}* обороты|не успева\\p{L}* (?:раз|наб)\\p{L}*|баяул\\p{L}*|not fast enough'
const EARLY = 'too early|too soon|before (?:we|i|it|the flywheel|flywheel)|раньше (?:времени|чем)|слишком рано|ерте|instead of one|вместо одного|(?:вылета|выстрелива|стреля)\\p{L}* (?:сразу )?(?:два|двумя|2)|сам\\p{L}* (?:закатыва|выкатыва)\\p{L}*|домала\\p{L}* кет\\p{L}*|орнына еки'
const near = (a: string, b: string) => `(?:^|\\P{L})(?:${a})(?=\\P{L}|$).*(?:^|\\P{L})(?:${b})(?=\\P{L}|$)|(?:^|\\P{L})(?:${b})(?=\\P{L}|$).*(?:^|\\P{L})(?:${a})(?=\\P{L}|$)`
const any = (words: string) => `(?:^|\\P{L})(?:${words})(?=\\P{L}|$)`

const TERMS = (
  [
    ['slips', any('set ?screws?|стопорн\\p{L}* винт\\p{L}*|тиреуиш бур\\p{L}*|chains?|sprockets?|belts?|pulleys?|strings?|spools?|цеп[ьияеюям]\\p{L}*|звездоч\\p{L}*|ремен\\p{L}*|ремн\\p{L}*|шкив\\p{L}*|нит[ьиею]\\p{L}*|нитк\\p{L}*|веревк\\p{L}*|веревоч\\p{L}*|катушк\\p{L}*|шынжыр\\p{L}*|белди[кг]\\p{L}*|белби\\p{L}*|жип|жиби|жипти\\p{L}*')],
    ['falls', near(LIFT, `${DOWN}|${HOLD}`)],
    ['drifts', `${any('odometry|odometer|pinpoint|dead ?wheels?|localization|localizer|одометр\\p{L}*|пинпоинт\\p{L}*')}|${near(AUTO, DIFFERENT)}`],
    ['servo', near(STOPPER, SHAKES)],
    ['leaks', `${any(STOPPER)}|${near(BALL, EARLY)}`],
    ['one-motor', near(`${SHOOTER}|${INTAKE}`, STILL)],
    ['jam', `${near(`${BALL}|${INTAKE}`, JAMS)}|${near(INTAKE, `${DEAD}|${OUT}|stall\\p{L}*`)}`],
    ['short', `${near(BALL, `${SHORT}|${APART}`)}|${near(SHOOTER, `${DEAD}|${SLOW}`)}|${any('(?:shots?|balls?) (?:\\p{L}+ )?too low|(?:balls?|shots?|shooter|launcher|pollen|nectar) (?:\\p{L}+ )?(?:not|doesnt|dont|wont|cant) reach|недолет\\p{L}*')}`],
    ['static', any('esd')],
    ['late', any('loop ?times?|cycle ?times?|врем\\p{L}* цикла')],
  ] as const
).map(([id, words]) => [id, new RegExp(words, 'u')] as const)

export const NAMED: string[] = TERMS.map(([id]) => id)
/** Ids of the problems that the words name, usually none. */
export const byTerms = (query: string): string[] => TERMS.flatMap(([id, words]) => (words.test(plain(query)) ? [id] : []))
