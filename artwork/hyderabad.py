"""Rebuild the Hyderabad artwork with Blender. See README for commands."""

import sys
from math import cos, radians, sin
from pathlib import Path

import bpy
from mathutils import Vector

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
from city import banks
from figure import statue
from forms import Studio
from island import island
from lake import lake

args = sys.argv[sys.argv.index("--") + 1 :] if "--" in sys.argv else []
mode = args[0] if args else "view"
if mode not in ("view", "about", "head", "figure", "base", "bake", "save"):
    raise ValueError("Expected view, about, head, figure, base, bake or save")
BUILD = HERE / "build"
BUILD.mkdir(exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.render.engine = "CYCLES"
scene.cycles.samples = int(args[1]) if len(args) > 1 else 6
scene.cycles.use_denoising = True
scene.cycles.max_bounces = 4
scene.cycles.diffuse_bounces = 2
scene.cycles.glossy_bounces = 2
scene.cycles.transparent_max_bounces = 4
scene.cycles.use_adaptive_sampling = True
scene.render.film_transparent = True
scene.render.resolution_percentage = 100
scene.render.threads_mode = "FIXED"
scene.render.threads = 6
scene.view_settings.view_transform = "AgX"
scene.view_settings.look = "AgX - Medium High Contrast"
scene.world = bpy.data.worlds.new("Pearl")
world = scene.world.node_tree.nodes.get("Background")
world.inputs[0].default_value = (0.86, 0.908, 1, 1)
world.inputs[1].default_value = 0.325


def light(name, kind, pos, rgb, power, size):
    data = bpy.data.lights.new(name, type=kind)
    data.energy = power
    data.color = rgb
    if kind == "SUN":
        data.angle = size
    else:
        data.shape = "DISK"
        data.size = size
    lamp = bpy.data.objects.new(name, data)
    bpy.context.collection.objects.link(lamp)
    lamp.location = pos
    lamp.rotation_euler = (Vector((0, 0, 2)) - lamp.location).to_track_quat("-Z", "Y").to_euler()


light("Morning · key", "SUN", (-10, -4, 9), (1, 0.832, 0.643), 4.874, 0.11)
light("Sun · rim", "AREA", (6, 4, 13), (1, 0.69, 0.402), 3300, 5)
light("Reflected daylight", "AREA", (8, -7, 9), (1, 0.943, 0.865), 430, 9)

s = Studio()
s.surface("Granite", (0.79, 0.743, 0.66))
s.surface("Curls", (0.686, 0.635, 0.558))
s.surface("Crease", (0.277, 0.228, 0.17))
s.surface("Recess", (0.548, 0.481, 0.4))
s.surface("Paving", (0.52, 0.446, 0.355))
s.surface("Sandstone", (0.63, 0.522, 0.386))
s.surface("Limestone", (0.828, 0.763, 0.643))
s.surface("Quay", (0.349, 0.299, 0.242))
s.surface("Sage", (0.177, 0.19, 0.079))
s.surface("Olive", (0.145, 0.134, 0.027))
s.surface("Leaf", (0.252, 0.274, 0.093))
s.surface("Banyan", (0.077, 0.112, 0.042))
s.surface("Branch", (0.128, 0.077, 0.034))
s.surface("City", (0.75, 0.665, 0.533))
s.surface("Stucco", (0.764, 0.726, 0.661))
s.surface("Travertine", (0.691, 0.594, 0.474))
s.surface("Glazing", (0.356, 0.416, 0.433), 0.27, 0.37)
s.surface("Pale glass", (0.524, 0.593, 0.592), 0.26, 0.42)
s.surface("Reflective", (0.46, 0.479, 0.482), 0.22, 0.42)
s.surface("Fenestration", (0.412, 0.365, 0.312), 0.47, 0.15)
s.surface("Colonnade", (0.217, 0.151, 0.087))
s.surface("Bronze", (0.268, 0.183, 0.115))
if mode not in ("figure", "head", "base"):
    banks(s)
    lake(s)
if mode not in ("figure", "head"):
    with s.at((0, -0.8, 0), angle=radians(-12)):
        island(s)
with s.at((0, -0.8, 2.648), angle=radians(-12)):
    statue(s)
objects = s.create()
for obj in objects:
    if obj.name.startswith("Sun"):
        obj.visible_shadow = False
        obj.visible_diffuse = False
print("Model:", len(objects), "parts", sum(len(o.data.vertices) for o in objects), "vertices")
camdata = bpy.data.cameras.new("Architectural projection")
camdata.type = "ORTHO"
cam = bpy.data.objects.new("Architectural projection", camdata)
bpy.context.collection.objects.link(cam)
scene.camera = cam


def frame(center, elevation, width, x, y, azimuth=0):
    p = radians(elevation)
    angle = radians(azimuth)
    cam.location = Vector(center) + Vector((sin(angle) * cos(p), -cos(angle) * cos(p), sin(p))) * 50
    cam.rotation_euler = (Vector(center) - cam.location).to_track_quat("-Z", "Y").to_euler()
    camdata.ortho_scale = width * max(1, y / x)
    scene.render.resolution_x = x
    scene.render.resolution_y = y


if mode == "figure":
    frame((0, -0.8, 6.63), 11, 4.88, 640, 1120)
elif mode == "base":
    frame((0, -0.8, 1.12), 14, 9.4, 1000, 600)
elif mode == "about":
    for obj in objects:
        if obj.name.startswith("Sun"):
            from mathutils import Matrix

            origin = Vector((4.077, 12, 5.194))
            obj.matrix_world = (
                Matrix.Translation(origin)
                @ Matrix.Rotation(radians(-28), 4, "Z")
                @ Matrix.Rotation(radians(5), 4, "X")
                @ Matrix.Translation(-origin)
            )
    frame((-0.32, 0, 5.09), 9, 13.6, 1120, 1134, -28)
elif mode == "head":
    frame((0, -0.8, 9.79), 3, 1.87, 700, 700, -10)
else:
    frame((0, 0, 3.95), 14, 23, 1920, 1350)

if mode == "bake":
    from bake import lightmap

    lightmap(objects, int(args[2]) if len(args) > 2 else 2048)
elif mode == "save":
    collections = {}
    for obj in objects:
        group = obj.name.split(" · ")[0]
        if group not in collections:
            collections[group] = bpy.data.collections.new(group)
            scene.collection.children.link(collections[group])
        collections[group].objects.link(obj)
        scene.collection.objects.unlink(obj)
    for screen in bpy.data.screens:
        for area in screen.areas:
            if area.type == "VIEW_3D":
                area.spaces.active.region_3d.view_perspective = "CAMERA"
                area.spaces.active.overlay.show_overlays = False
                area.spaces.active.shading.color_type = "MATERIAL"
    bpy.ops.wm.save_as_mainfile(filepath=str(HERE / "Hyderabad.blend"), compress=True)
else:
    scene.render.filepath = str(BUILD / f"{mode}.png")
    bpy.ops.render.render(write_still=True)
