"""Bake a separate, front-facing monument from Hyderabad.blend, without saving the file."""

from math import radians
from pathlib import Path
import sys

import bpy
from mathutils import Matrix, Vector

sys.path.insert(0, str(Path(__file__).resolve().parent))
import bake

bake.BUILD = Path(__file__).resolve().parent / "build" / "hybrid"
scene = bpy.context.scene
bpy.ops.object.select_all(action="DESELECT")
monument = []
# The original miniature has a -12° turn and sits 0.8 units forward of the origin.
front = Matrix.Rotation(radians(12), 4, "Z") @ Matrix.Translation((0, 0.8, 0))
for obj in scene.objects:
    if obj.type != "MESH":
        continue
    if obj.name.startswith(("Monolith ·", "Gibraltar Rock ·")):
        obj.data.transform(front)
        monument.append(obj)
    else:
        obj.hide_render = True
        obj.hide_set(True)

if not any(obj.name.startswith("Monolith ·") for obj in monument):
    raise RuntimeError("Scene is missing the Monolith collection")

# Preserve the original sculpture and stone shaders. Light it from the same
# side as the landmark images and let the shadowed stone pick up the sky.
key = bpy.data.objects["Morning · key"]
key.location = (10, -3, 8)
key.rotation_euler = (Vector((0, 0, 2)) - key.location).to_track_quat("-Z", "Y").to_euler()
key.data.color = (1, 0.79, 0.57)
key.data.energy = 4.4
sky = scene.world.node_tree.nodes["Background"]
sky.inputs[0].default_value = (0.73, 0.87, 1, 1)
sky.inputs[1].default_value = 0.47
fill = bpy.data.objects["Reflected daylight"]
fill.location = (-7, -10, 8)
fill.rotation_euler = (Vector((0, 0, 4)) - fill.location).to_track_quat("-Z", "Y").to_euler()
fill.data.color = (0.75, 0.85, 1)
fill.data.energy = 420
scene.cycles.samples = 16
bake.lightmap(monument, 2048)
