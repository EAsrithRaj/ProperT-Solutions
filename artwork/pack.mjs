// One static, lightmapped draw call. Preserve glTF compatibility for future editing.
import { readFile, mkdir, writeFile } from "node:fs/promises";
import { MeshoptEncoder as encoder } from "meshoptimizer/encoder";
import sharp from "sharp";
import { fileURLToPath } from "node:url";

const file = (relative) => fileURLToPath(new URL(relative, import.meta.url));
await mkdir(file("../public/scene/"), { recursive: true });
await encoder.ready;

// Keep the original miniature and the hybrid monument in distinct output paths.
const hybrid = process.argv[2] === "hybrid";
const build = hybrid ? "build/hybrid" : "build";
const data = await readFile(file(`${build}/model.bin`));
const vertexCount = data.readUInt32LE(0);
const indexCount = data.readUInt32LE(4);
const positions = new Float32Array(data.buffer, data.byteOffset + 8, vertexCount * 5);
const indices = new Uint32Array(data.buffer, data.byteOffset + 8 + positions.byteLength, indexCount);
const [order, count] = encoder.reorderMesh(indices, true, true);
let statueCount = 0;
if (hybrid) {
  // The sculpture begins above the top of the lotus. Partition triangles
  // without duplicating the atlas, so the pedestal can stay fixed in the lake.
  const figure = [];
  const base = [];
  const aboveLotus = new Uint8Array(count);
  for (let i = 0; i < vertexCount; i++) {
    aboveLotus[order[i]] = Number(positions[i * 5 + 1] > 2.649);
  }
  for (let i = 0; i < indexCount; i += 3) {
    const tri = [indices[i], indices[i + 1], indices[i + 2]];
    const above = tri.map((index) => aboveLotus[index]);
    if (above.some(Boolean) !== above.every(Boolean)) throw Error("Triangle crosses the lotus joint");
    (above[0] ? figure : base).push(...tri);
  }
  if (!figure.length || !base.length) throw Error("Missing statue or pedestal");
  statueCount = figure.length;
  indices.set(figure);
  indices.set(base, statueCount);
}
const vertices = Buffer.alloc(count * 12);
const min = [Infinity, Infinity, Infinity],
  max = [-Infinity, -Infinity, -Infinity];
const radius = 12;
for (let i = 0; i < vertexCount; i++) {
  const offset = order[i] * 12;
  for (let d = 0; d < 3; d++) {
    const v = Math.round((positions[i * 5 + d] * 32767) / radius);
    vertices.writeInt16LE(v, offset + d * 2);
    min[d] = Math.min(v, min[d]);
    max[d] = Math.max(v, max[d]);
  }
  for (let d = 0; d < 2; d++) {
    const uv = Math.min(1, Math.max(0, positions[i * 5 + d + 3]));
    vertices.writeUInt16LE(Math.round(uv * 65535), offset + 8 + d * 2);
  }
}

const ext = "EXT_meshopt_compression";
const extensions = [ext, "KHR_mesh_quantization", "KHR_materials_unlit", "EXT_texture_webp"];
const compressed = [
  encoder.encodeGltfBuffer(vertices, count, 12, "ATTRIBUTES", 0),
  encoder.encodeGltfBuffer(
    new Uint8Array(indices.buffer, indices.byteOffset, indices.byteLength),
    indexCount,
    4,
    "TRIANGLES",
    0,
  ),
];
const texture = await sharp(file(`${build}/light.png`))
  .webp({ quality: 87, effort: 6, smartSubsample: true })
  .toBuffer();
const pad = (b, fill = 0) => Buffer.concat([b, Buffer.alloc((4 - (b.byteLength % 4)) % 4, fill)]);
const binary = Buffer.concat([...compressed.map((b) => pad(b)), pad(texture)]);
const byteAt = (n) => compressed.slice(0, n).reduce((a, b) => a + pad(b).byteLength, 0);
const manifest = {
  asset: { version: "2.0", generator: "ProperTsolutions · Blender / Cycles", copyright: "ProperTsolutions" },
  extensionsUsed: extensions,
  extensionsRequired: extensions,
  scene: 0,
  scenes: [{ nodes: [0] }],
  nodes: [{ name: "Hussain Sagar", mesh: 0, scale: [radius, radius, radius] }],
  meshes: [{ primitives: [{ attributes: { POSITION: 0, TEXCOORD_0: 1 }, indices: 2, material: 0 }] }],
  materials: [
    {
      name: "Sunlit stone",
      doubleSided: true,
      pbrMetallicRoughness: { baseColorTexture: { index: 0 } },
      extensions: { KHR_materials_unlit: {} },
    },
  ],
  textures: [{ sampler: 0, extensions: { EXT_texture_webp: { source: 0 } } }],
  samplers: [{ minFilter: 9729, magFilter: 9729, wrapS: 33071, wrapT: 33071 }],
  images: [{ bufferView: 2, mimeType: "image/webp" }],
  accessors: [
    { bufferView: 0, componentType: 5122, count, type: "VEC3", normalized: true, min, max },
    { bufferView: 0, byteOffset: 8, componentType: 5123, count, type: "VEC2", normalized: true },
    { bufferView: 1, componentType: 5125, count: indexCount, type: "SCALAR" },
  ],
  buffers: [
    { byteLength: binary.byteLength },
    { byteLength: vertices.byteLength + indices.byteLength, extensions: { [ext]: { fallback: true } } },
  ],
  bufferViews: [
    {
      buffer: 1,
      byteOffset: 0,
      byteLength: vertices.byteLength,
      byteStride: 12,
      target: 34962,
      extensions: {
        [ext]: {
          buffer: 0,
          byteOffset: 0,
          byteLength: compressed[0].length,
          byteStride: 12,
          count,
          mode: "ATTRIBUTES",
        },
      },
    },
    {
      buffer: 1,
      byteOffset: vertices.byteLength,
      byteLength: indices.byteLength,
      target: 34963,
      extensions: {
        [ext]: {
          buffer: 0,
          byteOffset: byteAt(1),
          byteLength: compressed[1].length,
          byteStride: 4,
          count: indexCount,
          mode: "TRIANGLES",
        },
      },
    },
    { buffer: 0, byteOffset: byteAt(2), byteLength: texture.length },
  ],
};
if (hybrid) {
  manifest.scenes[0].nodes = [0, 1];
  manifest.nodes[0].name = "Buddha";
  manifest.nodes.push({ ...manifest.nodes[0], name: "Pedestal", mesh: 1 });
  manifest.accessors[2].count = statueCount;
  manifest.accessors.push({
    ...manifest.accessors[2],
    byteOffset: statueCount * 4,
    count: indexCount - statueCount,
  });
  manifest.meshes.push({ primitives: [{ ...manifest.meshes[0].primitives[0], indices: 3 }] });
}
const words = (...u32) => Buffer.from(new Uint32Array(u32).buffer);
const json = pad(Buffer.from(JSON.stringify(manifest)), 32);
const glb = Buffer.concat([
  words(0x46546c67, 2, json.length + binary.length + 28, json.length, 0x4e4f534a),
  json,
  words(binary.length, 0x004e4942),
  binary,
]);
await writeFile(file(hybrid ? "../public/scene/monument.glb" : "../public/scene/hyderabad.glb"), glb);
console.log({ vertices: count, triangles: indexCount / 3, texture: texture.length, bytes: glb.length });
