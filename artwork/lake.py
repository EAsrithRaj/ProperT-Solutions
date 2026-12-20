"""Polished stone cutaway and gently rippled lake. The sun has a separate paint pass."""

from math import radians, tau

from city import arc


def lake(s):
    s.group = "Travertine edge"
    s.turn("Travertine", [(-0.459, 10.97), (-0.444, 11.005), (-0.104, 11.005)], 240, caps=False)
    for i in range(120):
        a = i * tau / 120
        arc(
            s,
            ("Paving", "Travertine", "Sandstone", "Travertine", "Limestone")[i % 5],
            a + 0.00023,
            a + tau / 120 - 0.00023,
            10.885,
            11.021,
            -0.435,
            0.028,
            3,
        )
    arc(s, "Limestone", 0, tau, 10.875, 11.019, 0.012, 0.036, 256)
    s.group = "Lake"
    water = s.surface("Hussain Sagar", (0.076, 0.172, 0.212), 0.046, 0.65)
    tree = water.node_tree
    link = tree.links.new
    shader = tree.nodes.get("Principled BSDF")
    shader.inputs["IOR"].default_value = 1.36
    coord = tree.nodes.new("ShaderNodeTexCoord")
    mapping = tree.nodes.new("ShaderNodeMapping")
    mapping.inputs["Scale"].default_value = (1.79, 16, 1)
    link(coord.outputs["Object"], mapping.inputs[0])
    noise = tree.nodes.new("ShaderNodeTexNoise")
    link(mapping.outputs[0], noise.inputs[0])
    noise.inputs["Scale"].default_value = 1.21
    noise.inputs["Detail"].default_value = 2.4
    bump = tree.nodes.new("ShaderNodeBump")
    bump.inputs["Strength"].default_value = 0.657
    bump.inputs["Distance"].default_value = 0.021
    link(noise.outputs[0], bump.inputs["Height"])
    link(bump.outputs[0], shader.inputs["Normal"])
    s.cylinder("Hussain Sagar", (0, 0, -0.029), 10.914, 0.058, 216)

    s.group = "Sun"
    disc = s.surface("Saffron", (1, 0.185, 0.02))
    tree = disc.node_tree
    link = tree.links.new
    coords = tree.nodes.new("ShaderNodeTexCoord")
    split = tree.nodes.new("ShaderNodeSeparateXYZ")
    link(coords.outputs["Generated"], split.inputs[0])
    ramp = tree.nodes.new("ShaderNodeValToRGB")
    ramp.color_ramp.elements[0].color = (2.6, 0.471, 0.018, 1)
    ramp.color_ramp.elements[1].color = (1.891, 0.066, 0.001, 1)
    link(split.outputs["Z"], ramp.inputs[0])
    emit = tree.nodes.new("ShaderNodeEmission")
    link(ramp.outputs[0], emit.inputs[0])
    link(emit.outputs[0], tree.nodes.get("Material Output").inputs[0])
    with s.at((4.077, 12, 5.194), tilt=radians(76)):
        s.cylinder("Saffron", (0, 0, 0), 3.22, 0.003, 192)
