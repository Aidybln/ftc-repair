// Draws the robot. The light is already in its picture (scripts/robot_export.py), so the graphics card only has to paste it on: old phones manage too.
import { JOINTS, LAMPS, type Move, MOVES, PLACES, REST, skeleton } from './moves.ts'
import info from './robot/robot.json'
import bodyUrl from './robot/robot.bin?url'
import lightUrl from './robot/robot.webp?url'
import shadowUrl from './robot/shadow.webp?url'

export type PartId = keyof typeof info.parts
export const PART_IDS = info.order as PartId[]
/** The wires of the model: from which part to which part power or commands go. */
export const WIRES = info.wires as [PartId, PartId][]

type Point = readonly [number, number, number]
/** Where the robot stands on the page now, and who wants to know about it. */
type Stage = {
  box: HTMLElement
  /** Widths at the left and at the right that text covers, in CSS pixels. The robot stands in the middle of the rest. */
  covered: () => [left: number, right: number]
  /** The robot stands between the lines of the page, so its floor ends softly on all sides. */
  narrow: () => boolean
  pick?: (id: PartId | null) => void
  /** The part under the mouse. */
  hover?: (id: PartId | null) => void
  /** Gets the places of the points on the screen, in CSS pixels, for every picture, and whether the status light shines. Gives the line that joins a name with the panel at the right. */
  placed: (places: Record<string, [x: number, y: number]>, shines: boolean) => [x1: number, y1: number, x2: number, y2: number] | undefined
}

/** A move begins when this much of the picture is in view. */
const ENOUGH = 0.4
const wire = (from: PartId, to: PartId) => 32 + WIRES.findIndex(([a, b]) => a === from && b === to)
/** How far the current has run, in cm, when it comes to the wires that start at a part. */
const STARTS = WIRES.map(([from]) => ({ battery: 0, switch: 14, hub: 24, expansion: 60 })[from as string] ?? 9999)
/** The status lights of the two hubs, a little in front of them. */
const LED = [
  [3.4, 11.2, -6.9],
  [6.4, 21.7, -6.9],
] as const
/** Where the robot touches a wall: the corner of the frame that the viewer sees at the left. */
const CORNER = [-16.7, 5, 21.4] as const
/** Two colors of the screen of the Driver Hub: all is well, and an alarm. */
const [WELL, ALARM] = ['vec3(.13, .8, .42)', 'vec3(.95, .16, .12)']
const point = (p: Point) => `vec3(${p.map((v) => v.toFixed(2)).join(', ')})`

const VERTEX = `#version 300 es
in vec3 pos; in uvec2 id; in uint joint; in vec3 nor; in vec2 uv; uniform mat4 view, joints[${JOINTS}]; uniform vec3 eye; out vec2 t; out vec3 n, d, w; flat out uint part, bone; out float flow;
void main() {
  vec3 p = pos * ${info.limit}.; flow = float(id.y) / 2.5; part = id.x; bone = joint;
  w = (joints[joint] * vec4(p, 1)).xyz; if (part == ${wire('driver', 'hub')}u) w = mix(p, w, min(1., flow / 45.)); // Wi-Fi joins what the drivers hold with the robot.
  n = mat3(joints[joint]) * nor; gl_Position = view * vec4(w, 1); t = vec2(uv.x, 1. - uv.y); d = eye - w;
}`
const FRAGMENT = `#version 300 es
precision highp float; precision highp int; in vec2 t; in vec3 n, d, w; flat in uint part, bone; in float flow;
uniform sampler2D light; uniform vec3 ground, accent, lamps[2]; uniform uvec2 lit, bad; uniform int chosen, picking, under, narrow; uniform float time, power, wave, charge, link, spark, alarm, tap, screen, row, volt, words, goal, fault, text, busy[12], starts[${WIRES.length}]; uniform vec2 size; out vec4 o;
const vec3 LED[2] = vec3[2](${LED.map(point).join(', ')});
void main() {
  bool cable = part >= 32u, on = ((cable ? lit.y >> (part - 32u) : lit.x >> part) & 1u) == 1u, broken = ((bad.x >> bone | (cable ? 0u : bad.y >> part)) & 1u) == 1u;
  if (part == ${wire('driver', 'hub')}u && !(on && flow < link && fract(flow * .25 - time) < .55)) discard; // Wi-Fi shows only when it matters.
  if (picking == 1) { o = vec4(cable ? 0. : float(part + 1u) / 255., 0, 0, 1); return; }
  vec3 c = texture(light, t).rgb, m = normalize(n); float edge = pow(1. - abs(dot(m, normalize(d))), 3.);
  float front = wave - distance(w, LED[0]), awake = power * smoothstep(0., 9., front);
  if (chosen < 0 || on) c += edge * .16;
  if (chosen >= 0) {
    if (!on) c = mix(c, ground, .62);
    else if (int(part) == chosen) { c = mix(c, accent, .16 + edge * .7); awake = max(awake, .85); } // The part in question can be seen in a dark robot too.
    if (on && cable) c = mix(c, accent, smoothstep(.5, .95, fract(flow * .11 - time)) * .95);
  }
  if (int(part) == under) c = mix(c, vec3(1), .1 + edge * .6);
  if (broken) { c = mix(c, vec3(1., .16, .1), (.5 + edge * .4) * fault); awake = max(awake, .85 * fault); }
  c = c * mix(.1, 1., awake) + edge * .14 * (1. - awake); // In the dark only the outline stays.
  if (bone < 12u) c = mix(c, vec3(1), busy[bone]); // Wheels and rollers that turn, and sticks that are pushed.
  if (part == ${PART_IDS.indexOf('lift')}u && abs(w.y - 32.6) < .4) c = mix(c, ${WELL} * 1.2, goal);
  c += accent * exp(-abs(front - 3.) / 4.) * .75 * min(1., wave / 12.); // The first light that comes from the hub.
  for (int i = 0; i < 2; i++) { vec3 l = LED[i] - w; c += lamps[i] * (c + .1) * max(dot(m, normalize(l)), 0.) * mix(26., 7., awake) / (5. + dot(l, l)); }
  if (cable) { float run = charge - starts[part - 32u] - flow; if (run > 0.) c = mix(c, vec3(1., .84, .3), .95 * exp(-run / 12.)); }
  if (spark > 0.) c += vec3(.5, .7, 1.) * 1.6 * exp(-abs(spark - distance(w, ${point(CORNER)})) / 1.6);
  if (bone == 15u || bone == 18u) c = mix(c, ${ALARM}, alarm);
  if (bone == 18u) c = mix(c, vec3(1), tap * .85);
  if (bone == 19u || bone == 22u) c = mix(c, ${ALARM}, words);
  if (bone == 23u) c = mix(${ALARM}, c, row);
  if (bone == 21u) c = mix(${ALARM}, ${WELL}, smoothstep(.3, .6, volt));
  if (bone == 15u || (bone > 17u && bone < 24u)) c *= mix(.04, 1., screen);
  if (bone == 13u || bone == 14u) c = lamps[bone - 13u] * 1.15 + .1;
  vec2 at = gl_FragCoord.xy / size; // Nothing of the robot disturbs the text at the left, and no edge of the picture cuts it off hard.
  o = vec4(c, (text > 0. ? smoothstep(text - .03, text + .06, at.x) : 1.) * smoothstep(0., .08, 1. - at.y) * (narrow == 1 ? smoothstep(0., .08, at.y) : 1.));
}`
const FLOOR_VERTEX = `#version 300 es
in vec2 at; uniform mat4 view; out vec2 p; void main() { p = (at - .5) * 800.; gl_Position = view * vec4(p.x, 0, p.y, 1); }`
/** The floor of an FTC field: foam tiles of 61 cm that hold each other with teeth, and white tape. */
const FLOOR_FRAGMENT = `#version 300 es
precision highp float; in vec2 p; uniform sampler2D light; uniform vec3 ground, tile, accent; uniform vec4 field; uniform vec2 size; uniform float power, wave, text; uniform int narrow; out vec4 o;
float line(float away, float half_, float cm) { float px = max(half_ / cm, .5); return (1. - smoothstep(px - .5, px + .5, away)) * min(1., half_ / cm / .5); }
float seam(float across, float along) {
  float e = across + clamp(abs(fract(along / 5.) - .5) * 14. - 3.5, -1., 1.) * .9;
  return line(abs(fract(e / 61. + .5) - .5) * 61. / length(vec2(dFdx(e), dFdy(e))), .26, length(vec2(dFdx(across), dFdy(across))));
}
void main() {
  vec2 q = vec2(dot(p, field.zw), dot(p, vec2(-field.w, field.z))) + field.xy, cell = floor(q / 61.);
  float square = max(abs(q.x), abs(q.y)), cm = length(vec2(dFdx(square), dFdy(square)));
  vec3 c = tile * (.94 + .12 * fract(sin(dot(cell, vec2(12.9, 78.2))) * 43758.5));
  float free = text > 0. ? smoothstep(text, text + .3, gl_FragCoord.x / size.x) : 1.; // Nothing is drawn behind the text.
  c = mix(c, tile * .5, max(seam(q.x, q.y), seam(q.y, q.x)) * free);
  c = mix(c, mix(tile, vec3(1), .42), line(abs(square - 61.) / cm, 2.5, cm) * free);
  c *= 1. - .8 * texture(light, vec2(p.x + 60., p.y + 52.) / 120.).a;
  float front = wave - distance(vec3(p.x, 0, p.y), ${point(LED[0])}), awake = power * smoothstep(0., 12., front);
  c = mix(ground, c, awake) + accent * exp(-abs(front - 4.) / 5.) * .4 * min(1., wave / 12.);
  vec2 side = smoothstep(vec2(0), vec2(.16), min(gl_FragCoord.xy, size - gl_FragCoord.xy) / size);
  float pool = (1. - smoothstep(35., 190., length(p - vec2(0, 6)))) * smoothstep(0., .14, 1. - gl_FragCoord.y / size.y) * (narrow == 0 ? 1. : side.x * side.y);
  o = vec4(mix(ground, c, pool), 1);
}`

const get = async (url: string) => {
  const response = await fetch(url)
  if (!response.ok) throw new Error(`${response.status} ${url}`)
  return response
}
let files: Promise<[ArrayBuffer, Blob, Blob]> | undefined
export const loadRobot = () =>
  (files ??= Promise.all([get(bodyUrl).then((r) => r.arrayBuffer()), get(lightUrl).then((r) => r.blob()), get(shadowUrl).then((r) => r.blob())]).catch((error) => {
    files = undefined
    throw error
  }))

const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)

async function build(): Promise<Engine | null> {
  const canvas = document.createElement('canvas')
  canvas.ariaHidden = 'true'
  canvas.className = 'absolute inset-0 size-full touch-pan-y'
  const gl = canvas.getContext('webgl2', { antialias: true })
  if (!gl) return null
  const program = (vertex: string, fragment: string) => {
    const p = gl.createProgram()
    for (const [type, code] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
      const s = gl.createShader(type)!
      gl.shaderSource(s, code)
      gl.compileShader(s)
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) ?? 'shader')
      gl.attachShader(p, s)
    }
    gl.linkProgram(p)
    const known = new Map<string, WebGLUniformLocation | null>()
    return { p, at: (name: string) => known.get(name) ?? known.set(name, gl.getUniformLocation(p, name)).get(name)! }
  }
  const picture = async (file: Blob) => {
    const bitmap = await createImageBitmap(file, { premultiplyAlpha: 'none' })
    const texture = gl.createTexture()
    gl.bindTexture(gl.TEXTURE_2D, texture)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, bitmap)
    gl.generateMipmap(gl.TEXTURE_2D)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAX_LOD, 3) // Smaller copies mix neighbouring parts of the picture.
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR)
    for (const side of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, side, gl.CLAMP_TO_EDGE)
    return texture
  }
  const [data, ...pictures] = await loadRobot()
  const [light, shadow] = await Promise.all(pictures.map(picture))
  const [vertices, corners] = new Uint32Array(data, 0, 2)

  const main = program(VERTEX, FRAGMENT)
  const body = gl.createVertexArray()
  gl.bindVertexArray(body)
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, new Uint8Array(data, 8, vertices * 16), gl.STATIC_DRAW)
  for (const [name, size, type, offset] of [['pos', 3, gl.SHORT, 0], ['nor', 3, gl.BYTE, 8], ['uv', 2, gl.UNSIGNED_SHORT, 12]] as const) {
    const a = gl.getAttribLocation(main.p, name)
    gl.enableVertexAttribArray(a)
    gl.vertexAttribPointer(a, size, type, true, 16, offset)
  }
  for (const [name, size, offset] of [['id', 2, 6], ['joint', 1, 11]] as const) {
    const a = gl.getAttribLocation(main.p, name)
    gl.enableVertexAttribArray(a)
    gl.vertexAttribIPointer(a, size, gl.UNSIGNED_BYTE, 16, offset)
  }
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint8Array(data, 8 + vertices * 16), gl.STATIC_DRAW)

  const ground = program(FLOOR_VERTEX, FLOOR_FRAGMENT)
  const floor = gl.createVertexArray()
  gl.bindVertexArray(floor)
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW)
  gl.enableVertexAttribArray(gl.getAttribLocation(ground.p, 'at'))
  gl.vertexAttribPointer(gl.getAttribLocation(ground.p, 'at'), 2, gl.FLOAT, false, 0, 0)

  let stage: Stage | undefined
  let points: Record<string, Point> = {}
  let colors: Record<'ground' | 'floor' | 'go', number[]> | undefined
  const paint = () => {
    if (!colors) {
      const style = getComputedStyle(canvas)
      const color = (name: string) => rgb(style.getPropertyValue(`--color-${name}`).trim())
      colors = { ground: color('ground'), floor: color('floor'), go: color('go') }
    }
    return colors
  }
  const HOME = { turn: 0.62, tilt: 0.5, x: 0, y: 14, z: 7, zoom: 1 }
  const now = { ...HOME, left: 0, right: 0 }
  const want = { ...now }
  const speed = { turn: 0, tilt: 0, x: 0, y: 0, z: 0, zoom: 0, left: 0, right: 0 }
  const calm = matchMedia('(prefers-reduced-motion: reduce)')
  let chosen: PartId | null = null
  let close = 1
  let under: PartId | null = null
  let lit: [number, number] = [0, 0]
  let view = new Float32Array(16)
  let moved = 0
  let frame = 0
  let wake = 0
  let last = 0
  let width = 0
  let slow = 0
  /** The last picture has asked for this one. After a rest the time since then says nothing. */
  let running = false
  let sharp = 2
  /** The flow along the wires runs for 3 seconds after a choice: a picture that never rests empties the battery of a phone. */
  let flow = 0
  let flowUntil = 0
  const pose = { ...REST }
  const wheels = [0, 0, 0, 0, 0, 0]
  let bones = skeleton(pose, wheels)
  const field = { x: 0, z: 0, turn: 0 }
  let move: (Move & { name: string; s: number; turn?: number; done?: () => void }) | undefined
  let bad: [number, number] = [0, 0]
  /** How much of the picture can be seen. On a phone it often stands further down the page: then nothing is drawn, and a move waits for its viewer. */
  let seen = 1
  /** The status light in question, or that of a healthy hub. */
  let lamp: { color: string; blinks: boolean } | undefined

  function look() {
    const w = canvas.clientWidth - now.left - now.right
    const h = canvas.clientHeight
    const f = 1 / Math.tan(0.2)
    const distance = Math.max(33 * f * Math.min(1, h / w), 34 * f * (h / w > 1 ? 0.8 : 1), (36 * f * h) / w) / (now.zoom * (1 + 0.75 * pose.near))
    const [st, ct, sp, cp] = [Math.sin(now.turn), Math.cos(now.turn), Math.sin(now.tilt), Math.cos(now.tilt)]
    const back = [st * cp, sp, ct * cp]
    const right = [ct, 0, -st]
    const up = [-st * sp, cp, -ct * sp]
    const [x, y, z] = [now.x, now.y, now.z].map((v, i) => v + (info.parts.driver.at[i] - v) * 0.75 * pose.near)
    const eye = [x + back[0] * distance, y + back[1] * distance, z + back[2] * distance]
    const dot = (a: number[]) => -(a[0] * eye[0] + a[1] * eye[1] + a[2] * eye[2])
    const near = distance * 0.3
    const far = distance * 4
    const depth = (far + near) / (near - far)
    // Rows of the camera times the perspective, written out by columns.
    const row = [right.map((v) => (v * f * h) / w), up.map((v) => v * f), back.map((v) => v * depth), back.map((v) => -v)]
    const move = [(dot(right) * f * h) / w, dot(up) * f, dot(back) * depth + (2 * far * near) / (near - far), -dot(back)]
    view = new Float32Array([0, 1, 2].flatMap((c) => row.map((r) => r[c])).concat(move))
    const [scale, aside] = [w / canvas.clientWidth, (now.left - now.right) / canvas.clientWidth]
    for (let c = 0; c < 16; c += 4) view[c] = view[c] * scale + view[c + 3] * aside
    return eye
  }

  /** The colours of the lights on the Control Hub and on the Expansion Hub, and after how many milliseconds they change. */
  function shining(time: number): [string, string, number] {
    // A running move asks for every picture itself.
    if (move?.lamp) return [move.lamp(move.s), move.lamp(move.s), Infinity]
    const t = time % 5000
    const begun = (light?: Move['light']) => (light && move!.s >= (light.since ?? 0) ? light : undefined)
    const one = lamp ?? begun(move?.light)
    // In a robot without power or without its app both lights are alike.
    const two = begun(move?.light2) ?? (one && (!one.color || pose.power < 0.9) ? one : undefined)
    // A healthy Control Hub blinks blue once every 5 seconds, an Expansion Hub as often as its address says: twice.
    const color = (light: typeof one, blinks: number[]) =>
      light ? (light.blinks && !calm.matches && t % 1000 >= 500 ? '' : light.color) : !calm.matches && blinks.some((b) => t >= b && t < b + 180) ? 'blue' : 'green'
    const changes = one?.blinks || two?.blinks ? [500 - (t % 500)] : [180, 2500, 2680, 2900, 3080, 5000].map((c) => c - t).filter((left) => left > 0)
    return [color(one, [0]), color(two, [2500, 2900]), calm.matches ? Infinity : Math.min(...changes)]
  }

  function robot(eye: number[], picking: boolean, lights: string[]) {
    const [first, second] = lights.map((name, i) => (name ? rgb(LAMPS[name]) : [0, 0, 0]).map((v) => v * (i ? pose.led2 : pose.led)))
    gl!.useProgram(main.p)
    gl!.bindVertexArray(body)
    gl!.bindTexture(gl!.TEXTURE_2D, light)
    gl!.uniformMatrix4fv(main.at('view'), false, view)
    gl!.uniformMatrix4fv(main.at('joints[0]'), false, bones.flat())
    gl!.uniform3fv(main.at('eye'), eye)
    gl!.uniform3fv(main.at('ground'), paint().ground)
    gl!.uniform3fv(main.at('accent'), paint().go)
    gl!.uniform3fv(main.at('lamps[0]'), [...first, ...second])
    gl!.uniform1fv(main.at('starts[0]'), STARTS)
    gl!.uniform2uiv(main.at('lit'), lit)
    gl!.uniform1i(main.at('chosen'), chosen ? PART_IDS.indexOf(chosen) : -1)
    gl!.uniform1i(main.at('under'), under ? PART_IDS.indexOf(under) : -1)
    gl!.uniform2uiv(main.at('bad'), bad)
    gl!.uniform1i(main.at('narrow'), stage!.narrow() ? 1 : 0)
    gl!.uniform1i(main.at('picking'), picking ? 1 : 0)
    gl!.uniform1f(main.at('time'), calm.matches ? 0.2 : (flow / 1400) % 1000)
    gl!.uniform1f(main.at('text'), now.left / canvas.clientWidth)
    gl!.uniform2f(main.at('size'), canvas.width, canvas.height)
    const [turns, sticks] = [[pose.w1, pose.w2, pose.w3, pose.w4, pose.fly, pose.take], [Math.hypot(pose.lx, pose.ly), Math.hypot(pose.rx, pose.ry)]]
    gl!.uniform1fv(main.at('busy[0]'), [0, ...turns.map((v) => 0.2 * Math.min(1, Math.abs(v))), 0, 0, 0, ...sticks.map((v) => 0.85 * Math.min(1, v))])
    for (const name of ['power', 'wave', 'charge', 'link', 'spark', 'alarm', 'tap', 'screen', 'row', 'volt', 'words', 'goal', 'fault'] as const) gl!.uniform1f(main.at(name), pose[name])
    gl!.drawElements(gl!.TRIANGLES, corners, vertices < 65536 ? gl!.UNSIGNED_SHORT : gl!.UNSIGNED_INT, 0)
  }

  function draw(time: number) {
    frame = 0
    if (!stage || !canvas.isConnected) return
    const passed = running ? Math.min(100, Math.max(0, time - last)) / 1000 : 1 / 60
    flow += passed * 1000
    last = time
    let still = true
    ;[want.left, want.right] = stage.covered()
    // On a narrow screen nothing lies beside the robot. When the window changes, it must not swing.
    const jump = calm.matches || width !== canvas.clientWidth
    width = canvas.clientWidth
    for (const k of Object.keys(now) as (keyof typeof now)[]) {
      const left = want[k] - now[k]
      if (calm.matches || (jump && (k === 'left' || k === 'right'))) now[k] = want[k]
      else {
        // A spring that never swings past its goal. Large steps would break it.
        for (let rest = passed; rest > 0; rest -= 1 / 60) {
          const step = Math.min(rest, 1 / 60)
          speed[k] += ((want[k] - now[k]) * 60 - speed[k] * 15.5) * step
          now[k] += speed[k] * step
        }
        if (Math.abs(left) > 0.0005 || Math.abs(speed[k]) > 0.002) still = false
      }
    }
    if (move && move.s < move.for && seen >= ENOUGH) {
      move.s = Math.min(move.for, move.s + passed)
      still = false
    }
    if (move && move.s >= move.for && !move.stays) {
      const { done } = move
      move = undefined
      aim() // The story is over: now closer to the part in question.
      still = false
      done?.()
    }
    const goal: Partial<typeof REST> = move ? { fault: move.bad ? 1 : 0, ...move.at(move.s) } : {}
    for (const k of Object.keys(REST) as (keyof typeof REST)[]) {
      const to = goal[k] ?? REST[k]
      let left = to - pose[k]
      if (k === 'yaw') left = Math.atan2(Math.sin(left), Math.cos(left)) // The short way round.
      pose[k] += left * (PLACES.includes(k) ? 1 : 1 - Math.exp(-passed / 0.03))
      if (Math.abs(left) > 0.003 * Math.max(1, Math.abs(to))) still = false
      else pose[k] = to
    }
    ;[pose.w1, pose.w2, pose.w3, pose.w4, pose.fly, pose.take].forEach((turns, i) => (wheels[i] = (wheels[i] + turns * passed * 2 * Math.PI) % (2 * Math.PI)))
    bones = skeleton(pose, wheels)
    field.turn += pose.turn * passed
    const [cos, sin] = [Math.cos(field.turn), Math.sin(field.turn)]
    const [ahead, aside] = [Math.cos(field.turn + pose.yaw), Math.sin(field.turn + pose.yaw)]
    field.x += (ahead * pose.goX + aside * pose.goZ) * passed
    field.z += (ahead * pose.goZ - aside * pose.goX) * passed

    // An old phone that cannot keep up gets a coarser picture instead of a jerky one.
    if (running && passed > 0.04 && passed < 0.1) slow++
    if (slow > 25) sharp = 1
    const ratio = Math.min(devicePixelRatio, sharp)
    const [w, h] = [Math.round(canvas.clientWidth * ratio), Math.round(canvas.clientHeight * ratio)]
    if (canvas.width !== w || canvas.height !== h) [canvas.width, canvas.height] = [w, h]
    const eye = look()
    const [first, second, change] = shining(time)
    const line = stage.placed(
      Object.fromEntries(
        Object.entries(points).map(([name, [px, py, pz]]) => {
          // A point goes with what it lies on: what the drivers hold with nothing, the rest with the robot.
          const m = bones[name === 'driver' || name === 'gamepad' ? 17 : 0]
          const [x, y, z] = [0, 1, 2].map((r) => m[r] * px + m[4 + r] * py + m[8 + r] * pz + m[12 + r])
          const at = (r: number) => view[r] * x + view[4 + r] * y + view[8 + r] * z + view[12 + r]
          return [name, [((at(0) / at(3) + 1) / 2) * canvas.clientWidth, ((1 - at(1) / at(3)) / 2) * canvas.clientHeight]]
        }),
      ),
      !!first,
    )
    gl!.viewport(0, 0, w, h)
    const [red, green, blue] = paint().ground
    gl!.clearColor(red, green, blue, 1)
    gl!.clear(gl!.COLOR_BUFFER_BIT | gl!.DEPTH_BUFFER_BIT)
    gl!.enable(gl!.DEPTH_TEST)
    gl!.useProgram(ground.p)
    gl!.bindVertexArray(floor)
    gl!.bindTexture(gl!.TEXTURE_2D, shadow)
    gl!.uniformMatrix4fv(ground.at('view'), false, view)
    gl!.uniform3fv(ground.at('ground'), paint().ground)
    gl!.uniform3fv(ground.at('tile'), paint().floor)
    gl!.uniform3fv(ground.at('accent'), paint().go)
    gl!.uniform4f(ground.at('field'), field.x, field.z, cos, sin)
    gl!.uniform2f(ground.at('size'), w, h)
    gl!.uniform1f(ground.at('power'), pose.power)
    gl!.uniform1f(ground.at('wave'), pose.wave)
    gl!.uniform1f(ground.at('text'), now.left / canvas.clientWidth)
    gl!.uniform1i(ground.at('narrow'), stage.narrow() ? 1 : 0)
    gl!.depthMask(false)
    gl!.drawArrays(gl!.TRIANGLE_STRIP, 0, 4)
    gl!.depthMask(true)
    if (line) {
      // Drawn now, so that it passes behind the robot. If its two ends are not at the same height, it takes a step beside the panel.
      const [x1, y1, x2, y2] = line.map((v) => Math.round(v * ratio))
      const [thick, step] = [Math.round(2 * ratio), x2 - Math.round(24 * ratio)]
      gl!.enable(gl!.SCISSOR_TEST)
      gl!.clearColor(paint().go[0], paint().go[1], paint().go[2], 1)
      for (const [x, y, wide, high] of [[x1, y1, step - x1, thick], [step, Math.min(y1, y2), thick, Math.abs(y1 - y2) + thick], [step, y2, x2 - step, thick]]) {
        gl!.scissor(x, h - y - high, Math.max(0, wide), high)
        gl!.clear(gl!.COLOR_BUFFER_BIT)
      }
      gl!.disable(gl!.SCISSOR_TEST)
    }
    gl!.enable(gl!.BLEND)
    gl!.blendFuncSeparate(gl!.SRC_ALPHA, gl!.ONE_MINUS_SRC_ALPHA, gl!.ZERO, gl!.ONE)
    robot(eye, false, [first, second])
    gl!.disable(gl!.BLEND)
    clearTimeout(wake)
    running = !still || (!!chosen && !calm.matches && time < flowUntil)
    if (running) ask()
    else {
      slow = 0
      if (change < Infinity) wake = setTimeout(ask, change + 5)
    }
  }
  const ask = () => {
    if (!frame && seen && !document.hidden && canvas.isConnected) frame = requestAnimationFrame(draw)
  }

  /** The part under a finger. A finger is wide, so the nearest part within 14 pixels counts. */
  function partAt(x: number, y: number): PartId | null {
    const ratio = canvas.width / canvas.clientWidth
    const buffer = gl!.createFramebuffer()
    const [color, depth] = [gl!.createRenderbuffer(), gl!.createRenderbuffer()]
    gl!.bindFramebuffer(gl!.FRAMEBUFFER, buffer)
    for (const [b, format, slot] of [[color, gl!.RGBA8, gl!.COLOR_ATTACHMENT0], [depth, gl!.DEPTH_COMPONENT16, gl!.DEPTH_ATTACHMENT]] as const) {
      gl!.bindRenderbuffer(gl!.RENDERBUFFER, b)
      gl!.renderbufferStorage(gl!.RENDERBUFFER, format, canvas.width, canvas.height)
      gl!.framebufferRenderbuffer(gl!.FRAMEBUFFER, slot, gl!.RENDERBUFFER, b)
    }
    gl!.clearColor(0, 0, 0, 0)
    gl!.clear(gl!.COLOR_BUFFER_BIT | gl!.DEPTH_BUFFER_BIT)
    robot(look(), true, ['', ''])
    const reach = Math.round(14 * ratio)
    const side = reach * 2 + 1
    const pixels = new Uint8Array(side * side * 4)
    gl!.readPixels(Math.round(x * ratio) - reach, Math.round(canvas.height - y * ratio) - reach, side, side, gl!.RGBA, gl!.UNSIGNED_BYTE, pixels)
    gl!.bindFramebuffer(gl!.FRAMEBUFFER, null)
    gl!.deleteFramebuffer(buffer)
    gl!.deleteRenderbuffer(color)
    gl!.deleteRenderbuffer(depth)
    let best: PartId | null = null
    let nearest = reach * reach
    for (let i = 0; i < side * side; i++) {
      const part = PART_IDS[pixels[i * 4] - 1]
      if (!part) continue
      // The frame is everywhere, so it counts only right under the finger.
      const away = ((i % side) - reach) ** 2 + (Math.floor(i / side) - reach) ** 2 + (part === 'frame' ? reach * reach * 0.9 : 0)
      if (away < nearest) [nearest, best] = [away, part]
    }
    return best
  }
  const over = (id: PartId | null) => {
    if (id === under) return
    under = id
    stage?.hover?.(id)
    ask()
  }

  const down = new Map<number, { x: number; y: number; from: [number, number]; turns: boolean }>()
  const listen = <K extends keyof HTMLElementEventMap>(type: K, act: (e: HTMLElementEventMap[K]) => void) => canvas.addEventListener(type, act, { passive: true })
  listen('pointerdown', (e) => {
    down.set(e.pointerId, { x: e.clientX, y: e.clientY, from: [e.clientX, e.clientY], turns: false })
    canvas.setPointerCapture(e.pointerId)
  })
  listen('pointermove', (e) => {
    const p = down.get(e.pointerId)
    if (!p) {
      if (stage?.pick && e.pointerType === 'mouse' && performance.now() - moved > 60) {
        moved = performance.now()
        const box = canvas.getBoundingClientRect()
        over(partAt(e.clientX - box.left, e.clientY - box.top))
        canvas.style.cursor = under ? 'pointer' : 'grab'
      }
      return
    }
    const [dx, dy] = [e.clientX - p.x, e.clientY - p.y]
    // A finger trembles: up to 10 pixels from where it came down it is still a tap.
    p.turns ||= Math.hypot(e.clientX - p.from[0], e.clientY - p.from[1]) > 10
    if (p.turns) {
      want.turn -= dx * 0.008
      if (e.pointerType === 'mouse') want.tilt = Math.min(1.25, Math.max(0.12, want.tilt + dy * 0.006))
      now.turn = want.turn
      speed.turn = 0
      ask()
    }
    p.x = e.clientX
    p.y = e.clientY
  })
  listen('pointerup', (e) => {
    const p = down.get(e.pointerId)
    down.delete(e.pointerId)
    if (!p || p.turns) return
    const box = canvas.getBoundingClientRect()
    stage?.pick?.(partAt(e.clientX - box.left, e.clientY - box.top))
  })
  listen('pointercancel', (e) => down.delete(e.pointerId))
  listen('pointerleave', () => over(null))
  new ResizeObserver(ask).observe(canvas)
  // The answers of a check cover the lowest 72 pixels of a phone.
  const watch = new IntersectionObserver(
    (all) => {
      seen = all.at(-1)!.intersectionRatio
      ask()
    },
    { threshold: [0, ENOUGH], rootMargin: '0px 0px -72px' },
  )
  document.addEventListener('visibilitychange', ask)
  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault() // Without this the browser never gives the picture back.
    engine = null
    made = new Promise((again) => canvas.addEventListener('webglcontextrestored', () => again(build()), { once: true }))
    canvas.dispatchEvent(new Event('lost'))
    // This robot is gone: the next one brings its own canvas.
    stage = undefined
    clearTimeout(wake)
    canvas.remove()
  })

  /** Where the camera looks: at the part in question, or at everything while the robot tells a story. */
  function aim() {
    const at = chosen && (!move || move.close) ? info.parts[chosen].at : undefined
    const nearer = (home: number, i: number) => home + (at ? (at[i] - home) * 0.45 : 0)
    Object.assign(want, { x: nearer(HOME.x, 0), y: nearer(HOME.y, 1), z: nearer(HOME.z, 2), zoom: at ? close : 1 })
  }

  function begin(name: string | undefined, from: number, turn?: number, done?: () => void) {
    const next = name ? MOVES[name] : undefined
    const goes = next && (next.stays || from < next.for)
    move = goes ? { ...next, name: name!, s: Math.min(from, next.for), turn, done } : undefined
    if (next?.bad) {
      const bits = (all: number[]) => all.reduce((sum, n) => sum | (1 << n), 0) >>> 0
      bad = [bits(next.bad.filter((b) => typeof b === 'number')), bits(next.bad.filter((b) => typeof b === 'string').map((b) => PART_IDS.indexOf(b)))]
    }
    // The robot is dark before it is turned on: that must not fade in.
    if (name === 'boot' && !from) Object.assign(pose, next!.at(0))
    aim()
    ask()
    if (next && !goes) done?.()
  }

  return (engine = {
    canvas,
    /** Puts the robot on another page. It keeps its pose and flies to its new place. */
    enter(next: Stage, named: Record<string, Point>) {
      stage = next
      points = named
      colors = undefined // The page may have other colours.
      under = null
      canvas.style.cursor = ''
      next.box.prepend(canvas)
      seen = 1 // Until the browser has looked.
      watch.unobserve(canvas)
      watch.observe(canvas)
      ask()
    },
    /** Lights a part with everything that is joined to it, and comes closer. null shows the whole robot. */
    show(part: PartId | null, joined: PartId[] = [], closer = 1.35) {
      chosen = part
      close = closer
      flowUntil = performance.now() + 3000
      const inside = new Set(part ? [part, ...joined] : [])
      lit = [PART_IDS.reduce((bits, p, i) => bits | (inside.has(p) ? 1 << i : 0), 0) >>> 0, WIRES.reduce((bits, [a, b], i) => bits | (inside.has(a) && inside.has(b) ? 1 << i : 0), 0) >>> 0]
      aim()
      ask()
    },
    /** Lets the robot show a problem or another move by its name. No name: it rests. `from`: after how many seconds of the move to begin, Infinity for only how it looks afterwards. `turn`: the same move with another one begins again. */
    play(name?: string, from = 0, turn?: number, done?: () => void) {
      // The robot goes on from one page to the next. Who asked for less motion sees only how it ends.
      if (name === move?.name && turn === move?.turn) return
      // The moves are made to be seen from the front. Who has turned the robot around on another page would see nothing.
      if (name) Object.assign(want, { turn: HOME.turn + 2 * Math.PI * Math.round((want.turn - HOME.turn) / (2 * Math.PI)), tilt: HOME.tilt })
      begin(name, calm.matches ? Infinity : from, turn, done)
    },
    /** The reader wants to see it, so it moves in any case. */
    again: (name: string) => begin(name, 0),
    shine(next?: { color: string; blinks: boolean }) {
      lamp = next
      ask()
    },
    point: over,
    lamp() {
      const at = (r: number) => view[r] * LED[0][0] + view[4 + r] * LED[0][1] + view[8 + r] * LED[0][2] + view[12 + r]
      const box = canvas.getBoundingClientRect()
      return [box.left + ((at(0) / at(3) + 1) / 2) * box.width, box.top + ((1 - at(1) / at(3)) / 2) * box.height]
    },
  })
}

export type Engine = {
  canvas: HTMLCanvasElement
  enter: (next: Stage, named: Record<string, Point>) => void
  show: (part: PartId | null, joined?: PartId[], closer?: number) => void
  play: (name?: string, from?: number, turn?: number, done?: () => void) => void
  again: (name: string) => void
  shine: (next?: { color: string; blinks: boolean }) => void
  point: (id: PartId | null) => void
  /** Where the status light is in the window, in CSS pixels. */
  lamp: () => [x: number, y: number]
}
/** One robot for all pages: it does not have to be built again, and does not blink when the page changes. */
let made: Promise<Engine | null> | undefined
let engine: Engine | null = null
export const readyRobot = () => engine
export const theRobot = () => (made ??= build().catch((error) => {
  made = undefined
  throw error
}))
