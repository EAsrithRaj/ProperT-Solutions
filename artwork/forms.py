"""Small mesh primitives for the Hussain Sagar miniature. Z is up, -Y is front."""

from collections import defaultdict
from contextlib import contextmanager
from math import cos, pi, sin, tau

import bpy
from mathutils import Matrix, Vector


def mix(a, b, t):
    return a * (1 - t) + b * t


def smooth(points, steps=4):
    # Uniform Catmull-Rom, retaining the end points.
    result = []
    for i in range(len(points) - 1):
        a, b, c, d = points[max(0, i - 1)], points[i], points[i + 1], points[min(i + 2, len(points) - 1)]
        for j in range(steps):
            t = j / steps
            result.append(
                tuple(
                    0.5
                    * (2 * y + t * (z - x + t * ((2 * x - 5 * y + 4 * z - w) + t * (3 * (y - z) + w - x))))
                    for x, y, z, w in zip(a, b, c, d)
                )
            )
    result.append(points[-1])
    return result


def radial(a, r, z):
    return (sin(a) * r, -cos(a) * r, z)


class Studio:
    def __init__(self):
        self.transform = Matrix.Identity(4)
        self.geometry = defaultdict(lambda: ([], [], []))
        self.materials = {}
        self.group = "Tableau"

    def surface(self, name, color, rough=0.72, metal=0, emission=0):
        m = bpy.data.materials.new(name=name)
        shader = m.node_tree.nodes.get("Principled BSDF")
        # Linear values for Blender's lighting.
        rgba = tuple(color) + (1,)
        shader.inputs["Base Color"].default_value = rgba
        shader.inputs["Roughness"].default_value = rough
        shader.inputs["Metallic"].default_value = metal
        if emission:
            shader.inputs["Emission Color"].default_value = rgba
            shader.inputs["Emission Strength"].default_value = emission
        m.diffuse_color = rgba
        self.materials[name] = m
        return m

    @contextmanager
    def at(self, xyz=(0, 0, 0), angle=0, size=(1, 1, 1), tilt=0, roll=0):
        base = self.transform
        self.transform = (
            base
            @ Matrix.Translation(xyz)
            @ Matrix.Rotation(angle, 4, "Z")
            @ Matrix.Rotation(tilt, 4, "X")
            @ Matrix.Rotation(roll, 4, "Y")
            @ Matrix.Diagonal((*size, 1))
        )
        try:
            yield
        finally:
            self.transform = base

    def mesh(self, mat, points, faces, rounded=False):
        vertices, polygons, shading = self.geometry[(self.group, mat)]
        n = len(vertices)
        vertices.extend(tuple(self.transform @ Vector(pt)) for pt in points)
        for f in faces:
            polygons.append(tuple(n + x for x in f))
            shading.append(rounded)

    def create(self):
        objects = []
        for (group, mat), (verts, faces, shading) in self.geometry.items():
            mesh = bpy.data.meshes.new(f"{group} · {mat}")
            mesh.from_pydata(verts, [], faces)
            mesh.materials.append(self.materials[mat])
            mesh.polygons.foreach_set("use_smooth", shading)
            mesh.update()
            obj = bpy.data.objects.new(f"{group} · {mat}", mesh)
            bpy.context.collection.objects.link(obj)
            objects.append(obj)
        return objects

    def box(self, mat, pos, dims):
        x, y, z = pos
        w, d, h = [v * 0.5 for v in dims]
        verts = [
            (x + i * w, y + j * d, z + k * h)
            for k in (-1, 1)
            for i, j in ((-1, -1), (1, -1), (1, 1), (-1, 1))
        ]
        self.mesh(
            mat, verts, [(3, 2, 1, 0), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)]
        )

    def rings(self, mat, rings, rounded=True, caps=True, close=True):
        n = len(rings[0])
        count = n * len(rings)
        faces = []
        for i in range(len(rings) - 1):
            for j in range(n if close else n - 1):
                a = i * n + j
                b = i * n + (j + 1) % n
                faces.append((a, b, b + n, a + n))
        if caps:
            faces.extend([tuple(reversed(range(n))), tuple(range(count - n, count))])
        self.mesh(mat, [v for row in rings for v in row], faces, rounded)

    def turn(self, mat, profile, n=48, rounded=False, caps=True):
        # Each profile row is height, radius, optional depth, optional x & y.
        rings = []
        for row in profile:
            z, r = row[:2]
            d = row[2] if len(row) > 2 else r
            x, y = row[3:] if len(row) > 3 else (0, 0)
            rings.append([(x + r * sin(j * tau / n), y - d * cos(j * tau / n), z) for j in range(n)])
        self.rings(mat, rings, rounded, caps=caps)

    def cylinder(self, mat, pos, r, height, n=24, rounded=False):
        x, y, z = pos
        self.turn(mat, [(z - height * 0.5, r, r, x, y), (z + height * 0.5, r, r, x, y)], n, rounded)

    def oval(self, mat, pos, radii, n=12, layers=7):
        x, y, z = pos
        w, d, h = radii
        profile = []
        for j in range(layers + 1):
            a = pi * (j / layers - 0.5) * 0.998
            profile.append((z + sin(a) * h, w * cos(a), d * cos(a), x, y))
        self.turn(mat, profile, n, True)

    def cord(self, mat, path, n=7, steps=3, depth=1, closed=False):
        # Sections are transported along the path, preserving the profile's orientation.
        pts = smooth(path, steps) if steps > 1 else path
        rings = []
        across = None
        for i, row in enumerate(pts):
            v = Vector(row[:3])
            tangent = (
                Vector(pts[min(i + 1, len(pts) - 1)][:3]) - Vector(pts[max(i - 1, 0)][:3])
            ).normalized()
            if across is None:
                axis = Vector((0, 1, 0)) if abs(tangent.y) < 0.94 else Vector((0, 0, 1))
                across = axis.cross(tangent).normalized()
            other = tangent.cross(across).normalized()
            across = other.cross(tangent).normalized()
            rings.append(
                [
                    v + row[3] * (cos(j * tau / n) * across + sin(j * tau / n) * other * depth)
                    for j in range(n)
                ]
            )
        if closed:
            rings[-1] = rings[0]
        self.rings(mat, rings, caps=not closed)
