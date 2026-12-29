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
const DIFFERENT = 'differen\\p{L}*|inconsisten\\p{L}*|inaccura\\p{L}*|not accurate|every (?:time|run)|each (?:time|run)|misses|drifts?|off by|по ?разному|каждыи раз|разн\\p{L}*|неточн\\p{L}*|промахива\\p{L}*|мимо|ар (?:жолы|кезде)|ар ?турли|дал емес|баска жер\\p{L}*'
const BALL = 'balls?|artifacts?|pollen|nectar|game pieces?|shots?|shoots?|shooter|shooting|flywheel|launch\\p{L}*|мяч\\p{L}*|шар\\p{L}*|шутер\\p{L}*|маховик\\p{L}*|стреля\\p{L}*|броса\\p{L}*|доп|допт\\p{L}*|доптар\\p{L}*|атады|лактыр\\p{L}*'
const SHORT = 'short|weak|weakly|far enough|too slow|too low|undershoot\\p{L}*|недолет\\p{L}*|слаб\\p{L}*|близко|недалеко|не долета\\p{L}*|жетпеи|жетпеиди|алсиз|жакын'
const JAMS = 'stuck|jam|jams|jammed|jamming|not (?:come|go|pick\\p{L}*|grab\\p{L}*|pull\\p{L}*)|doesnt (?:come|go|pick|grab|pull|take)|wont (?:come|go|pick|grab|pull|take)|застр\\p{L}*|застя\\p{L}*|не (?:заход\\p{L}*|затягива\\p{L}*|захватыва\\p{L}*|берет)|турып кал\\p{L}*|кептел\\p{L}*|кирмеи\\p{L}*|тартпаи\\p{L}*'
const STOPPER = 'stoppers?|gate|стоп+ер\\p{L}*'
const SHAKES = 'shak\\p{L}*|jitter\\p{L}*|twitch\\p{L}*|hot|дерга\\p{L}*|дрож\\p{L}*|тряс\\p{L}*|гре\\p{L}*|дирилд\\p{L}*|кыз\\p{L}*'
const near = (a: string, b: string) => `(?:^|\\P{L})(?:${a})(?=\\P{L}|$).*(?:^|\\P{L})(?:${b})(?=\\P{L}|$)|(?:^|\\P{L})(?:${b})(?=\\P{L}|$).*(?:^|\\P{L})(?:${a})(?=\\P{L}|$)`
const any = (words: string) => `(?:^|\\P{L})(?:${words})(?=\\P{L}|$)`

const TERMS = (
  [
    ['slips', any('chains?|sprockets?|belts?|pulleys?|strings?|spools?|цеп[ьияеюям]\\p{L}*|звездоч\\p{L}*|ремен\\p{L}*|ремн\\p{L}*|шкив\\p{L}*|нит[ьиею]\\p{L}*|нитк\\p{L}*|веревк\\p{L}*|веревоч\\p{L}*|катушк\\p{L}*|шынжыр\\p{L}*|белдик\\p{L}*|белби\\p{L}*|жип|жиби|жипти\\p{L}*')],
    ['falls', near(LIFT, `${DOWN}|${HOLD}`)],
    ['drifts', `${any('odometry|odometer|pinpoint|dead ?wheels?|localization|localizer|одометр\\p{L}*|пинпоинт\\p{L}*')}|${near(AUTO, DIFFERENT)}`],
    ['servo', near(STOPPER, SHAKES)],
    ['leaks', any(STOPPER)],
    ['jam', near(`${BALL}|intake|интеик\\p{L}*`, JAMS)],
    ['short', near(BALL, `${SHORT}|${DIFFERENT}`)],
    ['static', any('esd')],
    ['late', any('loop ?times?|cycle ?times?|врем\\p{L}* цикла')],
  ] as const
).map(([id, words]) => [id, new RegExp(words, 'u')] as const)

export const NAMED: string[] = TERMS.map(([id]) => id)
/** Ids of the problems that the words name, usually none. */
export const byTerms = (query: string): string[] => TERMS.flatMap(([id, words]) => (words.test(plain(query)) ? [id] : []))
