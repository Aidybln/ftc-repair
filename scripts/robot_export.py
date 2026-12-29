"""Bakes soft light into one picture and writes the robot for the site into src/robot: robot.bin, robot.webp, shadow.webp and robot.json. Run after scripts/robot.py in the same Blender."""
import bpy, json, math, struct, array
from pathlib import Path
from mathutils import Vector
OUT = Path(globals().get("root", Path.home() / "ftc-repair")) / "src/robot"; OUT.mkdir(parents=True, exist_ok=True); SIZE = 2048
PARTS = ["frame", "battery", "switch", "hub", "expansion", "motor", "servo", "lift", "camera", "sensor", "driver", "gamepad", "shooter", "intake"]
S = bpy.context.scene
for n in ("robot", "key", "fill", "cam", "floor"):
    if n in bpy.data.objects: bpy.data.objects.remove(bpy.data.objects[n], do_unlink=True)
src = [o for o in bpy.data.objects if o.type == "MESH"]; wires = []; boxes = {}
for o in src:
    if "from" in o: e = [o["from"], o["to"]]; wires.append(e) if e not in wires else 0
# One mesh. Each vertex remembers its part (or wire), what moves it (joint in scripts/robot.py) and how far along the wire it is.
for o in bpy.context.selected_objects: o.select_set(False)
copies = []
for o in src:
    c = o.copy(); c.data = o.data.copy(); S.collection.objects.link(c); me = c.data; me.transform(o.matrix_world); c.matrix_world.identity()
    if o.matrix_world.determinant() < 0: me.flip_normals()
    pid = 32 + wires.index([o["from"], o["to"]]) if "from" in o else PARTS.index(o["part"]); me.attributes.new("pid", "INT", "FACE").data.foreach_set("value", [pid] * len(me.polygons))
    j = o.get("joint", 17 if o.get("from") == "gamepad" else 0); me.attributes.new("joint", "INT", "FACE").data.foreach_set("value", [j] * len(me.polygons))
    if "flow" not in me.attributes: me.attributes.new("flow", "FLOAT", "POINT")
    if pid < 32: boxes.setdefault(o["part"], []).extend(v.co.copy() for v in me.vertices)
    c.select_set(True); copies.append(c)
bpy.context.view_layer.objects.active = copies[0]
with bpy.context.temp_override(**view()):
    bpy.ops.object.join(); R = bpy.context.view_layer.objects.active; R.name = "robot"; bpy.ops.object.mode_set(mode="EDIT"); bpy.ops.mesh.select_all(action="SELECT"); bpy.ops.mesh.quads_convert_to_tris(); bpy.ops.uv.smart_project(angle_limit=math.radians(66), island_margin=.0012, area_weight=.2, scale_to_bounds=False); bpy.ops.object.mode_set(mode="OBJECT")
for o in src: o.hide_render = True; o.hide_set(True)
# Light: a bright soft sky, a warm key from the front left, a floor that throws light back.
W = S.world or bpy.data.worlds.new("w"); S.world = W; W.use_nodes = True; bg = W.node_tree.nodes["Background"]; bg.inputs[0].default_value = (.80, .88, 1, 1); bg.inputs[1].default_value = .62
def sun(n, rot, e, angle, col): L = bpy.data.lights.new(n, "SUN"); L.energy = e; L.angle = angle; L.color = col; k = bpy.data.objects.new(n, L); k.rotation_euler = [math.radians(a) for a in rot]; S.collection.objects.link(k)
sun("key", (42, 0, -28), 2.5, .22, (1, .97, .92)); sun("fill", (58, 0, 62), .7, .8, (.9, .95, 1))
me = bpy.data.meshes.new("floor"); me.from_pydata([(-60, -68, 0), (60, -68, 0), (60, 52, 0), (-60, 52, 0)], [], [(0, 1, 2, 3)]); me.uv_layers.new(name="u"); me.uv_layers[0].data.foreach_set("uv", [0, 0, 1, 0, 1, 1, 0, 1]); F = bpy.data.objects.new("floor", me); S.collection.objects.link(F); fm = bpy.data.materials.new("floor"); fm.use_nodes = True; fm.node_tree.nodes["Principled BSDF"].inputs["Base Color"].default_value = (.5, .5, .5, 1); fm.node_tree.nodes["Principled BSDF"].inputs["Specular IOR Level"].default_value = 0; me.materials.append(fm)
S.render.engine = "CYCLES"; P = bpy.context.preferences.addons["cycles"].preferences; P.compute_device_type = "OPTIX"; P.get_devices()
for d in P.devices: d.use = d.type == "OPTIX"
S.cycles.device = "GPU"; S.cycles.samples = 160; S.cycles.max_bounces = 5; S.render.bake.margin = 0; S.render.bake.use_pass_direct = S.render.bake.use_pass_indirect = True; S.render.bake.use_pass_glossy = S.render.bake.use_pass_transmission = False; S.render.bake.use_pass_diffuse = S.render.bake.use_pass_emit = S.render.bake.use_pass_color = True
def bake(o, size, name):
    img = bpy.data.images.new(name, size, size, alpha=False, float_buffer=True)
    for m in {s.material for s in o.material_slots}: t = m.node_tree.nodes.get("bake") or m.node_tree.nodes.new("ShaderNodeTexImage"); t.name = "bake"; t.image = img; m.node_tree.nodes.active = t
    for x in bpy.context.selected_objects: x.select_set(False)
    o.select_set(True); bpy.context.view_layer.objects.active = o
    with bpy.context.temp_override(**view()): bpy.ops.object.bake(type="COMBINED")
    a = array.array("f", bytes(4 * 4 * size * size)); img.pixels.foreach_get(a); return a
import numpy as np
def srgb(v): v = np.clip(v, 0, 1); return np.where(v <= .0031308, v * 12.92, 1.055 * np.power(v, 1 / 2.4) - .055)
def save(rgba, size, name, q):
    im = bpy.data.images.new("out", size, size, alpha=True); im.colorspace_settings.name = "Non-Color"; im.pixels.foreach_set(rgba.astype(np.float32).ravel()); s = S.render.image_settings; s.file_format = "WEBP"; s.quality = q; s.color_mode = "RGBA" if name == "shadow" else "RGB"; S.view_settings.view_transform = "Raw"; im.save_render(str(OUT / (name + ".webp")), scene=S); S.view_settings.view_transform = "Standard"
def around(a, full):
    """Sum of the filled neighbours of every pixel, and how many they are."""
    total = np.zeros_like(a); n = np.zeros(full.shape)
    for dy, dx in ((0, 1), (0, -1), (1, 0), (-1, 0), (1, 1), (1, -1), (-1, 1), (-1, -1)): total += np.roll(a * full[..., None], (dy, dx), (0, 1)); n += np.roll(full, (dy, dx), (0, 1))
    return total, n
def spread(A):
    """The margin around every piece. The one of Blender keeps edge pixels that lie half beside the piece and are black: they look like cracks."""
    a, full = A[..., :3], A[..., 3] > .5; inner = full & (around(a, full)[1] == 8); total, n = around(a, inner)
    full &= inner | (n == 0) | (a.sum(2) > .6 * total.sum(2) / np.maximum(n, 1))
    for _ in range(4): total, n = around(a, full); new = ~full & (n > 0); a[new] = total[new] / n[new][:, None]; full |= new
    return A
A = spread(np.array(bake(R, SIZE, "light")).reshape(SIZE, SIZE, 4)); A[..., :3] = srgb(A[..., :3] * 1.12); A[..., 3] = 1; save(A, SIZE, "robot", 82)
B = np.array(bake(F, 512, "shade")).reshape(512, 512, 4)[..., :3].mean(2); full = np.percentile(B, 99); dark = np.clip(1 - B / full, 0, 1); y, x = np.mgrid[-1:1:512j, -1:1:512j]; dark *= np.clip((1 - np.hypot(x, y)) * 5, 0, 1); Z = np.zeros((512, 512, 4)); Z[..., 3] = np.clip(dark * 1.05, 0, 1); save(Z, 512, "shadow", 80)
# The numbers for the graphics card: 16 bytes a vertex.
me = R.data; me.calc_loop_triangles(); uv = me.uv_layers.active.data; pid = me.attributes["pid"].data; joint = me.attributes["joint"].data; flow = me.attributes["flow"].data; nor = me.corner_normals; index = {}; vert = bytearray(); tri = array.array("I"); LIM = 60
for t in me.loop_triangles:
    for l in t.loops:
        v = me.loops[l].vertex_index; c = me.vertices[v].co; n = nor[l].vector; u = uv[l].uv
        k = struct.pack("<3hBB3bbHH", round(c.x / LIM * 32767), round(c.z / LIM * 32767), round(-c.y / LIM * 32767), pid[t.polygon_index].value, min(255, round(flow[v].value * 2.5)), round(n.x * 127), round(n.z * 127), round(-n.y * 127), joint[t.polygon_index].value, round(max(0, min(1, u.x)) * 65535), round(max(0, min(1, u.y)) * 65535))
        if k not in index: index[k] = len(index); vert += k
        tri.append(index[k])
(OUT / "robot.bin").write_bytes(struct.pack("<II", len(index), len(tri)) + vert + (array.array("H", tri) if len(index) < 65536 else tri).tobytes())
info = {"limit": LIM, "order": PARTS, "wires": wires, "parts": {}}
for p, vs in boxes.items():
    if p == "motor": vs = [v for v in vs if v.x > 15 and v.y < 0]
    if p == "lift": vs = [v for v in vs if v.x > 8 and v.z > 14]
    if p in ("intake", "shooter"): vs = [v for v in vs if v.y < 30]  # Without the balls that wait in the corners.
    lo, hi = (Vector([f(v[k] for v in vs) for k in range(3)]) for f in (min, max)); m = (lo + hi) / 2; info["parts"][p] = {"at": [round(m.x, 1), round(m.z, 1), round(-m.y, 1)]}
(OUT / "robot.json").write_text(json.dumps(info) + "\n")
print(len(index), "vertices", len(tri) // 3, "triangles |", *(f"{f.name} {f.stat().st_size // 1024} KB" for f in OUT.iterdir()), "|", info["wires"])
