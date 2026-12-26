"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  Color,
  Group,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  OrthographicCamera,
  SRGBColorSpace,
  Texture,
  TextureLoader,
} from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { makeLake } from "./lake";

interface ViewProps {
  active: boolean;
  compact: boolean;
  onReady: () => void;
  onFailure: () => void;
}

// Each plate has an independent depth. The dimensions are fractions of the
// visible width, with the height derived from the original image aspect ratio.
const plates = [
  { name: "durgam-cheruvu", x: .205, width: .288, z: -9.4, base: -.49 },
  { name: "golconda", x: -.099, width: .253, z: -8.4, base: -.18 },
  { name: "osmania", x: .116, width: .234, z: -7.5, base: -.17 },
  { name: "charminar", x: -.226, width: .121, z: -7.1, base: -.12 },
  { name: "clock-tower", x: .371, width: .145, z: -6.8, base: -.20 },
  { name: "shore", x: .048, width: .776, z: -6.35, base: -.33 },
];
const height = 13.5;
const pitch = MathUtils.degToRad(9);
const maxTurn = MathUtils.degToRad(3);

// Match the soft edge of the CSS sun in the reflection pass and avoid
// projecting a hard orange disc across the much narrower mobile lake.
const sunVertex = /* glsl */ `
  varying vec2 sunUV;
  void main() {
    sunUV = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
  }
`;
const sunFragment = /* glsl */ `
  uniform vec3 sunColor;
  uniform float strength;
  varying vec2 sunUV;
  void main() {
    float edge = 1. - length(sunUV * 2. - 1.);
    float glow = smoothstep(.0, .42, edge) * smoothstep(.04, .86, sunUV.y);
    gl_FragColor = vec4(sunColor, glow * strength);
    #include <colorspace_fragment>
  }
`;

interface Artwork {
  model: Group;
  textures: Texture[];
}
let source: Promise<Artwork> | undefined;
function loadArtwork() {
  const loader = new TextureLoader();
  return (source ??= Promise.all([
    new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync("/scene/monument.glb"),
    Promise.all(plates.map(({ name }) => loader.loadAsync(`/scene/landmarks/${name}.webp`))),
  ]).then(([model, textures]) => {
    if (!model.scene.getObjectByName("Buddha") || !model.scene.getObjectByName("Pedestal")) {
      throw new Error("Missing monument geometry");
    }
    for (const texture of textures) {
      texture.colorSpace = SRGBColorSpace;
      texture.anisotropy = 4;
    }
    return { model: model.scene, textures };
  }).catch((error) => {
    source = undefined;
    throw error;
  }));
}

function LandmarkView({ active, compact, onReady, onFailure, artwork }: ViewProps & { artwork: Artwork }) {
  const renderer = useThree((s) => s.gl);
  const element = renderer.domElement;
  const size = useThree((s) => s.size);
  const dpr = useThree((s) => s.viewport.dpr);
  const invalidate = useThree((s) => s.invalidate);
  const lens = useThree((s) => s.camera) as OrthographicCamera;
  const lake = useMemo(() => makeLake(compact), [compact]);
  const model = useMemo(() => {
    const group = artwork.model.clone();
    // Slightly deepen the cool shadow on the carved stone against the bright sky.
    group.traverse((object) => {
      if (object instanceof Mesh) {
        const material = (object.material as MeshBasicMaterial).clone();
        material.color.setRGB(.83, .83, .83);
        object.material = material;
      }
    });
    return group;
  }, [artwork]);
  const statue = model.getObjectByName("Buddha") as Mesh;
  const sun = useRef<Mesh>(null);
  const sunUniforms = useMemo(() => ({ sunColor: { value: new Color() }, strength: { value: 0 } }), []);
  const shoreline = useRef<Group>(null);
  const motion = useRef({ pointer: 0, x: 0, time: 0 });
  const width = height * size.width / size.height;

  useLayoutEffect(() => {
    if (!size.height || !size.width) return;
    renderer.setViewport(0, 0, element.width / dpr, element.height / dpr);
    lens.zoom = size.height / height;
    const focus = 4.65;
    lens.position.set(0, focus + 50 * Math.sin(pitch), 50 * Math.cos(pitch));
    lens.lookAt(0, focus, 0);
    lens.updateProjectionMatrix();
    lake.material.uniforms.width.value = width;
    lake.water.scale.x = Math.max(1, width / 68);
    lake.material.uniforms.pitch.value = Math.sin(pitch);
    if (sun.current) {
      sun.current.layers.set(1);
      sunUniforms.sunColor.value.set(getComputedStyle(element).getPropertyValue("--orange").trim());
      sunUniforms.strength.value = compact ? .35 : .60;
    }
    lake.water.forceUpdate = true;
    invalidate();
  }, [renderer, element, size, dpr, width, lens, lake, invalidate, compact, sunUniforms]);

  useEffect(() => {
    element.addEventListener("webglcontextlost", onFailure);
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(onReady);
    });
    return () => {
      cancelAnimationFrame(frame);
      element.removeEventListener("webglcontextlost", onFailure);
    };
  }, [element, onReady, onFailure]);

  useEffect(() => () => {
    model.traverse((object) => {
      if (object instanceof Mesh) object.material.dispose();
    });
  }, [model]);

  useEffect(() => () => {
    lake.water.dispose();
    lake.water.geometry.dispose();
  }, [lake]);

  useEffect(() => {
    if (!active) return;
    const move = (event: Event) => {
      const rect = element.getBoundingClientRect();
      motion.current.pointer = MathUtils.clamp(((event as PointerEvent).clientX - rect.left) / rect.width * 2 - 1, -1, 1);
    };
    const reset = () => { motion.current.pointer = 0; };
    const hero = element.closest(".hero") ?? element;
    hero.addEventListener("pointermove", move);
    hero.addEventListener("pointerleave", reset);
    hero.addEventListener("pointercancel", reset);
    hero.addEventListener("pointerup", reset);
    let last = 0;
    let frame: number;
    const tick = (now: number) => {
      const { pointer, x } = motion.current;
      const interval = Math.abs(pointer - x) > .005 ? 0 : compact ? 1000 / 18 : 1000 / 24;
      if (now - last >= interval - 1) {
        last = now;
        invalidate();
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", reset);
      hero.removeEventListener("pointercancel", reset);
      hero.removeEventListener("pointerup", reset);
    };
  }, [active, element, compact, invalidate]);

  useFrame((_, delta) => {
    if (!active) return;
    const m = motion.current;
    const dt = Math.min(delta, .08);
    m.x = MathUtils.damp(m.x, m.pointer, 4.4, dt);
    if (Math.abs(m.pointer - m.x) < .005) m.x = m.pointer;
    m.time += dt;
    statue.rotation.y = maxTurn * m.x;
    if (shoreline.current) {
      for (const plate of shoreline.current.children) {
        plate.position.x = plate.userData.x + m.x * plate.position.z * .018;
      }
    }
    lake.material.uniforms.time.value = m.time;
    lake.refresh(m.x);
  });

  return (
    <>
      <primitive object={model} dispose={null} />
      <mesh ref={sun} position={[0, 5.7, -11]} renderOrder={-1}>
        <circleGeometry args={[5.65, 96]} />
        <shaderMaterial
          uniforms={sunUniforms}
          vertexShader={sunVertex}
          fragmentShader={sunFragment}
          transparent
          depthWrite={false}
        />
      </mesh>
      <group ref={shoreline}>
        {plates.map((plate, i) => {
          const map = artwork.textures[i];
          const trees = plate.name === "shore";
          const fixedScale = trees || plate.name === "clock-tower" || plate.name === "durgam-cheruvu";
          const foregroundScale = Math.min(compact ? 1.24 : 1.15, Math.max(1, 44 / width));
          const w = plate.width * width * (fixedScale ? 1 : foregroundScale);
          const { height: imageHeight, width: imageWidth } = map.image as HTMLImageElement;
          const h = w * imageHeight / imageWidth * (trees ? .55 : 1);
          return (
            <mesh key={plate.name} name={plate.name}
              position={[plate.x * width, h / 2 + plate.base, plate.z]} userData={{ x: plate.x * width }} renderOrder={i}>
              <planeGeometry args={[w, h]} />
              <meshBasicMaterial map={map} transparent depthWrite={false} alphaTest={.025} />
            </mesh>
          );
        })}
      </group>
      <primitive object={lake.water} />
    </>
  );
}

export default function LakeScene(props: ViewProps) {
  const [artwork, setArtwork] = useState<Artwork>();
  const { onFailure } = props;
  useEffect(() => {
    let current = true;
    loadArtwork().then(
      (assets) => { if (current) setArtwork(assets); },
      () => { if (current) onFailure(); },
    );
    return () => { current = false; };
  }, [onFailure]);
  if (!artwork) return null;
  return (
    <Canvas
      orthographic flat frameloop="demand"
      dpr={props.compact ? [1.5, 2] : [1.25, 1.5]}
      camera={{ near: .1, far: 110, position: [0, 13, 49] }}
      gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
    >
      <LandmarkView {...props} artwork={artwork} />
    </Canvas>
  );
}
