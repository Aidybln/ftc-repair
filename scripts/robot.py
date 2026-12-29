"""Builds the robot of the site in Blender 4.5. Sizes are in centimetres and close to those of the parts that teams buy.
Every object carries the name of its part. A wire carries the two parts it joins and a coordinate along its length, so that the site can show what flows where.
Run it in Blender, then scripts/robot_export.py."""
import bpy, bmesh, math
from mathutils import Vector, Matrix

for o in list(bpy.data.objects): bpy.data.objects.remove(o, do_unlink=True)
for block in (bpy.data.meshes, bpy.data.curves, bpy.data.materials, bpy.data.lights, bpy.data.cameras):
    for x in list(block): block.remove(x)

COLORS = dict(alu="#b4bbc6", dark="#3a3e45", black="#1a1c1f", body="#2b2e33", white="#f2f3f5", grey="#8b9099", green="#12b35a", yellow="#ffc21a", red="#e0342b", blue="#2563eb", navy="#1b2a52", rubber="#24262a", hole="#3d424a", lens="#0e1a33", orange="#ff7a1a", screen="#0f172a", pcb="#6b3fd4")
def mat(name):
    if name in bpy.data.materials: return bpy.data.materials[name]
    m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes["Principled BSDF"]; h = COLORS[name.split("_")[0]].lstrip("#")
    lin = [(c / 12.92 if c <= .04045 else ((c + .055) / 1.055) ** 2.4) for c in (int(h[i:i + 2], 16) / 255 for i in (0, 2, 4))]
    b.inputs["Base Color"].default_value = (*lin, 1); b.inputs["Roughness"].default_value = .55; m.diffuse_color = (*lin, 1)
    if name.endswith("_lit"): b.inputs["Emission Color"].default_value = (*lin, 1); b.inputs["Emission Strength"].default_value = 2.2
    return m

def put(part, bm, m, loc=(0, 0, 0), rot=(0, 0, 0), smooth=35):
    me = bpy.data.meshes.new(part); bm.to_mesh(me); bm.free(); o = bpy.data.objects.new(part, me); bpy.context.scene.collection.objects.link(o)
    o.location = loc; o.rotation_euler = [math.radians(a) for a in rot]; o["part"] = part; me.materials.append(mat(m))
    for p in me.polygons: p.use_smooth = True
    me.set_sharp_from_angle(angle=math.radians(smooth)); return o

def box(part, size, loc, m, bevel=.12, rot=(0, 0, 0), seg=2):
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1, matrix=Matrix.Diagonal((*size, 1)))
    if bevel: bmesh.ops.bevel(bm, geom=bm.edges[:], offset=min(bevel, min(size) * .45), segments=seg, affect="EDGES", profile=.6)
    return put(part, bm, m, loc, rot)

def joint(n, *made):
    """What the site can move. 1-4 wheels (front left, front right, rear left, rear right as seen from the front), 5 flywheel of the shooter, 6 lower roller of the intake, 7 arm of the stopper, 8 the ball at the stopper, 9 carriage of the lift, 10 and 11 sticks, 12 camera, 16 main switch, 17 what the drivers hold. 13 and 14 are the lights of the hubs. The screen of the Driver Hub: 15 its title, 18 the round button, 22 the first two lines of text, 19 the last line, 23 a frame around its place that cannot be seen at rest, 21 the bar of the voltage, 20 all the rest. These change their colour, and 19 and 21 their length. 24 the ball in the intake, 25 the ball in front of the robot, 26 upper roller of the intake."""
    for o in made: o["joint"] = n
    return made[0]

AX = {"X": (0, 90, 0), "Y": (90, 0, 0), "Z": (0, 0, 0)}
def cyl(part, r, h, loc, m, axis="Z", seg=24, bevel=.08, r2=None):
    bm = bmesh.new(); bmesh.ops.create_cone(bm, cap_ends=True, segments=seg, radius1=r, radius2=r if r2 is None else r2, depth=h)
    if bevel: bmesh.ops.bevel(bm, geom=[e for e in bm.edges if abs(e.verts[0].co.z - e.verts[1].co.z) < 1e-4], offset=min(bevel, h * .4), segments=1, affect="EDGES")
    return put(part, bm, m, loc, AX[axis])

def disc(part, r, loc, m, axis, seg=10):
    bm = bmesh.new(); bmesh.ops.create_circle(bm, cap_ends=True, segments=seg, radius=r); return put(part, bm, m, loc, {"X": (0, 90, 0), "-X": (0, -90, 0), "Y": (-90, 0, 0), "-Y": (90, 0, 0), "Z": (0, 0, 0)}[axis])

def plate(part, outline, thick, loc, m, rot=(0, 0, 0), bevel=.08):
    bm = bmesh.new(); f = bm.faces.new([bm.verts.new((x, y, 0)) for x, y in outline]); top = bmesh.ops.extrude_face_region(bm, geom=[f])["geom"]
    bmesh.ops.translate(bm, verts=[v for v in top if isinstance(v, bmesh.types.BMVert)], vec=(0, 0, thick)); bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    if bevel: bmesh.ops.bevel(bm, geom=bm.edges[:], offset=bevel, segments=1, affect="EDGES")
    return put(part, bm, m, loc, rot)

def text(part, s, size, loc, m, rot=(0, 0, 0), bold=0):
    c = bpy.data.curves.new("t", "FONT"); c.body = s; c.size = size; c.offset = bold
    if bold: c.font = bpy.data.fonts.load(bpy.utils.system_resource("DATAFILES", path="fonts") + "/Inter.woff2", check_existing=True)
    c.align_x = "CENTER"; c.align_y = "CENTER"; c.resolution_u = 2
    o = bpy.data.objects.new("t", c); bpy.context.scene.collection.objects.link(o); me = bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get())); bpy.data.objects.remove(o)
    bm = bmesh.new(); bm.from_mesh(me); bpy.data.meshes.remove(me); return put(part, bm, m, loc, rot)

def wire(a, b, pts, m, r=.17, gap=0, part="wire"):
    """A tube along a smooth curve through the points. gap: how far a pair of wires stands apart."""
    P = [Vector(p) for p in pts]; P = [P[0] * 2 - P[1]] + P + [P[-1] * 2 - P[-2]]; path = []
    for i in range(1, len(P) - 2):
        n = max(3, round((P[i + 1] - P[i]).length / 1.1))
        for k in range(n + (i == len(P) - 3)):
            t = k / n; p0, p1, p2, p3 = P[i - 1:i + 3]; path.append(.5 * ((2 * p1) + (p2 - p0) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (3 * p1 - p0 - 3 * p2 + p3) * t ** 3))
    for side, name in ((gap, m),) if not gap else ((gap, m), (-gap, "black")):
        bm = bmesh.new(); flow = bm.verts.layers.float.new("flow"); rings = []; run = 0; up = Vector((0, 0, 1))
        for i, p in enumerate(path):
            d = (path[min(i + 1, len(path) - 1)] - path[max(i - 1, 0)]).normalized(); x = d.cross(up); x = x.normalized() if x.length > .05 else (rings and x_old or Vector((1, 0, 0))); x = -x if rings and x.dot(x_old) < 0 else x; x_old = x; y = d.cross(x); run += (p - path[i - 1]).length if i else 0; ring = []
            for k in range(6): v = bm.verts.new(p + x * side + (x * math.cos(k * math.pi / 3) + y * math.sin(k * math.pi / 3)) * r); v[flow] = run; ring.append(v)
            rings.append(ring)
        for r1, r2 in zip(rings, rings[1:]):
            for k in range(6): bm.faces.new((r1[k], r1[(k + 1) % 6], r2[(k + 1) % 6], r2[k]))
        for ring in (rings[0][::-1], rings[-1]): bm.faces.new(ring)
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces); o = put(part, bm, name, smooth=80); o["from"], o["to"], o["length"] = a, b, run

# ---- Frame: channels with the hole pattern, belly plate, deck
def channel(size, loc, along, faces):
    box("frame", size, loc, "alu", .18); n = round(size["XYZ".index(along)] / 2.4)
    for axis, off in faces:
        for i in range(n):
            t = (i - (n - 1) / 2) * 2.4; c = Vector(loc) + Vector([t if a == along else 0 for a in "XYZ"]); k = "XYZ".index(axis.lstrip("-")); c[k] += off; u, v = [Vector([float(a == b) for a in "XYZ"]) for b in "XYZ" if b != axis.lstrip("-")]
            disc("frame", .68, c, "hole", axis, 12)
            for su, sv in ((1, 1), (-1, 1), (1, -1), (-1, -1)): disc("frame", .2, c + u * su * .8 * (1 if size["XYZ".index("XYZ"[[float(x) for x in u].index(1.0)])] > 3 else .8) + v * sv * .8, "hole", axis, 6)
for s in (-1, 1):
    channel((4.6, 43, 4.6), (s * 14.4, 0, 4.9), "Y", [("Z", 2.31), ("X" if s > 0 else "-X", s * 2.31)])
channel((24, 4.4, 4.6), (0, 19.2, 4.9), "X", [("Z", 2.31), ("Y", 2.21)])  # The front is open for the intake.
box("frame", (24, 29.2, .3), (0, 2.3, 2.75), "dark", .05)
box("frame", (24.2, 16.2, .35), (0, .4, 8.35), "dark", .08)
for x in (-11, 11):
    for y in (-6.6, 7.4): cyl("frame", .45, 5.3, (x, y, 5.5), "alu", seg=12, bevel=0)
for s in (-1, 1):  # Team signs, rules R401 to R403: 18.4 x 7.1 cm, one colour, white digits 5.7 cm tall
    box("frame", (.3, 18.4, 7.1), (s * 16.9, 0, 5.3), "red", .05); o = text("frame", "00000", 7, (s * 17.07, 0, 5.3), "white", (90, 0, s * 90), .1)
    lo, hi = ([f(v.co[k] for v in o.data.vertices) for k in (0, 1)] for f in (min, max)); o.data.transform(Matrix.Diagonal((16.6 / (hi[0] - lo[0]), 5.7 / (hi[1] - lo[1]), 1, 1)) @ Matrix.Translation((-(lo[0] + hi[0]) / 2, -(lo[1] + hi[1]) / 2, 0)))
    for z in (14.6, 22.6): box("frame", (.3, 2.4, 1.6), (s * 9.2, 10.7, z), "alu", .05)

# ---- Wheels and drive motors
MOTOR = {-1: -3.4, 1: 14.5}
def roller():
    bm = bmesh.new(); rings = []
    for t in (-1, -.55, 0, .55, 1):
        r = .98 * math.sqrt(1 - .42 * t * t); rings.append([bm.verts.new((r * math.cos(k * math.pi / 4), r * math.sin(k * math.pi / 4), t * 2.15)) for k in range(8)])
    for a, b in zip(rings, rings[1:]):
        for k in range(8): bm.faces.new((a[k], a[(k + 1) % 8], b[(k + 1) % 8], b[k]))
    bm.faces.new(rings[0][::-1]); bm.faces.new(rings[-1]); return bm
for sx in (-1, 1):
    for sy in (-1, 1):
        c = Vector((sx * 19.4, sy * 14.5, 4.85)); hand = sx * sy; J = 1 + (sx > 0) + 2 * (sy > 0)  # the rollers on top form an X, seen from above
        for i in range(10):
            a = i * math.pi / 5; o = put("motor", roller(), "rubber", smooth=60); joint(J, o); o.matrix_world = Matrix.Translation(c) @ Matrix.Rotation(a, 4, "X") @ Matrix.Translation((0, 0, 3.86)) @ Matrix.Rotation(math.radians(45 * hand), 4, "Z") @ Matrix.Rotation(math.pi / 2, 4, "Y")
        for side in (-1, 1):
            joint(J, cyl("motor", 3.35, .28, c + Vector((side * 1.72, 0, 0)), "alu", "X", 30))
            for i in range(5): a = i * math.tau / 5 + .3; joint(J, disc("motor", .62, c + Vector((side * 1.87, 2.05 * math.cos(a), 2.05 * math.sin(a))), "hole", "X" if side > 0 else "-X", 10))
        joint(J, cyl("motor", 1.15, 4.3, c, "dark", "X", 16), cyl("motor", .45, .5, c + Vector((sx * 2.2, 0, 0)), "white", "X", 8))
        cyl("motor", .4, 5.6, (sx * 14.6, sy * 14.5, 4.85), "alu", "X", 8)
        # The front motors sit further back and drive their wheels with a belt inside the channel: the intake needs their place.
        for x, r, h, m in ((11.0, 1.85, 2.2, "grey"), (7.6, 1.8, 4.6, "alu"), (4.6, 1.55, 1.4, "black")): cyl("motor", r, h, (sx * x, MOTOR[sy], 4.85), m, "X", 24, .15)

# ---- Control Hub and Expansion Hub: the ports stand where they are on the drawing of the site (src/Hub.tsx)
K = 14.3 / 394
def hub(part, M, title, front):
    def b(sx, sy, w, h, z, t, m, bevel=.06): o = box(part, (h * K, w * K, t), (0, 0, 0), m, bevel); o.matrix_world = M @ Matrix.Translation(((sy + h / 2 - 188) * K, (sx + w / 2 - 197) * K, z + t / 2)); return o
    b(0, 46, 394, 284, 0, 1.45, "black", .32); b(66, 48, 262, 280, 1.2, 1.65, "body", .3)
    for x, y in ((12, 60), (382, 60), (12, 316), (382, 316)): o = cyl(part, .22, .12, (0, 0, 0), "alu", seg=10, bevel=0); o.matrix_world = M @ Matrix.Translation(((y - 188) * K, (x - 197) * K, 1.5))
    for i in (0, 1): b(15 + 18 * i, 92, 14, 31, 1.4, .85, "yellow", .15)
    for i in range(4): b(7, 132 + 39 * i, 25, 22, 1.4, .6, "white"); b(35, 137 + 39 * i, 17, 13, 1.4, .5, "white")
    for i in range(6): b(80 + 28 * i, 302, 22, 16, 2.75, .3, "white")
    for i in range(2): b(252 + 29 * i, 302, 22, 16, 2.75, .3, "white")
    for i in range(14): b(334, 80 + 15.5 * i, 27, 11.5, 1.4, .5, "white")
    if front:
        for x, w, m in ((134, 34, "grey"), (187, 20, "grey"), (224, 32, "blue"), (270, 32, "grey")): b(x, 43, w, 6, 1.75, .75, m, .03)
    o = cyl(part, .42, .3, (0, 0, 0), "white", seg=16, bevel=.06); joint(13 if front else 14, o); o.matrix_world = M @ Matrix.Translation(((103 - 188) * K, (373 - 197) * K, 1.55))
    words = title.split()
    for i, w in enumerate(words): o = text(part, w, 1.55, (0, 0, 0), "white"); o.matrix_world = M @ Matrix.Translation((44 * (i - .5) * K, 0, 2.87)) @ Matrix.Rotation(math.pi / 2, 4, "Z")
HUB = Matrix.Translation((6.5, .5, 8.55)); hub("hub", HUB, "CONTROL HUB", True)
EXP = Matrix.Translation((0, 9.5, 18.6)) @ Matrix.Rotation(math.pi / 2, 4, "X") @ Matrix.Rotation(-math.pi / 2, 4, "Z"); hub("expansion", EXP, "EXPANSION HUB", False)
box("frame", (18.2, .35, 11.6), (0, 9.7, 18.6), "alu", .05)
port = lambda M, sx, sy, z=1.9: tuple(M @ Vector(((sy - 188) * K, (sx - 197) * K, z)))

# ---- Battery and main switch
# The battery lies low at the front, behind the intake, and the fuse in its red cable on top of it.
BX, BY, BZ = 5.2, -10.9, 5.9
box("battery", (13.2, 5.2, 3.4), (BX, BY, BZ), "blue", .5, seg=3)
for s in (-1, 1): box("battery", (.9, 5.3, 3.5), (BX + s * 6.25, BY, BZ), "navy", .4, seg=3); box("battery", (1, 5.7, 3.65), (BX + s * 4.4, BY, BZ), "black", .2)
box("battery", (7.2, 3.8, .1), (BX, BY, BZ + 1.7), "white", .02); text("battery", "12 V", 2.7, (BX, BY, BZ + 1.77), "navy", (0, 0, 0), .005)
plate("switch", [(-2.4, 0), (2.4, 0), (2.4, 4), (1.7, 4.7), (-1.7, 4.7), (-2.4, 4)], .3, (0, -7.75, 8.2), "alu", (90, 0, 0)); box("switch", (2.3, .5, 3), (0, -8.2, 10.7), "black", .12); joint(16, box("switch", (1.6, .55, 1.25), (0, -8.42, 11.35), "red", .12, (10, 0, 0)), box("switch", (1.6, .5, 1.2), (0, -8.35, 10.05), "red", .12, (-8, 0, 0))); box("switch", (2, 1.5, 2.6), (0, -6.8, 10.6), "black", .15)

FX, FY, FZ = -.6, -9.4, 8.35
box("battery", (3.4, 1.4, .9), (FX, FY, FZ), "black", .15); box("battery", (2.1, 1.6, .74), (FX, FY, FZ + .55), "yellow", .1); text("battery", "20", .85, (FX, FY, FZ + .94), "black", (0, 0, 0), .01)

# ---- Lift. It carries a tray with a ball, which leans against the cross bar
for s in (-1, 1):
    x = s * 10.6
    box("lift", (2.5, 1.5, 29), (x, 11.3, 17.6), "alu", .12); box("lift", (1.7, 1.1, 27), (x, 10.3, 23.5), "dark", .1); joint(9, box("lift", (1.3, .9, 14), (x, 9.6, 32), "alu", .1))
    for z in (3.6, 31.6): box("lift", (2.8, 1.9, 1.2), (x, 11.3, z), "black", .15)
    box("lift", (2, 1.5, 1), (x, 10.3, 36.6), "black", .15); cyl("lift", .8, .7, (x, 11.6, 33.3), "black", "X", 16)
    for y in (10.75, 11.95): cyl("lift", .07, 27.5, (x + s * 1.35, y, 19), "white", seg=5, bevel=0)
box("lift", (24, 1.3, 2.3), (0, 11.4, 32.9), "alu", .12); joint(9, box("lift", (22.6, .5, 5), (0, 9.0, 36.2), "alu", .1))
for i in range(8): joint(9, disc("lift", .62, ((i - 3.5) * 2.4, 8.74, 36.2), "hole", "-Y", 12))
for x, r, h, m in ((7.95, 1.85, 2, "grey"), (4.75, 1.8, 4.4, "alu"), (1.85, 1.55, 1.4, "black"), (12.3, 1.3, .8, "dark"), (10.2, .4, 5, "alu")): cyl("lift", r, h, (x, 13.25, 11.2), m, "X", 24, .15)
box("lift", (.4, 5, 5), (9.15, 12.6, 11.2), "alu", .06)
joint(9, box("lift", (10.4, 11.6, .4), (4.4, 2.8, 36.6), "dark", .1, (-6, 0, 0)), box("lift", (10.4, .4, 2.6), (4.4, -2.9, 37), "alu", .08))
for s in (-1, 1): joint(9, box("lift", (.4, 11.6, 4.6), (4.4 + s * 5.2, 2.8, 38), "alu", .1))

# ---- Shooter: a flywheel, a curved hood behind it and a stopper that holds the next ball. All balls run in the plane x = SX
SX, WY, WZ, WR, BALL = -7.2, -5, 20, 4.1, 3.55
def ball(part, n, c, r, m):
    bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=3, radius=r); joint(n, put(part, bm, m, c, smooth=80))
def side(part, outline, x, thick, m): return plate(part, outline, thick, (x, 0, 0), m, (90, 0, 90))  # outline in y and z
def shell(part, cy, cz, r, a, b, x, width, m, thick=.35):
    """A bent plate: a part of a tube around the axis X. Angles in degrees, 0 looks to the back, 90 up."""
    n = 14; pts = [(math.cos(math.radians(a + (b - a) * i / n)), math.sin(math.radians(a + (b - a) * i / n))) for i in range(n + 1)]
    return side(part, [(cy + c * (r + thick), cz + s * (r + thick)) for c, s in pts] + [(cy + c * r, cz + s * r) for c, s in pts[::-1]], x - width / 2, width, m)
side("shooter", [(-13.4, 8.55), (6.3, 8.55), (6.3, 23), (3.6, 28.2), (-3, 24.6), (-8, 23), (-9, 15), (-13.4, 13)], -11.35, .4, "alu")
side("shooter", [(-13.4, 8.55), (6.3, 8.55), (6.3, 23), (3.6, 28.2), (1.6, 26.6), (2.6, 20.5), (.6, 15.2), (-1.4, 10.8), (-13.4, 10.8)], -3.4, .4, "alu")
side("shooter", [(3.4, 21.4), (5.4, 18.2), (-4.4, 18.6), (-6.3, 19.4), (-6.3, 20.8), (-4.6, 21.6)], -3.6, .8, "alu")
box("shooter", (7.6, 7.2, .3), (SX, -8.2, 9.0), "dark", .05)
shell("shooter", WY, WZ, WR + 2 * BALL - .35, -91, 36, SX, 7.6, "dark")
joint(5, cyl("shooter", WR, 2.2, (SX, WY, WZ), "green", "X", 36, .3), cyl("shooter", 1.5, 2.9, (SX, WY, WZ), "dark", "X", 18))
for i in range(6):
    for s in (-1, 1): joint(5, disc("shooter", .62, (SX + s * 1.12, WY + 2.7 * math.cos(i * math.pi / 3), WZ + 2.7 * math.sin(i * math.pi / 3)), "white" if not i else "hole", "X" if s > 0 else "-X", 10))
cyl("shooter", .4, 9.4, (-7, WY, WZ), "alu", "X", 8)
for x, r, h, m in ((-12.3, 1.85, 1.6, "grey"), (-15, 1.8, 3.8, "alu"), (-17.4, 1.55, 1, "black")): cyl("shooter", r, h, (x, WY, WZ), m, "X", 24, .15)
# The servo stands beside the channel. Its arm closes the way to the flywheel and swings back to open it.
PX, PY = -1.75, -5
box("servo", (2.1, 4.2, 3.4), (PX, PY + 1.15, 10.6), "black", .2); box("servo", (2.2, 5.6, .4), (PX, PY + 1.15, 11.1), "black", .1); box("servo", (2.4, 4.6, .35), (PX, PY + 1.15, 8.75), "alu", .06)
joint(7, cyl("servo", .8, .7, (PX, PY, 12.6), "orange"), box("servo", (8.6, 1.1, .5), (PX - 3.7, PY, 13.05), "orange", .15), box("servo", (3.2, .9, 2.6), (PX - 6.2, PY, 12.6), "orange", .2), cyl("servo", .3, .25, (PX, PY, 13.4), "alu", seg=6, bevel=0))
# The balls move, so no shadow of the robot may be baked into them: they wait in corners of the floor, and the site puts them into the robot (src/moves.ts).
ball("shooter", 8, (-55, 47, BALL), BALL, "yellow")

# ---- Intake: two rollers pull the balls from the floor up a bent plate
IY, IZ, IR, JY, JZ, JR = -21.9, 8.7, 2.2, -16.4, 14.1, 1.4
for s in (-1, 1): side("intake", [(-14.2, 2.7), (-18.5, 1.2), (-23.6, 6.6), (-23.6, 10.4), (-18, 16), (-14.8, 16), (-12.4, 9)], s * 11.8 - .2, .4, "alu")
shell("intake", IY, IZ, 8.9, -74, -22, 0, 23, "dark", .3)
side("intake", [(-13.65, 5.4), (-11.7, 8.85), (-11.7, 9.15), (-12, 9.15), (-13.95, 5.5)], -11, 7.6, "dark")
box("intake", (.35, 5, 7), (-2.9, -14.4, 9.4), "alu", .08)
box("intake", (15.4, .35, 6.4), (4.3, -16.4, 4.9), "alu", .06, (0, 0, -19.7))  # Leads the balls from the right to the channel at the left, past the battery
def rubber(n, y, z, r, xs, long, mid):
    joint(n, cyl("intake", .5, long, (mid, y, z), "alu", "X", 8))
    for x in xs:
        joint(n, cyl("intake", r * .62, 1.5, (x, y, z), "green", "X", 14, .1))
        for k in range(6): a = k * math.pi / 3; joint(n, box("intake", (1.4, r * .55, .5), (x, y + r * .72 * math.cos(a), z + r * .72 * math.sin(a)), "green", .1, (k * 60, 0, 0)))
rubber(6, IY, IZ, IR, (-9.6, -6.4, -3.2, 0, 3.2, 6.4, 9.6), 23, 0); rubber(26, JY, JZ, JR, (-9.2, -5.2), 8.6, -7.2)
box("intake", (.35, 3.4, 4), (-2.9, -16.2, 13.9), "alu", .08)
for x, r, h, m in ((-12.9, 1.75, 1.5, "grey"), (-14.9, 1.7, 2.6, "alu"), (-16.6, 1.45, .9, "black")): cyl("intake", r, h, (x, JY, JZ), m, "X", 24, .15)
ball("intake", 24, (55, 47, BALL), BALL, "yellow"); ball("intake", 25, (45, 47, BALL), BALL, "yellow")
ball("lift", 9, (4.4, 4.8, 40.15), BALL, "yellow")

# ---- Camera and colour sensor at the front
box("frame", (15, .9, .9), (4.3, -16.6, 11.6), "alu", .08); box("frame", (.9, 2.4, .9), (10, -17.6, 11.6), "alu", .08)
joint(12, box("camera", (8.4, 2.5, 3), (7.6, -18.6, 13.6), "black", .85, seg=4), cyl("camera", 1.25, .7, (7.6, -20, 13.6), "body", "Y"), cyl("camera", .8, .3, (7.6, -20.4, 13.6), "lens", "Y"), disc("camera", .28, (7.35, -20.57, 13.85), "white", "-Y", 10), cyl("camera", .17, .2, (10.3, -19.8, 13.6), "blue_lit", "Y", 8, 0))
box("sensor", (4.2, .35, 3.6), (0, -17.3, 13.6), "pcb", .1); cyl("sensor", .75, .5, (0, -17.6, 14.1), "lens", "Y", 16)
for x in (-1.3, 1.3): cyl("sensor", .28, .3, (x, -17.55, 12.5), "yellow", "Y", 10, 0)
box("sensor", (2, .6, .7), (0, -16.9, 15.2), "white", .06)

# ---- What the drivers hold: Driver Hub and gamepad. They float a little, because the floor moves away under the robot when it drives.
HELD = 6
D = Matrix.Translation((10.2, -36.6, HELD)) @ Matrix.Rotation(math.radians(-7), 4, "Z") @ Matrix.Translation((0, 0, 2.9)) @ Matrix.Rotation(math.radians(20), 4, "X") @ Matrix.Diagonal((.9, .9, .9, 1))
def tilt(M, *made):
    bpy.context.view_layer.update()
    for o in made: o.matrix_world = M @ o.matrix_world; o["joint"] = o.get("joint", 17)
tilt(D, box("driver", (21.5, 13, 2.1), (0, 0, 0), "orange", .9, seg=3), box("driver", (19.4, 11.4, .5), (0, 0, .95), "black", .2), joint(20, box("driver", (16.4, 9.3, .12), (.4, 0, 1.2), "screen", .02)),
     joint(15, box("driver", (15.2, 1.2, .05), (.4, 3.7, 1.28), "blue", .01)), joint(20, box("driver", (6.6, 5.2, .05), (-3.9, -.4, 1.28), "body", .01)), joint(20, box("driver", (6.6, 5.2, .05), (4.7, -.4, 1.28), "body", .01)), joint(18, cyl("driver", 1.5, .06, (4.7, -.4, 1.32), "green_lit", bevel=0)), joint(22, box("driver", (4.4, .5, .05), (-3.9, 1, 1.33), "white", .01)), joint(22, box("driver", (3.4, .5, .05), (-4.4, -.1, 1.33), "grey", .01)), *(joint(23, box("driver", size, (-3.9 + x, -1.2 + y, 1.31), "body", 0)) for size, x, y in (((5.2, .16, .04), 0, .62), ((5.2, .16, .04), 0, -.62), ((.16, 1.4, .04), -2.52, 0), ((.16, 1.4, .04), 2.52, 0))), joint(19, box("driver", (3.9, .5, .05), (-4.15, -1.2, 1.33), "grey", .01)),
     joint(20, box("driver", (15.2, .8, .05), (.4, -3.85, 1.28), "body", .01)), joint(21, box("driver", (15.2, .8, .05), (.4, -3.85, 1.33), "green_lit", .01)), joint(20, cyl("driver", .3, .2, (-9.1, -4.6, 1.2), "green_lit", seg=10, bevel=0)))
G = Matrix.Translation((-11.6, -35.8, 2.1 + HELD)) @ Matrix.Rotation(math.radians(10), 4, "Z") @ Matrix.Rotation(math.radians(12), 4, "X")
pad = [(-3.6, 3.7), (3.6, 3.7), (5.6, 4.2), (7.2, 2.9), (8.3, -1.6), (8.1, -5.2), (6.7, -5.9), (5.2, -4.4), (3.9, -2.7), (-3.9, -2.7), (-5.2, -4.4), (-6.7, -5.9), (-8.1, -5.2), (-8.3, -1.6), (-7.2, 2.9), (-5.6, 4.2)]
made = [plate("gamepad", pad, 2.6, (0, 0, -1.3), "navy", bevel=.55), box("gamepad", (4, .7, .5), (-5.3, 1.2, 1.35), "black", .12), box("gamepad", (.7, 4 * .55, .5), (-5.3, 1.2, 1.35), "black", .12)]
for x in (-2.7, 2.7): made += [cyl("gamepad", 1.45, .4, (x, -1.5, 1.35), "black"), joint(10 + (x > 0), cyl("gamepad", .55, 1, (x, -1.5, 1.8), "body", seg=14)), joint(10 + (x > 0), cyl("gamepad", .95, .4, (x, -1.5, 2.35), "grey", seg=20, bevel=.12))]
for x, y, m in ((5.3, .1, "green"), (6.4, 1.2, "red"), (4.2, 1.2, "blue"), (5.3, 2.3, "yellow")): made.append(cyl("gamepad", .52, .5, (x, y, 1.4), m, seg=16, bevel=.12))
for x in (-1.3, 1.3): made.append(box("gamepad", (1, .45, .3), (x, 1.9, 1.35), "grey", .1))
tilt(G, *made)

# ---- Wires. Colour: red and black for power, the rest for signals
p0, p1 = port(HUB, 22, 108, 2.2), port(HUB, 40, 108, 2.2)
wire("battery", "switch", [(-1.2, -11.6, 6.9), (-2.3, -11.4, 7.4), (-2.6, -10, 8.1), (-2.2, -9.4, 8.4), (-1.6, -9.4, 8.4)], "red", .24)
wire("battery", "switch", [(.9, -9.4, 8.4), (1.9, -9.1, 8.8), (1.9, -7.4, 9.2), (.9, -6.4, 9.7)], "red", .24)
wire("battery", "switch", [(-1.2, -10, 5.6), (-2.2, -8.6, 6), (-2, -7.2, 8.9), (-.7, -6.2, 9.7)], "black", .24)
wire("switch", "hub", [(.8, -6.8, 10.9), (1.8, -7, 11.5), (3, -7.2, 12), (p0[0], -6.8, 11.8), p0], "red", .24, .3)
e0 = port(EXP, 22, 108, 2.2); wire("hub", "expansion", [p1, (p1[0] - .3, p1[1] + .1, 11.9), (1.3, -4.7, 11.4), (.5, -2.6, 9.2), (.3, 3, 9), (-.4, 7.9, 9.2), (-5.5, 8.3, 10), (-8.2, 8.3, 13.6), (-8.6, 7.9, 19), (-7.9, 7.2, 21.3), e0], "red", .22, .28)
for i, (sx, sy) in enumerate(((-1, -1), (1, -1), (-1, 1), (1, 1))):
    q = port(HUB, 19, 143 + 39 * i, 2); start = (sx * 4, MOTOR[sy], 6.6)
    way = [start, (sx * 3 + .4, -5, 6.9), (q[0], -7, 6.9), (q[0] + .2, -8.2, 8.6), (q[0], -7.8, 11.4), q] if sy < 0 else [start, (sx * 3.2, 12.6, 7.4), (sx * 3 + .4, 4, 6.4), (q[0], -6, 6.6), (q[0] + .2, -9.4, 8.6), (q[0], -8.2, 11.4), q]
    wire("hub", "motor", way[::-1], "red", .17, .2)
q = port(EXP, 19, 182, 2); wire("expansion", "lift", [q, (-7.4, 6.9, 18.2), (-7.6, 7.2, 14.4), (-6.6, 9, 12.4), (-3, 11.6, 11.6), (1.3, 13.25, 11.4)], "red", .17, .2)
q = port(EXP, 19, 143, 2); wire("expansion", "shooter", [q, (-8.6, 7.4, q[2]), (-11, 7, 19), (-12.6, 4, 20.6), (-14.4, -1.4, 22.4), (-14.6, WY, WZ + 1.7)], "red", .17, .2)
q = port(EXP, 19, 221, 2); wire("expansion", "intake", [q, (-8.4, 7.4, q[2]), (-10.8, 7.2, 14), (-12, 5.5, 9.6), (-12.3, -4, 9), (-12.8, -11, 10.4), (-14.2, -14.6, 14.6), (-14.6, JY, JZ + 1.6)], "red", .17, .2)
q = port(HUB, 118, 312, 3.1); wire("hub", "servo", [q, (q[0] + .7, q[1], 13.2), (12.4, 1, 12), (12.4, 6.4, 10), (10.6, 8.2, 9.2), (3, 8.2, 9.1), (-.6, 6.4, 9.1), (-1.6, 2, 9.5), (-1.7, -1.7, 10.4)], "yellow", .2)
q = port(HUB, 240, 40, 2.2); wire("hub", "camera", [q, (q[0] - .3, q[1] - 1.2, 11.4), (q[0] - .2, -8.8, 11), (7.6, -13, 10.8), (7.6, -16.4, 12.6), (7.6, -17.6, 13.6)], "blue", .2)
q = port(HUB, 348, 180, 2); wire("hub", "sensor", [q, (q[0], q[1] + .9, 11.2), (12.2, 8, 9.6), (12.6, 3, 9), (12.2, -7, 9), (10, -14, 10.6), (4, -15.8, 12.4), (.5, -16.3, 14.6), (0, -16.8, 15.2)], "white", .17)
q, e = port(HUB, 348, 116, 2), port(EXP, 348, 116, 2); wire("hub", "expansion", [q, (q[0] + .9, q[1] + .4, 11.7), (6.3, 7.1, 13), (6.9, 7, 16), (6.7, 6.8, 19), (6, 6.7, 20.6), e], "green", .17)
wire("gamepad", "driver", [(-11, -31.9, 2.4 + HELD), (-9.9, -29.6, 1 + HELD), (-5, -28.9, .1 + HELD), (-1.8, -31.6, .4 + HELD), (-1.3, -34.6, 1.4 + HELD), (.6, -36, 2.7 + HELD)], "black", .24)
wire("driver", "hub", [(10.2, -35.6, 5.2 + HELD), (12.4, -30, 17), (11.5, -18, 23), (8.5, -7, 21.5), (6.5, .5, 12.2)], "green_lit", .3, part="wifi")
bpy.context.view_layer.update()
print(len(bpy.data.objects), "objects", sum(len(p.vertices) - 2 for o in bpy.data.objects for p in o.data.polygons), "triangles")
