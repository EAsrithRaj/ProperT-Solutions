"""Bake sunlight and soft shadows to an atlas so browsers can draw the model in one pass."""

import struct
from math import radians
from pathlib import Path
from time import time

import bpy

BUILD = Path(__file__).resolve().parent / "build"


def lightmap(objects, res):
    BUILD.mkdir(exist_ok=True)
    time0 = time()
    for o in objects:
        o.select_set(not o.name.startswith(("Lake", "Sun")))
    bpy.context.view_layer.objects.active = bpy.context.selected_objects[0]
    bpy.ops.object.join()
    obj = bpy.context.active_object
    mesh = obj.data
    print("Joining model", len(mesh.polygons), "faces", flush=True)
    bpy.ops.object.mode_set(mode="EDIT")
    bpy.ops.mesh.select_all(action="SELECT")
    bpy.ops.uv.smart_project(
        angle_limit=radians(76),
        island_margin=0.00042,
        margin_method="FRACTION",
        area_weight=0.45,
        scale_to_bounds=True,
    )
    bpy.ops.object.mode_set(mode="OBJECT")
    print("UV projected", round(time() - time0, 2), "s", flush=True)
    mesh.calc_loop_triangles()
    table = {}
    triangles = []
    for tri in mesh.loop_triangles:
        for idx in tri.loops:
            vertex = mesh.vertices[mesh.loops[idx].vertex_index].co
            uv = mesh.uv_layers.active.uv[idx].vector
            key = (*vertex, *uv)
            triangles.append(table.setdefault(key, len(table)))
    with open(BUILD / "model.bin", "wb") as f:
        f.write(struct.pack("<II", len(table), len(triangles)))
        f.writelines(struct.pack("<5f", x, z, -y, u, 1 - v) for x, y, z, u, v in table)
        f.write(struct.pack(f"<{len(triangles)}I", *triangles))
    img = bpy.data.images.new("Morning", width=res, height=res, float_buffer=True, alpha=False)
    for mat in mesh.materials:
        tex = mat.node_tree.nodes.new("ShaderNodeTexImage")
        tex.image = img
        mat.node_tree.nodes.active = tex
    bpy.context.scene.cycles.use_denoising = True
    bpy.ops.object.bake(
        type="COMBINED",
        pass_filter={"DIRECT", "INDIRECT", "COLOR", "DIFFUSE", "GLOSSY", "EMIT"},
        target="IMAGE_TEXTURES",
        margin=4,
        margin_type="EXTEND",
        use_clear=True,
    )
    scene = bpy.context.scene
    scene.render.image_settings.file_format = "PNG"
    scene.render.image_settings.color_mode = "RGB"
    img.save_render(str(BUILD / "light.png"), scene=scene)
    print("Baked", len(table), "vertices", res, "px", round(time() - time0, 2), "s", flush=True)
