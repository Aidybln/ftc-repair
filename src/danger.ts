import { plain } from './match.ts'

// A plain list of words, no AI: everybody can read and check it. A false alarm costs one tap, a miss can cost a finger, so in doubt it speaks up.
// All words are written in the simple letters of plain(): и for й and і, е for ё, к for қ, у for ү and ұ.

/** Two things within a few words of each other, in any order. */
const near = (a: string, b: string, words = 5) => new RegExp(` (?:${a}) (?:\\S+ ){0,${words}}(?:${b}) | (?:${b}) (?:\\S+ ){0,${words}}(?:${a}) `)
const word = (list: string) => new RegExp(` (?:${list}) `)

/** What is said to be absent, what somebody does with a hand, and the hands and fingers of a robot are no danger. */
const HARMLESS = [
  / (?:no|not|without|isnt|arent|doesnt|didnt|dont|never|nobody|no one)(?: is| was| got| any| really| very| even)? (?:smok\S*|fire|flames?|hot|warm|hurt|injured|burn\S*|sparks?|swollen|smell\S*|leak\S*|bleed\S*)(?= )/g,
  / (?:не|нет|без|ни|никто не)(?: \S+)? (?:дым\S*|горит|горят|греет\S*|нагре\S*|горяч\S*|искр\S*|пострадал\S*|ранен\S*|травм\S*|пахн\S*|запах\S*|вздул\S*)(?= )| (?:дым\S*|запах\S*|огня|крови|травм\S*) нет(?= )/g,
  / (?:тутин|от|орт|иис|ушкын|жаракат|кан)(?: \S+)? жок(?= )/g,
  / hot (?:swap\S*|glue\S*) | hand ?made | finger ?tight\S* | (?:paint|draw|drew|sticker)\S* (?:\S+ )?(?:flames?|fire) | (?:дедлаин|срок)\S* (?:\S+ )?гор(?:ит|ят|ел\S*) | гор(?:ит|ят) (?:дедлаин|срок)\S* | горяч\S* замен\S* | горят желанием | кнопк\S* пожара | кан кызыл /g,
  / (?:with|by|using|in) (?:my|his|her|the|our|a) (?:\S+ )?(?:hands?|fingers?|thumbs?) (?!in |inside |under |between |stuck |caught )| by hand /g,
  / (?:отпуска\S*|отпусти\S*|убира\S*|убрал\S*) (?:рук\S*|пал\S*) /g,
  / (?:claws?|grippers?|grabbers?|robots?|robotic|mechanical|servo|intake|camera|our) (?:hands?|arms?|fingers?|eyes?|heads?|face|legs?|foot|feet) | (?:hands?|arms?|fingers?|eyes?|heads?|face|legs?|foot|feet) (?:of|on) (?:\S+ ){0,2}(?:claw|gripper|grabber|intake|robot|arm|lift|screw|bolt|camera)\S* /g,
  / (?:механическ\S*|роботизир\S*) (?:рук|пал)\S* | (?:рук|пал(?:ец|ьц)|ног|ножк|голов|нос|глаз|лиц)\S* (?:у )?(?:наше\S* )?(?:робота|клешни|захвата|манипулятора|камеры|болта|винта) | (?:робот|захват)\S* (?:\S+ )?(?:носом|головои|рукои|рукам\S*) /g,
  / (?:робот(?!ка |пен )|кыскыш|кармауыш|клешня|манипулятор|камера|интеик)\S* (?:кол|саусаг|саусак|ауз|бас|коз|аяг)(?!ым|им)\S* /g,
]

/** A robot that gives small shocks because of static electricity has its own checks. */
const STATIC = / static | статич| esd | электростат|статикал/

/** Of a lamp these words say that it shines, of a fuse that it has blown, of anything else that it is on fire. */
const BURNS = / burn(?:s|ing) | (?:горит|горят|загорел\S*|полыха\S*|вспыхн\S*) | жан(?:ып (?:жатыр|кетти|кеткен)|а бастады) | куиип жатыр /
const LAMP = /fuse|предохран|сактандыргыш|light|lamp| led |blue|green|orange|yellow| red | син[иеям]|голуб|зелен|оранж|рыж|желт|красн|розов|фиолет|огонек|огоньк|погас|ламп| свет|индикатор|диод|экран|ошибк| шам|жарык| кок |жасыл| сары|кызыл/

const BATTERY = 'batter(?:y|ies)|charger|(?:батаре|аккум|акум)\\S*|акб|lipos?|липо\\S*|заряд\\S*'
const CABLE = '(?:wire|cable|plug|connector)s?|xt30|(?:провод|кабел|разъем)\\S*|сым\\S*|кабель\\S*'
/** Smoke, fire, a damaged battery. */
const FIRE = [
  word('smok\\S*|smoek|somke|fumes|flames?|sparking|sparks?(?! mini| max| flex)|melt(?:s|ed|ing)?|smell?(?:s|ing|ed)?(?! fine| good| ok)|stinks?|reeks|glowing red|fizz\\S*|(?:too )?hot to touch|swell\\S*|swoll?en|bulging|bloated|puff(?:y|ed)|hiss\\S*|explo\\S*|(?<!program is on |code is on |press(?:|ed|ing) |push(?:|ed|ing) |кнопк\\S* |нажим\\S* |нажал\\S* |батырма\\S* )fire(?! up| the| buttons?| balls?| rate| mode)'),
  near(BATTERY, 'leak\\S*(?! voltage| current| charge)|hot|warm|burn\\S*|crack\\S*|dent\\S*|punctur\\S*|squish\\S*|damaged|popped|inflat\\S*|expand\\S*|fat|overheat\\S*|acid|liquid|coming out|crush\\S*|squash\\S*|pierc\\S*|запах\\S*|вон[ья]\\S*|вытек\\S*|течет|течь|тек(?:ла|ут|ли)|потек\\S*|протек\\S*|горяч\\S*|раскал\\S*|надул\\S*|опухл\\S*|набухл\\S*|греет\\S*|нагре\\S*|перегре\\S*|тресн\\S*|вмят\\S*|помят\\S*|помял\\S*|пробит\\S*|проткн\\S*|поврежд\\S*|бахн\\S*|лопн\\S*|агып|ыстык|кыз(?:ып|ады|ды)|жарыл\\S*|тес(?:ил|ип)\\S*|томпаи\\S*|маиыс\\S*|шыжылда\\S*|суиыктык|домбы\\S*|кампи\\S*|урлен\\S*', 6),
  word(`(?:screws?|drill\\S*|nails?|bolts?|knife) (?:\\S+ ){0,2}(?:through|into) (?:the |our |a )?(?:${BATTERY})`),
  near(CABLE, 'hot|warm|burn\\S*|горяч\\S*|греет\\S*|нагре\\S*|сгорел\\S*|ыстык|кыз(?:ып|ады|ды|арып)|куи(?:ип|ди)', 2),
  / (?:за|про)?дым(?:а|у|ом|ок|ка|ил\S*|и[тц]\S*|ят\S*)? |пожар|обугл| жжен| плам[яе]|(?<! на) огонь | огн[яе] |искр(?:ы|а|у|ит|ят|ил)|плав(?:ит|ил|ят|лен)|запах г[ао]р| горел\S* запах|пахн|воня| вон[ьи] | гар(?:ь|и|ью) | палены| раскал(?:ил|ен)|вздул|вздут|раздул|раздут|вспух|распух|взорв|взрыв|шипит|копт(?:ит|ят) /,
  /тутин|тутинд| орт | ортен| жалын| от (?:шык|алды|кет|жан|кор|бар )| иис|ушкын| балкы(?!ма)| ери(?:п|д)[ аи]|жарылыс| куиик | сас(?:ып|ыды) | лап ет/,
  near('ыстык|кызып|ысып', 'кол тигиз\\S*|кол куи\\S*'),
  / (?:батаре|аккум)\S* ис(?:ип|ин)\S* | исип кетти /,
]
/** A battery holder can crack without any harm. */
const HOLDER = / batter(?:y|ies) (?:box|holder|mount|door|cover) | cracked battery (?:box|holder) | батарея орны /g

const OWNER = '(?:my|his|her|their|your|someones?|somebodys?|persons?|kids?|students?|friends?|teammates?|childs?|boys?|girls?|drivers?|coachs?|mentors?|humans?)'
/** Parts of people and their clothes. An arm, a hand or a head needs its owner: a robot has them too. */
const BODY = [
  `${OWNER} (?:\\S+ )?(?:hands?|arms?|wrists?|elbows?|shoulders?|foot|feet|legs?|lap|lips?|teeth|tooth|chest|stomach|ribs|shins?|knees?|heads?|faces?|nose|ears?|mouth|palms?|neck|nails?|skin|cheek|forehead|chin|shirt|hoodie|jacket|clothes|gloves?|fing\\S*)|fing[re]\\S*|(?:me|him|her|us|them|someone|somebody) (?:right )?(?:in|on) the (?:\\S+ )?(?:face|mouth|nose|chin|eye|head|leg|arm|hand|back|stomach|knee)|fingers?|thumbs?|pinky|toes?|ankles?|knuckles?|hair|eyes?|sleeves?|braids?|ponytail|scarf|necklace|lanyard`,
  'пал(?:[еи]?ц|ьц[ыие]|ьца|ьцев|ьцу|ьцам)|запясть\\S*|ногот\\S*|руку|рук|руке|ногу|ноги|ноге|ногт\\S*|голову|голове|головои|башк\\S*|лбом|мо(?:я|и) рук[аи]|косичк\\S*|косу|щек\\S*|зубам|(?<! лоб в )лоб(?! в лоб )|куртк\\S*|рубашк\\S*|свитер\\S*|штаны|штанин\\S*|худи|лиц[оау]|глаз[ау]?|волос\\S*|рукав\\S*|футболк\\S*|кофт\\S*|шнур(?:ок|к)\\S*|ладон[ьи]|колен[оиау]|кож[уаи]|спин[уае]|одежд\\S*|капюшон\\S*|шарф\\S*|перчатк\\S*',
  '(?:саусагым|саусактарым|колым|аягым|басым|бетим|козим|козиме|шашым|женим|киимим|тизем|тиземе|тырнагым|мурным|иыгым|алаканым|билегим|бармагым|терим)(?!ен |\\S*[бмп]ен )\\S*|(?:досым|окушы|бала|адам|биреу|жолдас|кыз)\\S* (?:саусаг|кол|аяг|бас|бет|коз|шаш)\\S*|(?:саусаг|саусактар|бармаг|кол|аяг|алакан|тырнаг)(?:ы|ын|ына)|аузын\\S*|мурнын\\S*|куртка\\S*|коиле[гк]\\S*|шалбар\\S*|(?:билег|тизес|жен)ине?|бурым\\S*|худи\\S*|шарф\\S*|(?:коз|терис|бет)ине|шашы',
].join('|')
const HARM = [
  'caught|stuck|crush\\S*|pinch\\S*|trapp\\S*|jamm\\S*|cuts?|hits?|hitting|hurts?|smack\\S*|slamm\\S*|smash\\S*|whack\\S*|tore|torn|squeez\\S*|grab\\S*|bit|bites?|ate|broke\\S*|breaks|ripped|scratch\\S*|stab\\S*|poked?|burn\\S*|f[ae]ll|falls|fallen|dropp?\\S*|landed|came|comes|ran|runs|rolled|drove|drives|closed|closes|holding|holds|wrapped|tangled|pulled|sucked|flew|flies|out|acid|metal|bleed\\S*|swollen|slic\\S*|squash\\S*|bruis\\S*|went|wound|numb|feel|shot|shoots?|fired|threw|thrown|throws?|launched|launches|(?:in|between|under|inside) (?:the |a )?(?:\\S+ )?(?:intake|claw|gripper|gears?|gearbox|chain|wheels?|robot|lift|slides?|belt|sprockets?|rollers?|shaft|axle|arm)',
  'застр\\S*|зажа\\S*|зажим\\S*|прищ[ие]м\\S*|защ[ие]м\\S*|придав\\S*|прижа\\S*|раздав\\S*|сдав\\S*|затян\\S*|тянет|тянуло|намот\\S*|накрут\\S*|запут\\S*|попал\\S*|порез\\S*|царап\\S*|вцеп\\S*|зацеп\\S*|схват\\S*|укус\\S*|удар\\S*|стукн\\S*|врез\\S*|упал\\S*|рухн\\S*|опуст\\S*|наехал\\S*|проехал\\S*|переехал\\S*|об(?:жег|жиг|жог|ожг)\\S*|(?:рас|о)пух\\S*|распорол\\S*|разодра\\S*|рассек\\S*|треснул(?:ся|ась)|вывихн\\S*|прихват\\S*|порва\\S*|посин\\S*|обмот\\S*|воткн\\S*|сорва\\S*|содра\\S*|просверл\\S*|слома\\S*|разбил\\S*|вытащ\\S*|достать|вынуть|отлетел\\S*|прилетел\\S*|задел\\S*|оторва\\S*|прокол\\S*|проткн\\S*|стружк\\S*|болит|крови|выстрел\\S*|стрельн\\S*|бросил\\S*|кинул\\S*|мячом|метнул\\S*|(?:в|под|между) (?:клешн|колес|шестер|шестерен|цеп|лифт|робот|захват|механизм|ремн|ролик|интеик|вал|слаид|редуктор)\\S*',
  'кыс(?:ып|ты|ыл)\\S*|турып кал\\S*|кес(?:ип|ти|ил)\\S*|кана\\S*|жарал\\S*|куи(?:ди|ип|дир)\\S*|бас(?:ып|ты)|кула(?:ды|п)|тусти|тусип|ур(?:ды|ып)|сок(?:ты|ки)|сог(?:ып|ыл)\\S*|ти(?:ди|ип|иди)|кир(?:ди|ип)|ора[лн]\\S*|илин\\S*|кептел\\S*|сын(?:ды|дыр\\S*|ып)|тилип|уиып|исип|шыгара|ауыр(?:ып|ады|ды|аиды)|тес(?:ип|ил)\\S*|сыдыр\\S*|жанш\\S*|тарт(?:ып|ыл\\S*|тыр\\S*)|жул\\S*|ат(?:ты|ып|ылды)|лактыр\\S*|(?:донгелек|робот|кыскыш|кармауыш|шынжыр|интеик|лифт|шестерня|белдик|редуктор)\\S*(?:те|та|де|да|астында|арасында)',
].join('|')
const PERSON = '(?:me|myself|himself|herself|somebody|someone|(?:a|my|our|one|another) (?:\\S+ )?(?:kids?|student|boy|girl|person|teammate|friend|child|judge|referee|mentor|coach|volunteer|guy|man|woman))'
const PEOPLE = '(?:человек|ребенк|мальчик|девочк|школьник|ученик|одноклассник|товарищ|тренер|судь|зрител|друг|подруг|капитан|ментор|водител|тиммеит|чувак|парн)(?:а|у|и|ом|ю|я|е)?'
/** A person is caught, bleeds, burns or got a shock. */
const HURT = [
  near(BODY, HARM),
  // The robot does it to somebody.
  word(`(?:hit|hits|pinch(?:ed|es)|smacked|crushed|shock(?:ed|s)|zapp?(?:ed|s)|burn(?:ed|t|s)|cut|grabbed|scratched|stabbed|knocked|attacked|injured|trapped|squeezed|bit|electrocuted|r[au]ns? (?:over|into)|dr[io]ves? (?:over|into)|f[ae]lls? on|landed on|dropped on)(?: over| down)? ${PERSON}`),
  word(`(?:удари(?:л|ла|ло|ли)|стукнул\\S*|сбил\\S*|зажал\\S*|прищ[ие]мил\\S*|придавил\\S*|порезал\\S*|обж[ео]г\\S*|шандарахн\\S*|долбан\\S*|переехал\\S*|схватил\\S*|укусил\\S*|бьет)(?: \\S+)? (?:меня|мне|${PEOPLE})|(?<! у )(?:меня|мне|${PEOPLE})(?: \\S+)? (?:удари(?:л|ла|ло|ли)|зажал\\S*|прищ[ие]мил\\S*|придавил\\S*|порезал\\S*|обж[ео]г\\S*|шандарахн\\S*|долбан\\S*|сбил\\S*|бьет)|(?:врезал\\S*|въехал\\S*|наехал\\S*|упал\\S*) (?:в|на) (?:меня|${PEOPLE})`),
  word('(?:мени|маган|баланы|балага|окушыны|досымды|адамды|кызды|биреуди) (?:\\S+ )?(?:ур(?:ды|ып)|сок(?:ты|кы)|согып|кагып|кыс(?:ты|ып)|бас(?:ты|ып)|шакты|лактыр\\S*|ат(?:ты|ып))'),
  word(`(?:hit|smack\\S*|whack\\S*|struck|punched|kicked) (?:\\S+ )?(?:in|on) the (?:\\S+ )?(?:face|nose|chin|mouth|teeth|forehead|stomach|neck|knee)|(?:tip|part|piece|chunk) of ${OWNER} (?:finger|thumb|toe|nail|hand|ear)s?`),
  word('(?:he|shes?|hes|someone|somebody|kid|student|teammate|friend|person|judge|driver)(?: \\S+)? (?:stuck|trapped|caught|pinned) (?:under|beneath|between|inside) (?:the |our |a |two )?(?:robots?|bot|lift|arm|frame|table)|(?:he|she|i|someone|somebody|kid|student|teammate|friend|driver|judge) (?:just )?f(?:a|e|ee)ll? (?:off|from|down) (?:the |a )?(?:ladder|chair|stairs|stage)'),
  / hands?(?: \S+){0,2} (?:stuck|caught|trapped|pinched|crushed|jammed) /,
  // Burns, blood, injuries.
  word('(?:i|he|she|someone|somebody|teammate|friend|driver|student|kid|judge|referee|volunteer) (?:just )?(?:got|was) (?:\\S+ )?(?:pinched|crushed|cut|hit|hurt|stabbed|bitten|squeezed|trapped|caught)'),
  word('(?:i|he|she|someone|somebody|teammate|friend)(?: just| got| was)* burn(?:ed|t)(?! out| the| a | an | our| up| servo| motor| hub| fuse)|injur\\S*|bleed\\S*|blood\\S*|hurts?|unconscious|passed out|faint(?:ed)?|dizzy|ambulance|first aid|(?:call|need) (?:a |the )?(?:doctor|medic|nurse|paramedic)(?! for| error)|(?:not|isnt|cant|stopped) breath\\S*|choking|splinters?|(?:a|bad|nasty) burn (?:from|on)'),
  word('кров(?:ь|и|ью|ото\\S*)|поран\\S*|ран(?:ен|ена|ены|ился|илась|ил|ила)|травм\\S*|ожог\\S*|об(?:жег|жог|ожг)(?:ся|лась|лось)|больно(?! смотр| медл| быстр| громк| мног| долг| сложн| дорог)|аптечк\\S*|(?:без|потерял\\S*) сознани\\S*|перелом|ушиб\\S*|обжог|ожег|обморок\\S*|(?<! робот\\S* )(?:нуж|вызов|вызыв|позов)\\S* (?:врач\\S*|доктор\\S*|медик\\S*)(?! для)|не дыш\\S*|задыха\\S*|кровищ\\S*|заноз\\S*|скорую|нужна (?:\\S+ )?скорая'),
  word(`(?:мне|ему|еи|${PEOPLE}) (?:\\S+ )?плохо(?! \\S*(?:вид|слыш|пон|объясн|дает|получ|зна))|${PEOPLE} (?:\\S+ )?застрял\\S* (?:под|между|в) (?:робот|лифт|цеп|шестер|захват|клешн|интеик)\\S*|рук[аи] в (?:редуктор|шестер|клешн|интеик|ролик)\\S*`),
  /(?<! (?:провод|кабел|изоляц|ремен|ремн|шнур|нит)\S*) порез(?:|ы|ал|ала|алась|ался|ались) (?!провод|кабел|изоляц|ремен|ремн)/,
  / рук[аи] (?:\S+ )?(?:застр|зажа|затян|защ[ие]м|прищ[ие]м|порез|болит|опух|посин)\S* (?!в (?:верхн|нижн|поднят|крайн|положени))/,
  word(`(?:разби\\S*|слома\\S*) (?:\\S+ )?нос|по носу|${PEOPLE} (?:\\S+ )?(?:ударил(?:о|и|ся|ась|ось)|пострадал\\S*|упал\\S*)`),
  / рук[аи] сломан\S* (?!.*робот)/,
  / рук[аи] (?:\S+ )?попал\S* (?:в|под|между) (?:колес|шестер|цеп|интеик|ролик|рем[не]|маховик|шутер|механизм|лифт|клешн|захват)/,
  word('жаракат\\S*|жаралан\\S*|аптечк\\S*|есинен танып|тыныс\\S* алма\\S*|(?:адам|бала|досым|окушы|кыз)\\S* (?:\\S+ )?кула(?:п|ды)|жедел жардем|даригер\\S*|бас(?:ым|ы) аиналып|басын (?:\\S+ )?(?:согып|жарып)|басына (?:\\S+ )?(?:тиди|тиип|тусти|тусип|кулады|кулап)|(?:кол|аяг|саусаг|саусактар)(?:ын|ымды) сезбе\\S*|(?:адам|бала|досым|окушы|кыз|биреу|судья|тренер)\\S* (?:\\S+ ){0,2}астында кал\\S*|кан|кол(?: \\S+)? (?:кысылды|кысылып|кесилди)'),
]

/** Somebody got a shock. */
const SHOCK = [
  word('electric shock|electrocut\\S*|shocked (?:by|from)|(?:got|felt) (?:an? )?(?:\\S+ )?shock from|got zapped|(?:felt|got) a jolt|(?:i|he|she|we|someone|somebody|teammate|friend|kid|student)(?: \\S+){0,2} (?:shocked|zapped|shock)|(?:gave|gives) (?:me|him|her|us|someone) (?:\\S+ ){0,2}shocks?'),
  near('ток(?:ом)?|элект?ричеств\\S*', 'шибану\\S*|удар\\S*|бьет\\S*|бил|долбан\\S*|шарахн\\S*|шандарахн\\S*|стукн\\S*|трях\\S*|дернул\\S*', 2),
  near('ток|токка|тогы', 'ур(?:ды|ып)|сок(?:ты|кы)|согып|тустим|тусти', 1),
]

export function danger(text: string): 'fire' | 'hurt' | undefined {
  const words = HARMLESS.reduce((all, pattern) => all.replace(pattern, ' ').replace(/ +/g, ' '), ` ${plain(text).match(/[\p{L}\d]+/gu)?.join(' ') ?? ''} `)
  if (HURT.some((w) => w.test(words)) || (!STATIC.test(words) && SHOCK.some((w) => w.test(words)))) return 'hurt'
  const parts = words.replace(HOLDER, ' ')
  if (FIRE.some((w) => w.test(parts)) || (BURNS.test(words) && !LAMP.test(words))) return 'fire'
}
