"""Small-scale Deccan architecture, a contemporary skyline and tree-lined shore."""

from math import cos, pi, radians, sin, tau
from random import Random

from island import plant


def arc(s, mat, start, end, inner, outer, bottom, top, n=48):
    verts = []
    for j in range(n + 1):
        theta = start + (end - start) * j / n
        for r, z in [(inner, bottom), (outer, bottom), (outer, top), (inner, top)]:
            verts.append((r * sin(theta), r * cos(theta), z))
    faces = []
    for j in range(n):
        a = j * 4
        for k in range(4):
            b = (k + 1) % 4
            faces.append((a + k, a + b, a + b + 4, a + k + 4))
    faces.extend([(3, 2, 1, 0), (n * 4, n * 4 + 1, n * 4 + 2, n * 4 + 3)])
    s.mesh(mat, verts, faces)


def tower(s, x, y, w, d, h, a, office, seed):
    rng = Random(seed)
    with s.at((x, y, 0.194), radians(a)):
        stone = rng.choice(["City", "City", "Stucco", "Travertine"])
        glass = rng.choice(["Glazing", "Pale glass", "Reflective"])
        stories = round(h / 0.222)
        step = h / stories
        if office:
            s.box(glass, (0, 0, h * 0.497), (w, d, h))
            for i in range(stories):
                z = i * step
                s.box(stone, (0, 0, z), (w + 0.04, d + 0.04, 0.031))
            for k in range(7):
                x1 = (k / 6 - 0.5) * w
                s.box(stone, (x1, -d / 2 - 0.012, h * 0.5), (0.02, 0.058, h))
            for sign in (-1, 1):
                for k in range(3):
                    s.box(stone, (sign * (w / 2 + 0.012), k * d * 0.5 - d * 0.5, h * 0.5), (0.054, 0.041, h))
            s.box(stone, (w * 0.4, 0, h * 0.5), (0.132, d + 0.105, h + 0.19))
            s.box(stone, (0, 0, h + 0.04), (w + 0.085, d + 0.133, 0.104))
            s.box("Stucco", (0, 0.04, h + 0.14), (w * 0.58, d * 0.65, 0.204))
        else:
            s.box(stone, (0, 0, h / 2), (w, d, h))
            s.box("Travertine", (-w * 0.273, -d * 0.5, h * 0.47), (w * 0.423, 0.049, h * 0.934))
            for i in range(1, stories):
                z = (i - 0.42) * step
                s.box("Fenestration", (0, -d * 0.501, z), (w * 0.896, 0.02, 0.112))
                s.box(stone, (0, -d * 0.546, z - 0.047), (w * 1.06, 0.163, 0.056))
                for sign in (-1, 1):
                    s.box("Fenestration", (sign * w * 0.501, 0.06, z), (0.02, d * 0.492, 0.109))
            for j in (-0.485, -0.169, 0.033, 0.481):
                s.box(stone, (j * w, -d * 0.525, h * 0.5), (0.055, 0.111, h))
            s.box(stone, (0, 0, h), (w + 0.104, d + 0.099, 0.072))
            s.box("City", (-w * 0.15, 0.044, h + 0.077), (w * 0.54, d * 0.677, 0.138))


def minaret(s, x, y, z, h, stone):
    with s.at((x, y, z), size=(h, h, h)):
        s.turn(
            stone,
            [
                (0, 0.081),
                (0.429, 0.071),
                (0.451, 0.102),
                (0.478, 0.102),
                (0.486, 0.069),
                (0.61, 0.062),
                (0.634, 0.094),
                (0.659, 0.094),
                (0.666, 0.058),
                (0.772, 0.05),
                (0.783, 0.076),
                (0.81, 0.076),
                (0.822, 0.061),
                (0.851, 0.063),
                (0.874, 0.057),
                (0.899, 0.035),
                (0.914, 0.017),
                (0.923, 0.027),
                (0.944, 0.021),
                (1, 0.003),
            ],
            12,
        )
        for ring in (0.458, 0.637, 0.78):
            s.cylinder(
                "Sandstone", (0, 0, ring), 0.104 if ring < 0.6 else 0.096 if ring < 0.76 else 0.083, 0.018, 12
            )
        for j in range(8):
            a = j * tau / 8
            with s.at(angle=a):
                s.box("Colonnade", (0, -0.063, 0.559), (0.027, 0.008, 0.071))
                s.box("Colonnade", (0, -0.055, 0.723), (0.022, 0.007, 0.053))


def arcade(s, x, y, z, w, h, d, stone, count, open_arch=False):
    step = w / count
    for j in range(count):
        with s.at((x - w / 2 + (j + 0.5) * step, y, z)):
            if not open_arch:
                s.box("Colonnade", (0, 0.014, h / 2), (step, 0.023, h))
            r = step * 0.39
            for k in (-1, 1):
                s.box(stone, (k * step * 0.446, 0, h / 2), (0.114 * step, d, h))
                # Pointed arches are cut out of the wall.
                verts = []
                for i in range(9):
                    a = i * pi / 16
                    xx = k * r * cos(a)
                    zz = h * 0.503 + 0.416 * h * sin(a) ** 1.5
                    for v in (-d / 2, d / 2):
                        verts.extend([(xx, v, zz), (xx, v, h)])
                faces = []
                for i in range(8):
                    a = 4 * i
                    sides = [
                        (a, a + 1, a + 5, a + 4),
                        (a + 3, a + 2, a + 6, a + 7),
                        (a + 2, a, a + 4, a + 6),
                        (a + 1, a + 3, a + 7, a + 5),
                    ]
                    faces.extend([tuple(reversed(f)) if k < 0 else f for f in sides])
                s.mesh(stone, verts, faces)


def charminar(s):
    stone = "Limestone"
    for i in range(4):
        with s.at(angle=i * pi / 2):
            arcade(s, 0, -0.578, 0, 1.15, 1.026, 0.198, stone, 1, True)
            s.box(stone, (0, -0.581, 1.037), (1.294, 0.232, 0.11))
            arcade(s, 0, -0.671, 1.091, 1.158, 0.241, 0.08, stone, 7)
            s.box("Travertine", (0, -0.598, 1.36), (1.288, 0.244, 0.061))
            s.box(stone, (0, -0.61, 1.432), (1.269, 0.213, 0.086))
            for j in range(9):
                s.box(stone, (-0.469 + j * 0.117, -0.655, 1.51), (0.064, 0.071, 0.083))
            minaret(s, 0.607, -0.607, 0, 2.52, stone)
    s.box("Limestone", (0, 0, 1.139), (1.274, 1.249, 0.145))


def dome(s, pos, r):
    with s.at(pos, size=(r, r, r)):
        s.turn(
            "Limestone",
            [
                (0, 1.095),
                (0.089, 1.095),
                (0.095, 0.96),
                (0.3, 0.94),
                (0.55, 0.858),
                (0.736, 0.722),
                (0.891, 0.562),
                (1.05, 0.281),
                (1.25, 0.102),
                (1.33, 0.11),
                (1.46, 0.057),
                (1.52, 0.084),
                (1.704, 0.01),
            ],
            20,
        )
        s.cylinder("Sandstone", (0, 0, 0.093), 1.121, 0.052, 20)


def heritage(s):
    s.box("City", (0, 0, 0.443), (2.534, 1.215, 0.886))
    for i in range(2):
        mouth = i * 0.42 + 0.055
        arcade(s, 0, -0.664, mouth, 2.554, 0.411, 0.125, "Limestone", 11)
        s.box("Limestone", (0, -0.616, mouth + 0.416), (2.65, 0.264, 0.074))
    s.box("City", (0, 0, 0.966), (2.64, 1.26, 0.058))
    for k in (-1, 1):
        dome(s, (k * 1.044, -0.365, 1.026), 0.19)
        minaret(s, k * 0.51, -0.46, 0.813, 1.015, "Limestone")
    s.box("City", (0, 0, 1.171), (0.956, 0.944, 0.408))
    arcade(s, 0, -0.531, 1, 0.95, 0.409, 0.131, "Limestone", 4)
    s.box("Limestone", (0, 0, 1.397), (1.05, 1.038, 0.068))
    dome(s, (0, 0, 1.426), 0.439)


def banks(s):
    rng = Random(98)
    s.group = "Necklace Road"
    # The skyline follows the curved perimeter, preserving the centre sightline.
    arc(s, "Quay", -1.384, 1.384, 7.53, 10.93, -0.046, 0.118, 120)
    arc(s, "Paving", -1.384, 1.384, 7.53, 10.927, 0.118, 0.169, 120)
    arc(s, "Limestone", -1.408, 1.408, 7.462, 7.651, 0.101, 0.217, 120)
    arc(s, "Sage", -1.33, 1.33, 7.947, 10.871, 0.171, 0.192, 100)
    for i in range(47):
        a = -1.358 + i * 0.059
        if -1.09 < a < -0.85 or 0.882 < a < 1.115:
            continue
        x, y = 7.88 * sin(a), 7.88 * cos(a)
        plant(s, (x, y, 0.20), rng.uniform(0.612, 1.048), i * 29, False)
    s.group = "Hyderabad"
    for i in range(32):
        a = -1.276 + i * 0.0823
        x, y = 10.185 * sin(a), 10.185 * cos(a)
        h = rng.uniform(0.592, 1.71) * (1.12 - abs(a) * 0.2)
        w = rng.uniform(0.614, 0.946)
        with s.at((x, y, 0.177), -a + rng.uniform(-0.22, 0.22)):
            s.box(rng.choice(["Limestone", "Stucco", "City"]), (0, 0, h / 2), (w, 1.146, h))
            s.box("City", (0.042, 0.103, h + 0.058), (w * 0.554, 0.76, 0.119))
    for i, t in enumerate(
        [
            (-9.11, 3.162, 0.821, 0.727, 1.154, -36, False),
            (-8.21, 4.768, 0.779, 0.966, 1.71, -28, False),
            (-7.296, 6.268, 0.715, 0.849, 1.953, -18, False),
            (-5.464, 7.815, 1.117, 0.805, 2.015, 18, False),
            (-4.816, 8.768, 0.854, 0.754, 2.831, 17, True),
            (-3.85, 8.744, 1.087, 0.952, 3.863, -22, True),
            (-3.416, 7.771, 1.078, 0.658, 1.682, -18, False),
            (-2.462, 9.126, 0.829, 0.791, 2.996, -14, True),
            (-1.736, 8.262, 0.942, 0.77, 1.994, 20, False),
            (-0.404, 9.012, 1.112, 0.845, 1.645, -22, False),
            (1.841, 8.426, 0.776, 0.78, 1.342, 21, False),
            (2.579, 9.411, 0.887, 1.269, 1.982, 22, True),
            (3.728, 8.496, 1.26, 1.092, 2.803, 29, True),
            (4.942, 8.283, 0.846, 1.039, 3.196, -18, False),
            (4.331, 7.367, 1.12, 0.891, 1.579, 17, False),
            (5.723, 7.047, 0.902, 0.756, 2.118, 19, False),
            (6.482, 6.514, 0.84, 0.821, 1.19, -21, False),
            (8.129, 4.661, 0.804, 0.846, 1.646, 18, False),
            (9.185, 3.74, 0.867, 0.819, 1.988, 36, True),
            (9.145, 2.871, 0.855, 0.726, 0.822, 19, False),
        ]
    ):
        tower(s, *t, i * 227 + 14)
    s.group = "Old City"
    with s.at((-6.53, 5.497, 0.195), radians(15), size=(1.205,) * 3):
        charminar(s)
    with s.at((6.776, 4.942, 0.195), radians(-17), size=(1.176,) * 3):
        heritage(s)

    # A fine outline behind each bank echoes the supplied line drawing.
    s.group = "Roof lines"
    for x, y, w, z, d in [
        (-5.559, 8.425, 1.881, 3.911, 0.713),
        (-4.113, 9.808, 1.65, 5.113, 0.743),
        (4.639, 9.021, 1.84, 3.624, 0.598),
        (6.216, 7.661, 1.553, 4.283, 0.794),
    ]:
        s.cord(
            "Bronze",
            [
                (x - w / 2, y, 0.431, 0.025),
                (x - w / 2, y, z - d, 0.025),
                (x + w / 2, y, z, 0.025),
                (x + w / 2, y, 0.431, 0.025),
            ],
            6,
            1,
        )
