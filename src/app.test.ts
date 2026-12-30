import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { NOT_ROBOTS, PHRASES } from '../scripts/phrases.ts'
import { ask, MOST, QUESTIONS, UNKNOWN } from './ask.ts'
import { danger } from './danger.ts'
import { findChecks } from './find.ts'
import { findRepairs, health, mergeLogs, parseLog, type Repair, showDate, today, tr } from './log.ts'
import { type Event, inLog, KINDS, opened, readLog, shows } from './log-reader.ts'
import { rank } from './match.ts'
import { ballAt, JOINTS, MOVES, REST, skeleton } from './moves.ts'
import { PARTS, partOf } from './parts.ts'
import { LESSONS } from './practice.ts'
import { LIGHTS, problem, PROBLEMS, proof, SOURCES } from './problems.ts'
import { firstLang, LANGS, type Lang, setLang, t, TABLES } from './t.ts'
import { byTerms, NAMED } from './terms.ts'
import { WORDS } from './words.ts'

const json = (name: string) => JSON.parse(readFileSync(new URL(name, import.meta.url), 'utf8'))
const langs = Object.keys(LANGS) as Lang[]

test('every problem is known to the AI or has words that name it', () => {
  const { ids } = json('./trained.json') as { ids: string[] }
  for (const p of PROBLEMS) if (p.id !== 'other') assert.ok(ids.includes(p.id) || NAMED.includes(p.id), `${p.id}: run npm run ai, or give it words in terms.ts`)
  for (const id of NAMED) assert.ok(problem(id), id)
  for (const id of ids) assert.ok(!id || problem(id) || LIGHTS.some((l) => id === `light/${l.id}`), `${id} leads nowhere`)
})

test('links between problems, lights and parts lead somewhere', () => {
  assert.equal(new Set(PROBLEMS.map((p) => p.id)).size, PROBLEMS.length)
  for (const p of PROBLEMS) for (const id of p.related ?? []) assert.ok(problem(id), `${p.id}: ${id}`)
  for (const l of LIGHTS) assert.ok(!l.fault || problem(l.fault), l.id)
  const leads = (to: string) => {
    const [page, id] = to.split('/')
    return to === '' || to === 'box' || (page === 'fix' && !!problem(id)) || (page === 'part' && Object.hasOwn(PARTS, id))
  }
  for (const ways of [...LIGHTS.map((l) => l.ways), ...PROBLEMS.flatMap((p) => p.checks).map((c) => c.ways ?? [])]) for (const [, to] of ways) assert.ok(leads(to), to)
  for (const [id, part] of Object.entries(PARTS)) for (const p of part.problems) assert.ok(problem(p), `${id}: ${p}`)
  for (const p of PROBLEMS) assert.equal(!!partOf(p.id), p.id !== 'other', `${p.id} has no part`)
  for (const p of PROBLEMS) if (p.id !== 'other' && !NAMED.includes(p.id)) for (const l of langs) assert.ok(PHRASES[p.id][l].length >= 4, `${p.id} ${l}`)
})

test('a check with a source has a quote, one without a source has none', () => {
  for (const p of PROBLEMS) for (const c of p.checks) assert.equal(!!c.source, !!c.quote, `${p.id}: ${c.do}`)
  assert.equal(proof({}), 'own')
  assert.equal(proof({ source: 'common' }), 'official')
  assert.equal(proof({ source: 'common', ours: true }), 'based')
  assert.equal(proof({ source: 'forumImu' }), 'forum')
})

test('a step that can erase a program says so, and hands go into a robot without power', () => {
  for (const { do: text, laptop, erases } of PROBLEMS.flatMap((p) => p.checks)) {
    if (/REV Hardware Client/.test(text) && /[Uu]pdate|Install/.test(text) && /app|hub.*software|software.*hubs|Control Hub/.test(text)) assert.ok(erases, text)
    if (erases) assert.ok(laptop, text)
  }
  for (const { do: text, off } of PROBLEMS.flatMap((p) => p.checks)) if (/by hand and look|wire caught|caught wire|metal pins|strap/.test(text)) assert.ok(off, text)
})

test('a word that a check explains is found in some check', () => {
  const all = PROBLEMS.flatMap((p) => p.checks).map((c) => `${c.do} ${c.why ?? ''}`)
  for (const w of WORDS) assert.ok(all.some((text) => w.in.test(text)), w.name)
  for (const [id, source] of Object.entries(SOURCES)) assert.ok(source.url.startsWith('https://'), id)
})

test('a translation keeps the {names}, the numbers and the code of the English text', () => {
  const marks = (text: string) => (text.replace(/(\d),(\d)/g, '$1.$2').match(/\{\w+\}|\w+\(\)|@\w+|\b[A-Z]{4,}(?:_[A-Z_]+)?\b|(?<![\d.])\d+(?:\.\d+)?/g) ?? []).sort().join(' ')
  for (const [lang, table] of Object.entries(TABLES)) for (const [en, other] of Object.entries(table)) assert.equal(marks(other), marks(en), `${lang}: ${en}`)
})

test('the page speaks the chosen language and fills in the values', () => {
  assert.equal(firstLang(['', 'fr-FR', 'kk-KZ', 'ru']), 'kk')
  assert.equal(firstLang(['', 'fr']), 'en')
  setLang('ru')
  assert.equal(t('Check {n} of {all}', { n: 2, all: 5 }), 'Проверка 2 из 5')
  assert.equal(tr('A sentence of another version'), 'A sentence of another version')
  setLang('en')
})

test('the AI finds the problem in every language, also with mistakes, and nothing for nonsense', () => {
  assert.equal(rank('servo jitters')[0].id, 'servo')
  assert.equal(rank('камера не подключаеться')[0].id, 'camera')
  assert.ok(rank('моторым айналмай тур').slice(0, 3).some((m) => m.id === 'one-motor'))
  assert.equal(rank('one wheel goes backward')[0].id, 'wrong-way')
  assert.deepEqual(rank('xyzzy'), [])
  assert.deepEqual(rank(''), [])
})

test('words about danger are caught before the AI, and ordinary faults are not danger', () => {
  const { hurt, fire, harmless } = json('../scripts/danger.json') as Record<'hurt' | 'fire' | 'harmless', string[]>
  for (const text of hurt) assert.equal(danger(text), 'hurt', text)
  for (const text of fire) assert.equal(danger(text), 'fire', text)
  const lights = ['огонёк горит синим', 'на хабе ничего не горит', 'light burns blue', 'сервомотор сгорел', 'fuse blew', 'the claw caught the game piece', 'they hit us and our robot turned off', 'көк шам жанып тұр', 'роботтың қолы кептеліп қалды', 'кодым тізімде жоқ, таппадым', 'static shock when the robot drives on the carpet']
  // In doubt the red page comes first: from there one tap leads to the usual checks.
  const inDoubt = ['рука застряла', 'I get a shock when I touch the robot']
  for (const text of ['got shocked from the charger', 'got a shock from the charger', 'рука попала в колесо']) assert.equal(danger(text), 'hurt', text)
  for (const text of ['battery is swolen', 'горелый запах', 'the robot is on fire', 'fire!']) assert.equal(danger(text), 'fire', text)
  for (const text of ['the fire button doesnt work', 'we press fire and nothing happens', 'кнопка fire не работает', 'нажимаю fire и ничего', 'we fire balls and they miss']) assert.equal(danger(text), undefined, text)
  for (const text of [...harmless, ...lights, ...NOT_ROBOTS, ...Object.values(PHRASES).flatMap((by) => langs.flatMap((l) => by[l]))]) if (!inDoubt.includes(text)) assert.equal(danger(text), undefined, text)
})

test('the danger words are written in the letters that plain() leaves', () => {
  const source = readFileSync(new URL('./danger.ts', import.meta.url), 'utf8').replace(/\/\/.*|\/\*\*.*?\*\//gs, '')
  assert.deepEqual(source.match(/[әғқңөұүһіёй]/g), null)
})

const repair = (id: string, date: string, more: Partial<Repair> = {}): Repair => ({ id, date, problem: 'servo', title: 'A servo does not move, shakes or gets hot', fix: 'New cable', note: 'claw', ...more })

test('words that name a fault lead to it, and ordinary sentences do not', () => {
  const named: Record<string, string[]> = {
    slips: ['the chain came off', 'belt slipping', 'string came off the linear slide pulley', 'слетела цепь', 'ремень проскальзывает', 'слетела нить лифта', 'шынжыр түсіп қалды', 'лифттің жібі шатасып қалды'],
    falls: ['lift falls down when power off', 'slides wont stay up', 'лифт падает когда выключаем', 'подъёмник сам опускается', 'лифт түсіп кетеді', 'қол орнында тұрмайды'],
    drifts: ['auto is different every run', 'pinpoint odometry drifts', 'автономка каждый раз едет по разному', 'одометрия врёт', 'автономды режим әр жолы басқа жерге барады'],
    'one-motor': ['the flywheel does not spin', 'маховик не крутится', 'один мотор иногда останавливается'],
    'no-motors': ['we press INIT but the robot does not move', 'нажали INIT, но ничего не происходит', 'после INIT робот не двигается', 'INIT басқаннан кейін робот қозғалмайды', 'the motor works in Test Hardware but not in TeleOp'],
    'brown-out': ['brownout', 'we keep browning out'],
    versions: ['Robot Controller and Driver Station versions do not match', 'приложение устарело', 'driver station app is obsolete'],
    servo: ['the stopper shakes', 'стопер дёргается', 'стопер дірілдейді'],
    leaks: ['the stopper lets balls through', 'стоппер не открывается', 'стопор не открывается', 'стопер ашылмайды', 'мяч проскакивает в шутер раньше времени'],
    jam: ['balls get stuck in the intake', 'мяч застрял', 'мячи не заходят в интейк', 'balls just bounce off the rollers', 'интейк не работает', 'доп тұрып қалды', 'интейк допты алмайды'],
    short: ['shooter is inconsistent', 'balls fall short', 'мяч недолетает', 'шутер каждый раз бросает по-разному', 'flywheel takes forever to spin up', 'шутер не стреляет', 'доп жетпей түседі', 'маховик баяу айналады', 'робот не попадает в улей', 'мяч летит влево', 'маховик не раскручивается'],
    static: ['ESD'],
    late: ['loop times are super slow'],
  }
  for (const [id, texts] of Object.entries(named)) for (const text of texts) assert.equal(byTerms(text)[0], id, text)
  for (const text of ['the claw shakes', 'a wheel turns backwards', 'the robot loses connection', 'camera does not see the balls', 'датчик не видит мяч', 'voltage drops when the shooter spins', 'клешня дёргается', 'робот теряет связь', 'лифт не поднимается', 'рука застряла', 'автономка не запускается', 'the arm is stuck', 'робот не едет прямо', 'robot moves as soon as we press INIT', 'the lift wont come down', 'лифт не опускается', 'error in the auto every time', 'auto does not start every time', 'the motor of the belt does not spin']) assert.deepEqual(byTerms(text), [], text)
})

test('the questions find every fault with the answers that fit it, and with no answers they still end', () => {
  for (const [, fits] of QUESTIONS.flatMap((q) => q.answers)) for (const id of Object.keys(fits)) assert.ok(problem(id) && id !== 'other', id)
  const talk = (words: string, answer: (q: (typeof QUESTIONS)[number]) => number | string) => {
    const path: string[] = []
    for (;;) {
      const now = ask(words, path)
      if (now.done) return { ...now, path }
      path.push(`${now.next!.id}.${answer(now.next!)}`)
      assert.ok(path.length <= MOST)
    }
  }
  for (const { id } of PROBLEMS) {
    if (id === 'other') continue
    const { possible, path } = talk('', (q) => {
      const fits = q.answers.map(([, f]) => f[id] ?? 0)
      return Math.max(...fits) ? fits.indexOf(Math.max(...fits)) : UNKNOWN
    })
    assert.equal(possible[0].id, id, path.join(' '))
  }
  assert.equal(talk('', () => UNKNOWN).path.length, MOST)
  // A fault whose checks have not helped does not come back, however sure the words are.
  const ids = PROBLEMS.map((p) => p.id).filter((id) => id !== 'other')
  for (const words of ['servo shakes', 'the robot stopped', 'не едет', '']) for (const id of ids) assert.ok(!ask(words, [`not.${id}`]).possible.some((x) => x.id === id), `${words}: ${id}`)
  assert.ok(ask('servo', ids.map((id) => `not.${id}`)).possible.length > 0, 'even when nothing is left the page has something to show')
})

test('motors that stop now and then: the site asks about the moment and names a cause (the test of a team)', () => {
  const said = ['во время матча моторы робота иногда перестают работать, хотя Driver Hub остаётся подключённым', 'матч кезінде моторлар кейде тоқтап қалады', 'the motors randomly stop for a few seconds during the match', 'робот иногда замирает на пару секунд']
  for (const words of said) assert.equal(byTerms(words)[0], 'cuts-out', words)
  for (const words of ['моторы не работают', 'one motor stops sometimes', 'левый мотор иногда останавливается', 'the robot does not stop', 'the servo sometimes stops']) assert.ok(!byTerms(words).includes('cuts-out'), words)
  const cause = (...path: string[]) => ask(said[0], path).possible[0].id
  assert.ok(['stopped', 'again', 'message', 'before'].includes(ask(said[0], []).next!.id))
  assert.equal(cause('again.0', 'message.0'), 'brown-out')
  assert.equal(cause('again.0', 'stopped.1', 'message.1'), 'expansion-hub')
  assert.equal(cause('again.0', 'message.5', 'stopped.0', 'before.1'), 'brown-out')
  assert.equal(cause('again.1'), 'gamepad')
  assert.equal(cause('again.2', 'message.3'), 'red-error')
  assert.equal(cause('stopped.2', 'again.3'), 'one-motor')
  assert.equal(cause('again.x', 'message.x', 'before.x', 'stopped.x'), 'cuts-out')
  assert.notEqual(cause('again.0', 'message.0', 'not.brown-out'), 'brown-out')
  for (const words of ['the robot stopped', 'why did our robot stop', 'робот остановился', 'робот останавливается после удара', 'лифт иногда останавливается']) assert.ok(ask(words, []).many && ask(words, []).possible.length > 4, words)
  for (const words of ['робот не останавливается', 'the robot does not stop', 'robot never stops']) assert.ok(!ask(words, []).many, words)
})

test('an imported log cannot bring broken or foreign data', () => {
  assert.throws(() => parseLog('{"a":1}'))
  assert.throws(() => parseLog('hello'))
  assert.throws(() => parseLog('[{"foo":1}]'))
  assert.deepEqual(parseLog('[]'), [])
  assert.deepEqual(parseLog(JSON.stringify([repair('1', '2026-12-28'), repair('2', 'yesterday')])).map((r) => r.id), ['1'])
  const good = repair('1', '2026-12-28')
  assert.deepEqual(parseLog(JSON.stringify([good, null, 5, { id: 1 }, { ...good, id: '2', note: undefined }, { ...good, id: '3', extra: 'x', minutes: 'long' }, { ...good, id: '4', minutes: 7 }])), [good, { ...good, id: '3' }, { ...good, id: '4', minutes: 7 }])
})

test('logs of two devices join without doubles, newest first', () => {
  assert.deepEqual(mergeLogs([repair('1', '2026-12-27')], [repair('1', '2026-12-27'), repair('2', '2026-12-28')]).map((r) => r.id), ['2', '1'])
})

test('strange entries of an opened history do no harm', () => {
  assert.deepEqual(mergeLogs([repair('1', '2026-12-27', { note: 'ours' })], [repair('1', '2026-12-27'), repair('2', '2026-12-28'), repair('2', '2026-12-28')]).map((r) => [r.id, r.note]), [['2', 'claw'], ['1', 'ours']])
  assert.deepEqual(health([1, 2, 3].map((d) => repair(String(d), `2030-01-0${d}`)), '2026-12-28').again, [], 'the clock of a device was wrong')
})

test('the log is searched by every word, in any order', () => {
  const log = [repair('1', '2026-12-27'), repair('2', '2026-12-28', { fix: 'Port 0' })]
  assert.deepEqual(findRepairs(log, 'CABLE claw').map((r) => r.id), ['1'])
  assert.equal(findRepairs(log, '').length, 2)
})

test('the history counts repairs of a part and warns about what keeps breaking', () => {
  const log = [repair('1', '2026-12-28', { minutes: 4 }), repair('2', '2026-12-20', { minutes: 8 }), repair('3', '2026-12-15'), repair('4', '2026-11-01', { problem: 'camera' }), repair('5', '2026-12-28', { problem: 'red-error', fix: '', minutes: 90 })]
  assert.deepEqual(health(log, '2026-12-28'), { counts: { servo: 3, camera: 1, program: 1 }, again: [['servo', 3]], fixed: 4, open: 1, minutes: 6, days: 14 })
  assert.deepEqual(health(log, '2027-01-05').again, [])
})

const at = (time: string, text: string) => `11-08 ${time}.000  2471  2855 ${text}`
const START = [at('15:00:01', 'V Robocol : received command: CMD_INIT_OP_MODE(7) TeleOp Drive'), at('15:00:05', 'V Robocol : received command: CMD_RUN_OP_MODE(8) TeleOp Drive')]

test('the log of a robot is cut into starts of programs, and every message becomes one event', () => {
  const log = [
    at('15:00:00', 'V LynxModule: received status: LynxGetModuleStatusResponse(status=0x02 alerts=0x00: Reset)'),
    START[0],
    ...START,
    at('15:00:20', 'W RobotCore: Expansion Hub 2 currently has a battery too low to run motors and servos.'),
    at('15:00:22', 'W RobotCore: Expansion Hub 2 currently has a battery too low to run motors and servos.'),
    at('15:00:30', 'D RobotCore: system telemetry: key=$System$Warning$ msg="Expansion Hub "Expansion Hub 2" is missing"'),
    at('15:00:40', 'E OpModeManager: User code threw an uncaught exception'),
    at('15:00:40', 'E OpModeManager: java.lang.IllegalArgumentException: Unable to find a hardware device with name "claw" and type DcMotor'),
    at('15:00:40', 'E OpModeManager: \tat org.firstinspires.ftc.teamcode.Drive.runOpMode(Drive.java:27)'),
    '--------- beginning of main',
    at('15:01:00', 'V Robocol : received command: CMD_INIT_OP_MODE(9) Auto Red'),
    at('15:01:30', 'I RobotCore: Attempting to switch to OpMode $Stop$Robot$'),
    at('15:01:40', 'W RobotCore: Control Hub is currently unresponsive.'),
    'not a line of the log',
  ].join('\n')
  const { runs, between } = readLog(log)
  assert.deepEqual(between.map((e) => e.kind), ['hub'], 'a reset while the robot starts is normal, and STOP ends the program')
  assert.deepEqual(runs.map((r) => [r.name, (r.end - r.init) / 1000, r.start && (r.start - r.init) / 1000]), [['TeleOp Drive', 39, 4], ['Auto Red', 30, undefined]])
  assert.deepEqual(runs[0].events.map((e) => [e.kind, e.name, e.times, e.where]), [['battery', 'Expansion Hub 2', 2, undefined], ['hub', 'Expansion Hub 2', 1, undefined], ['device', 'claw', 1, 'Drive.java:27'], ['restart', '', 1, undefined]])
  assert.deepEqual(readLog('hello'), { runs: [], between: [] })
})

test('the log reader knows the messages of the FTC software, old and new', () => {
  const warning = (text: string) => `D RobotCore: system telemetry: key=$System$Warning$ msg="${text}"`
  const lines: [Event['kind'] | undefined, string, ...string[]][] = [
    // Source of version 12.0.0: LynxModuleWarningManager, OpModeManagerImpl, EventLoopManager, I2cWarningManager and their texts.
    ['battery', 'Control Hub', 'W RobotCore: Control Hub currently has a battery too low to run motors and servos.'],
    ['battery', 'Expansion Hub 2', warning('Expansion Hub 2 reported that the battery is currently too low to run motors and servos. Check your wiring, battery, and power switch.')],
    ['reset', 'Expansion Hub 2', 'W HubPowerCycle: Expansion Hub 2 regained power after a complete power loss. A user OpMode was running, so unexpected behavior may occur.'],
    [undefined, '', 'W HubPowerCycle: Expansion Hub 2 regained power after a complete power loss. No user OpMode was running.'],
    ['hub', 'Expansion Hub 2', 'W RobotCore: Expansion Hub 2 is currently unresponsive.'],
    ['hub', 'Expansion Hub 2', warning('Expansion Hub 2 was missing at startup. Robot Restart required for hub operation.')],
    ['hub', 'Expansion Hub 2', warning('Expansion Hub 2 not currently responding to commands.')],
    ['sensor', 'imu', warning("Error communicating with I2C device(s)  'imu', 'color'. Check your wiring and configuration.")],
    ['camera', 'Webcam 1', warning('Unable to find webcam "Webcam 1" with serial number 412D2EA0.')],
    ['error', 'NullPointerException', 'E OpModeManager: User code threw an uncaught exception', 'E OpModeManager: java.lang.NullPointerException: Attempt to invoke virtual method'],
    ['stuck', 'loop', "E RobotCore: OpMode 'Drive' stuck in loop(). Restarting robot controller app."],
    ['link', 'TeleOp Drive', 'I EventLoopManager: Lost connection while running OpMode: TeleOp Drive'],
    ['pad', '1', 'V EventLoopManager: synthetic gamepad received: id=-2 user=ONE atRest=true'],
    ['device', 'ONE', 'D RobotCore: system telemetry: key=$System$Error$ msg="User code threw an uncaught exception: IllegalArgumentException - Unable to find a hardware device with the name "ONE""'],
    ['battery', 'Expansion Hub 2', warning('Expansion Hub 2 temporarily reported that the battery was too low to run motors and servos while an OpMode was running. Check your wiring, battery, and power switch.')],
    ['hub', 'Expansion Hub 2', warning('Expansion Hub 2 temporarily stopped responding to commands while an OpMode was running.')],
    // Older ones, from logs of teams.
    ['battery', '', 'V LynxModule: received status: LynxGetModuleStatusResponse(status=0x14 alerts=0x00: FailSafe|Battery)'],
    ['error', 'NullPointerException', 'D RobotCore: system telemetry: key=$System$Error$ msg="User code threw an uncaught exception: NullPointerException - Attempt to invoke"'],
    ['device', 'tilt', 'D RobotCore: system telemetry: key=$System$Error$ msg="User code threw an uncaught exception: IllegalArgumentException - Unable to find a hardware device with the name "tilt""'],
  ]
  for (const [kind, name, ...text] of lines) assert.deepEqual(readLog([...START, ...text.map((l) => at('15:00:20', l))].join('\n')).runs[0].events.map((e) => [e.kind, e.name]), kind ? [[kind, name]] : [], text[0])
})

test('a clock that is set back while a program runs puts no event before INIT', () => {
  const { runs } = readLog([...START, at('14:00:10', 'W RobotCore: Expansion Hub 2 is currently unresponsive.'), at('14:00:20', 'I RobotCore: Attempting to switch to OpMode $Stop$Robot$')].join('\n'))
  assert.ok(runs[0].end >= runs[0].init && runs[0].events[0].at >= runs[0].init)
})

test('a lost link does not blame a line of the program', () => {
  const log = [...START, at('15:00:20', 'I RobotCore: Lost connection while running op mode: TeleOp Drive'), at('15:00:20', 'E LynxI2cDeviceSynch: java.lang.InterruptedException'), at('15:00:20', 'E LynxI2cDeviceSynch: \tat org.firstinspires.ftc.teamcode.Drive.runOpMode(Drive.java:307)')]
  assert.deepEqual(readLog(log.join('\n')).runs[0].events.map((e) => [e.kind, e.where]), [['link', undefined]])
})

test('a second failure minutes later is an event of its own', () => {
  const low = 'W RobotCore: Expansion Hub 2 currently has a battery too low to run motors and servos.'
  const log = [...START, ...[20, 22, 24, 26].map((s) => at(`15:00:${s}`, low)), at('15:02:20', low)].join('\n')
  assert.deepEqual(readLog(log).runs[0].events.map((e) => [new Date(e.at).toISOString().slice(11, 19), e.times]), [['15:00:20', 4], ['15:02:20', 1]])
})

test('the picture of an event does not say more than the log', () => {
  for (const kind of Object.keys(KINDS) as Event['kind'][]) for (const name of ['', 'Control Hub', 'Expansion Hub 2']) {
    const { act, open } = shows({ kind, name })
    assert.ok(Object.hasOwn(MOVES, act) && problem(open), `${kind} ${name}`)
  }
  assert.equal(shows({ kind: 'battery', name: '' }).act, 'low', 'no light, because it is not known which hub it was')
  assert.equal(shows({ kind: 'crash', name: '' }).act, 'restart', 'the app starts again, the power was never gone')
  const read = readLog([...START, at('15:00:20', 'I EventLoopManager: Lost connection while running OpMode: TeleOp Drive')].join('\n'))
  opened.log = { file: 'x', example: false, ...read }
  assert.ok(inLog('drops-out'))
  opened.log = { file: 'x', example: true, ...read }
  assert.ok(!inLog('drops-out'), 'our own example says nothing about the robot of the reader')
  opened.log = undefined
})

test('every problem has a move of the robot, which is short and ends where it began or stays', () => {
  for (const p of PROBLEMS) assert.equal(Object.hasOwn(MOVES, p.id), p.id !== 'other', p.id)
  for (const [name, move] of Object.entries(MOVES)) {
    assert.ok(['boot', 'fixed', 'restart', 'reset', 'lost-hub', 'low', 'low-expansion', 'off'].includes(name) || problem(name), name)
    assert.ok((move.begins ?? 0) < move.for, name)
    assert.ok(move.for <= 5, `${name}: what moves by itself for longer needs a button to stop it`)
    for (let s = 0; s <= move.for; s += 0.05) for (const [key, value] of Object.entries(move.at(s))) assert.ok(Number.isFinite(value), `${name} ${key} at ${s}`)
    if (move.stays) continue
    for (const [key, value] of Object.entries(move.at(move.for))) if (key !== 'charge' && key !== 'wave') assert.ok(Math.abs(Math.sin((value - REST[key as keyof typeof REST]) / 2)) < 0.06, `${name}: ${key} ends at ${value}`)
  }
})

test('a ball does not jump on its way, and the balls do not touch each other', () => {
  const far = (a: number[], b: number[]) => Math.hypot(...a.map((v, i) => v - b[i]))
  for (const weak of [0, 1])
    for (let way = 0; way < 3; way += 0.01) {
      const [[a, sizeA], [b, sizeB]] = [ballAt(way, weak), ballAt(way + 0.01, weak)]
      assert.ok(far(a, b) < 3.2 || !sizeA || !sizeB, `${weak} ${way}: ${far(a, b)}`)
      if (way < 1) assert.ok(far(a, ballAt(way + 2, weak)[0]) > 7, `${weak} ${way}: ${far(a, ballAt(way + 2, weak)[0])}`)
      if (way < 2) assert.ok(far(a, ballAt(way + 1, weak)[0]) > 7, `${weak} ${way}: ${far(a, ballAt(way + 1, weak)[0])}`)
    }
  assert.equal(skeleton(REST, [0, 0, 0, 0, 0, 0]).length, JOINTS)
})

test('flywheel and rollers turn the way that the ball goes', () => {
  const joints = skeleton(REST, [0, 0, 0, 0, 0.1, 0.1])
  const moved = (joint: number, [x, y, z]: number[]) => [0, 1, 2].map((r) => joints[joint][r] * x + joints[joint][4 + r] * y + joints[joint][8 + r] * z + joints[joint][12 + r] - [x, y, z][r])
  // Under the flywheel and under the lower roller it goes into the robot, behind the upper roller it goes up.
  assert.ok(moved(5, [0, 15.9, 5])[2] < -0.1)
  assert.ok(moved(6, [0, 6.5, 21.9])[2] < -0.1)
  assert.ok(moved(26, [0, 14.1, 15])[1] > 0.1)
})

test('a word that stands in a check is found, in every language and with other endings', () => {
  const ids = (words: string) => findChecks(words).map((c) => c.problem.id)
  assert.ok(ids('mecanum').includes('wrong-way') && ids('ferrite').includes('static') && ids('REV Hardware Client').length >= 4)
  setLang('ru')
  assert.ok(ids('предохранителя').includes('no-power'), 'the ending is another one')
  setLang('en')
  assert.deepEqual(ids('xyzzy'), [])
  assert.deepEqual(ids('a'), [])
  assert.ok(findChecks('fuse')[0].problem.checks[findChecks('fuse')[0].step - 1].do.includes('fuse'), 'the step is the one with the word')
})

test('a date can be read in every language', () => {
  setLang('kk')
  assert.equal(showDate('2026-12-28'), '28.12.2026')
  setLang('en')
  assert.equal(showDate('2026-12-28'), '28 Dec 2026')
})

test('the AI does not name a harmless light unless it is sure', () => {
  assert.ok(!rank('Control Hub Crashing').some((m) => /yellow|magenta|green/.test(m.id)))
  assert.equal(rank('the light blinks yellow')[0].id, 'light/blink-yellow')
})

test('a log that repeats its lines after a restart does not count them twice', () => {
  const lines = ['04-03 20:10:52.742 13556 13671 V Robocol : received command: CMD_INIT_OP_MODE(10282) TeleOp', '04-03 20:11:02.742 13556 13671 W RobotCore: Control Hub currently has a battery too low to run motors and servos.']
  const once = readLog(lines.join('\n')), twice = readLog([...lines, '--------- beginning of main', ...lines].join('\n'))
  const count = (log: ReturnType<typeof readLog>) => [log.runs.length, log.runs.flatMap((r) => r.events).filter((e) => e.kind !== 'restart').length]
  assert.deepEqual(count(once), [1, 1])
  assert.deepEqual(count(twice), count(once))
})

test('a history file with strange words cannot break the page', () => {
  setLang('ru')
  assert.equal(tr('constructor'), 'constructor')
  setLang('en')
})

test('the day of a repair is the local day', () => {
  assert.equal(today(new Date(2026, 11, 8, 0, 5)), '2026-12-08')
})

test('an answer that leads to one check leads to the right one', () => {
  const step = (to: string) => { const [, id, n] = to.split('/'); return problem(id)!.checks[+n - 1].do }
  for (const [to, words] of [['fix/no-motors/8', 'getPower()'], ['fix/servo/6', 'setPosition()'], ['fix/camera/4', 'in your code'], ['fix/imu/5', 'ConceptExploringIMUOrientation'], ['fix/cannot-connect/2', 'network'], ['fix/versions/2', 'Driver Station app'], ['fix/versions/3', 'Robot Controller app']]) assert.ok(step(to).includes(words), to)
})

test('every lesson of the practice can be solved: its cause is a simple check of its problem that repairs something', () => {
  assert.equal(new Set(LESSONS.map((l) => l.problem)).size, LESSONS.length)
  for (const { problem: id, cause } of LESSONS) {
    const check = problem(id)?.checks.find((c) => c.do === cause)
    assert.ok(check && !check.note && !check.deep, `${id}: ${cause}`)
    assert.ok(Object.hasOwn(MOVES, id), `${id} is not seen on the robot`)
  }
})

test('the deeper checks come after the simple ones', () => {
  for (const p of PROBLEMS) {
    const first = p.checks.findIndex((c) => c.deep)
    if (first < 0) continue
    assert.ok(first > 0, `${p.id} has no simple check`)
    assert.ok(p.checks.slice(first).every((c) => c.deep), `${p.id}: a simple check stands behind a deep one`)
  }
})
