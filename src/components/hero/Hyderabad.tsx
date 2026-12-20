"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  CircleGeometry,
  Color,
  Float32BufferAttribute,
  type Group,
  MathUtils,
  OrthographicCamera,
} from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { makeWater } from "./water";

interface ViewProps {
  active: boolean;
  compact: boolean;
  onReady: () => void;
  onFailure: () => void;
}

const degree = Math.PI / 180;
const targetHeight = 3.95;

function Sunrise() {
  const disc = useMemo(() => {
    const geometry = new CircleGeometry(3.22, 128);
    const positions = geometry.getAttribute("position");
    const top = new Color("#f36620"),
      base = new Color("#ffac64");
    const colours = [];
    for (let i = 0; i < positions.count; i++) {
      const t = positions.getY(i) / 6.44 + 0.5;
      colours.push(...base.clone().lerp(top, t).toArray());
    }
    geometry.setAttribute("color", new Float32BufferAttribute(colours, 3));
    return geometry;
  }, []);
  return (
    <mesh geometry={disc} position={[4.077, 5.194, -12]} rotation={[-14 * degree, 0, 0]}>
      <meshBasicMaterial vertexColors />
    </mesh>
  );
}

// Share the downloaded model across homepage visits. A later visit may retry a failed load.
let source: Promise<Group> | undefined;

function loadModel() {
  return (source ??= new GLTFLoader()
    .setMeshoptDecoder(MeshoptDecoder)
    .loadAsync("/scene/hyderabad.glb")
    .then((model) => model.scene)
    .catch((error) => {
      source = undefined;
      throw error;
    }));
}

function Diorama({ active, compact, onReady, onFailure, scene }: ViewProps & { scene: Group }) {
  const { water, material } = useMemo(() => makeWater(compact), [compact]);
  const renderer = useThree((state) => state.gl);
  const element = renderer.domElement;
  const size = useThree((state) => state.size);
  const dpr = useThree((state) => state.viewport.dpr);
  const invalidate = useThree((state) => state.invalidate);
  const pointer = useRef({ x: 0, y: 0 });
  const motion = useRef({ x: 0, y: 0, time: 0 });

  useLayoutEffect(() => {
    // Three floors the canvas size but rounds the viewport. Use the allocated
    // pixel dimensions so even the first frame after a resize fits in Firefox.
    renderer.setViewport(0, 0, element.width / dpr, element.height / dpr);
  }, [renderer, element, size, dpr]);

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

  useEffect(
    () => () => {
      water.dispose();
      water.geometry.dispose();
    },
    [water],
  );

  useEffect(() => {
    if (!active) return;
    const move = (event: PointerEvent) => {
      const rect = element.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      pointer.current = { x: x * 2 - 1, y: 1 - y * 2 };
    };
    const reset = () => {
      pointer.current = { x: 0, y: 0 };
    };
    element.addEventListener("pointermove", move);
    element.addEventListener("pointerleave", reset);
    element.addEventListener("pointercancel", reset);
    // Only animate while the scene is visible. Idle water needs fewer frames.
    let last = 0,
      frame: number;
    function tick(now: number) {
      const distance =
        Math.abs(pointer.current.x - motion.current.x) + Math.abs(pointer.current.y - motion.current.y);
      const interval = distance > 0.01 ? 0 : compact ? 50 : 1000 / 30;
      if (now - last >= interval - 1) {
        last = now;
        invalidate();
      }
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      element.removeEventListener("pointermove", move);
      element.removeEventListener("pointerleave", reset);
      element.removeEventListener("pointercancel", reset);
    };
  }, [active, element, compact, invalidate]);

  useFrame(({ camera, size }, delta) => {
    const dt = active ? Math.min(delta, 0.065) : 0;
    const m = motion.current;
    m.x = MathUtils.damp(m.x, pointer.current.x, 4.6, dt);
    m.y = MathUtils.damp(m.y, pointer.current.y, 4.6, dt);
    if (Math.abs(m.x - pointer.current.x) < 0.0001) m.x = pointer.current.x;
    if (Math.abs(m.y - pointer.current.y) < 0.0001) m.y = pointer.current.y;
    m.time += dt;
    material.uniforms.time.value = m.time;
    const angle = m.x * 4.6 * degree;
    const pitch = (14 + m.y * 1.7) * degree;
    const lens = camera as OrthographicCamera;
    lens.position.set(
      50 * Math.sin(angle) * Math.cos(pitch),
      targetHeight + 50 * Math.sin(pitch),
      50 * Math.cos(angle) * Math.cos(pitch),
    );
    lens.lookAt(0, targetHeight, 0);
    lens.zoom = size.width / 23;
    lens.updateProjectionMatrix();
  });

  return (
    <>
      <primitive object={scene} dispose={null} />
      <primitive object={water} />
      <Sunrise />
    </>
  );
}

export default function Hyderabad(props: ViewProps) {
  const [scene, setScene] = useState<Group>();
  const { onFailure } = props;
  useEffect(() => {
    let current = true;
    loadModel().then(
      (model) => {
        if (current) setScene(model.clone());
      },
      () => {
        if (current) onFailure();
      },
    );
    return () => {
      current = false;
    };
  }, [onFailure]);

  if (!scene) return null;
  return (
    <Canvas
      orthographic
      flat
      frameloop="demand"
      dpr={props.compact ? [1.75, 2] : [1.35, 1.75]}
      camera={{ near: 0.1, far: 100, position: [0, 16, 48] }}
      gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
    >
      <Diorama {...props} scene={scene} />
    </Canvas>
  );
}
