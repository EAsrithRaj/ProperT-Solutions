"""Gibraltar Rock, stone reliefs, lotus mouldings and the lake promenade."""

from math import cos, pi, sin, tau
from random import Random


def plant(s, pos, h, seed, detail=True):
    rng = Random(seed)
    foliage = ["Sage", "Olive", "Leaf", "Banyan"]
    radius = h * rng.uniform(0.22, 0.38)
    x, y, z = pos
    s.cylinder("Branch", (x, y, z + h * 0.28), h * 0.026, h * 0.59, 7)
    top = z + h * 0.68
    layers = 9 if detail else 5
    primary = rng.randrange(4)
    for i in range(layers):
        t = i * 2.4
        k = 1 - (i / layers) ** 2
        offset = radius * rng.uniform(0.54, 0.82) * k
        dx, dy = offset * cos(t), offset * sin(t)
        size = radius * rng.uniform(0.44, 0.72) * (1 if detail else 1.17)
        if i < 3:
            s.cord("Branch", [(x, y, z + h * 0.26, 0.017 * h), (x + dx, y + dy, top, 0.012 * h)], 5, 1)
        tone = primary if rng.random() > 0.42 else rng.randrange(4)
        cz = top + (0.85 - k) * radius * rng.uniform(0.6, 0.96)
        # Irregular, overlapping crowns with faceted leaves at this scale.
        rows = []
        for j in range(6):
            a = (j / 5 - 0.5) * 3.05
            ring = []
            for n in range(9):
                b = tau * (n + j * 0.33) / 9
                rr = size * rng.uniform(0.72, 1.28)
                ring.append((x + dx + rr * sin(b) * cos(a), y + dy - rr * cos(b) * cos(a), cz + rr * sin(a)))
            rows.append(ring)
        s.rings(foliage[tone], rows, False)


def lotus(s):
    for i in range(32):
        a = i * tau / 32
        with s.at(angle=a):
            s.turn(
                "Granite",
                [
                    (2.115, 0.057, 0.032, 0, -1.254),
                    (2.171, 0.108, 0.089, 0, -1.253),
                    (2.318, 0.143, 0.123, 0, -1.326),
                    (2.401, 0.124, 0.088, 0, -1.379),
                    (2.465, 0.066, 0.052, 0, -1.394),
                    (2.487, 0.008, 0.009, 0, -1.399),
                ],
                10,
                True,
            )
            s.turn(
                "Limestone",
                [
                    (1.937, 0.01, 0.01, 0, -1.486),
                    (1.976, 0.115, 0.081, 0, -1.44),
                    (2.026, 0.134, 0.106, 0, -1.392),
                    (2.137, 0.063, 0.038, 0, -1.298),
                ],
                10,
                True,
            )
    s.turn(
        "Granite",
        [
            (1.895, 1.511),
            (1.935, 1.548),
            (2.018, 1.398),
            (2.126, 1.27),
            (2.338, 1.342),
            (2.445, 1.394),
            (2.507, 1.425),
            (2.541, 1.417),
            (2.566, 1.219),
            (2.601, 1.217),
            (2.621, 1.198),
            (2.625, 1.142),
            (2.648, 1.142),
        ],
        80,
    )


def rail(s, start, end, y, a=0):
    with s.at((0, 0, 0), angle=a):
        mid = (start + end) * 0.5
        s.box("Paving", (mid, y, 0.381), (end - start, 0.098, 0.096))
        s.box("Limestone", (mid, y, 0.625), (end - start, 0.122, 0.065))
        count = round((end - start) / 0.127)
        for i in range(1, count):
            x = start + (end - start) * i / count
            s.box("Limestone", (x, y, 0.511), (0.047, 0.052, 0.197))
        for x in (start, mid, end):
            s.box("Limestone", (x, y, 0.536), (0.151, 0.149, 0.366))
            s.box("Granite", (x, y, 0.711), (0.177, 0.164, 0.059))
            s.oval("Granite", (x, y, 0.781), (0.057, 0.057, 0.078), 8, 4)


def island(s):
    s.group = "Gibraltar Rock"
    # Three low terraces, carved waist and shallow relief panels.
    s.box("Quay", (0, 0, 0.033), (6.42, 5.28, 0.394))
    s.box("Paving", (0, 0, 0.248), (6.5, 5.37, 0.049))
    s.box("Limestone", (0, 0, 0.301), (6.536, 5.391, 0.061))
    s.box("Paving", (0, 0, 0.381), (4.367, 3.96, 0.141))
    s.box("Sandstone", (0, 0, 0.5), (4.121, 3.726, 0.117))
    s.box("Limestone", (0, 0, 0.584), (3.98, 3.624, 0.071))
    s.box("Paving", (0, 0, 0.694), (3.808, 3.468, 0.155))
    s.box("Granite", (0, 0, 0.795), (3.849, 3.514, 0.074))
    s.box("Sandstone", (0, 0, 0.899), (3.56, 3.291, 0.137))
    s.box("Paving", (0, 0, 0.982), (3.609, 3.329, 0.044))
    s.box("Limestone", (0, 0, 1.044), (3.696, 3.366, 0.08))
    s.box("Paving", (0, 0, 1.355), (3.419, 3.117, 0.562))
    s.box("Limestone", (0, 0, 1.634), (3.638, 3.3, 0.102))
    s.box("Granite", (0, 0, 1.709), (3.767, 3.42, 0.046))
    s.box("Sandstone", (0, 0, 1.784), (3.553, 3.247, 0.141))
    s.box("Limestone", (0, 0, 1.877), (3.666, 3.332, 0.081))
    for side in range(4):
        with s.at(angle=side * pi / 2):
            d, w = (1.562, 1.702) if side % 2 == 0 else (1.713, 1.56)
            for i in range(4):
                x = (i - 1.5) * w * 0.5
                s.box("Recess", (x, -d, 1.34), (w * 0.47, 0.041, 0.439))
                for j in range(5):
                    x1 = x + (j - 2) * w * 0.083
                    # A rhythm of shallow niches at miniature scale.
                    s.box("Sandstone", (x1, -d - 0.038, 1.314), (0.077, 0.062, 0.225))
                    s.oval("Sandstone", (x1, -d - 0.059, 1.447), (0.052, 0.05, 0.071), 7, 4)
                s.box("Limestone", (x, -d - 0.046, 1.13), (w * 0.46, 0.084, 0.056))
            for i in range(5):
                x = (i - 2) * w * 0.5
                s.box("Paving", (x, -d - 0.05, 1.358), (0.093, 0.142, 0.506))
                s.box("Limestone", (x, -d - 0.068, 1.57), (0.138, 0.16, 0.097))
                s.box("Limestone", (x, -d - 0.068, 1.123), (0.14, 0.16, 0.119))
    lotus(s)
    rail(s, -3.13, -0.77, -2.578)
    rail(s, 0.77, 3.13, -2.578)
    rail(s, -3.13, 3.13, -2.578, pi)
    for sign in (-1, 1):
        rail(s, -2.561, 2.561, -3.128, pi / 2 * sign)
        s.box("Paving", (sign * 0.798, -2.312, 0.594), (0.196, 1.375, 0.572))
        s.box("Limestone", (sign * 0.798, -2.308, 0.9), (0.205, 1.41, 0.06))
        for i in range(2):
            s.box("Paving", (sign * 2.531, 1.562 - i * 3.146, 0.464), (0.909, 1.103, 0.277))
            s.box("Limestone", (sign * 2.531, 1.562 - i * 3.146, 0.614), (0.933, 1.131, 0.066))
            for k in range(3):
                plant(
                    s,
                    (sign * (2.27 + k * 0.245), 1.573 - i * 3.146 - 0.26 * (k % 2), 0.55),
                    (0.82, 0.57, 1.011)[k] - 0.14 * i,
                    k + i * 11 + sign * 55,
                )
        for i in range(5):
            plant(s, (sign * 2.32, -0.821 + i * 0.41, 0.32), 0.427, i * 23 + sign * 3, False)
    for i in range(10):
        s.box(
            "Paving" if i % 2 else "Limestone",
            (0, -3.309 + i * 0.168, 0.032 + i * 0.097),
            (1.413, 0.205, 0.1),
        )
    # Separate cladding pieces catch light at the edge of the water.
    for j in range(2):
        with s.at(angle=j * pi):
            for i in range(12):
                s.box("Quay" if i % 3 else "Paving", (-2.94 + i * 0.535, -2.658, 0.112), (0.53, 0.048, 0.202))
            for i in range(10):
                s.box("Quay" if i % 4 else "Paving", (3.223, -2.376 + i * 0.528, 0.112), (0.049, 0.52, 0.202))
