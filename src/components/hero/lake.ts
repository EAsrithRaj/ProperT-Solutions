import { Matrix4, PlaneGeometry, ShaderMaterial } from "three";
import { Reflector } from "three/addons/objects/Reflector.js";

// The mirror is an actual second view of the models and the shore. Its view
// only changes while the figure or camera moves. Ripples use the cached view.
const reflection = {
  name: "Hussain Sagar",
  uniforms: {
    tDiffuse: { value: null },
    textureMatrix: { value: null },
    color: { value: null },
    time: { value: 0 },
    width: { value: 54 },
    pitch: { value: 0.156 },
  },
  vertexShader: /* glsl */ `
    uniform mat4 textureMatrix;
    varying vec4 projected;
    varying vec3 point;
    void main() {
      point = (modelMatrix * vec4(position, 1.)).xyz;
      projected = textureMatrix * vec4(position, 1.);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
    }
  `,
  fragmentShader: /* glsl */ `
    uniform float time;
    uniform float width;
    uniform float pitch;
    uniform sampler2D tDiffuse;
    varying vec4 projected;
    varying vec3 point;

    float hash(vec2 p) {
      vec3 a = fract(vec3(p.xyx) * .1031);
      a += dot(a, a.yzx + 33.33);
      return fract((a.x + a.y) * a.z);
    }
    float noise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      f = f*f*(3.-2.*f);
      return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),
                 mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),f.x),f.y);
    }

    void main() {
      vec2 p = point.xz;
      float distanceFromShore = smoothstep(-6.3, 13., p.y);
      float longWave = noise(p * vec2(.38, 2.1) + vec2(time * .09, -time * .68));
      float crossWave = noise(p * vec2(.88, 5.6) + vec2(-time * .17, time * 1.04));
      // The fine ripples break up along the crest instead of spanning the lake.
      float fineWave = noise(p * vec2(2.15, 10.) + vec2(time * .21, -time * 1.26));
      float r = length(p / vec2(1.18, 1.));
      float wake = sin(6. * r - time * 1.45) * exp(-abs(r - 3.5) * .8);
      float slope = .46*longWave + .35*crossWave + .19*fineWave - .5 + .046*wake;
      vec2 uv = projected.xy / projected.w;
      float shear = .76*crossWave + .24*fineWave - .5;
      uv += vec2(shear * mix(.14, .94, distanceFromShore) / width,
                 slope * mix(.018, .069, distanceFromShore));

      // Keep the near-bank silhouettes legible. Scatter them progressively
      // across the foreground ripples, with a longer tail down the water.
      float spread = mix(.0018, .010, distanceFromShore);
      vec2 blur = vec2(mix(.025, .15, distanceFromShore) / width, spread);
      vec4 mirror = texture2D(tDiffuse, uv)*.46;
      mirror += texture2D(tDiffuse, uv + blur)*.18;
      mirror += texture2D(tDiffuse, uv - blur)*.18;
      mirror += texture2D(tDiffuse, uv + vec2(blur.x, blur.y*2.6))*.12;
      mirror += texture2D(tDiffuse, uv - vec2(blur.x, blur.y*2.6))*.06;
      vec3 sky = mix(vec3(.37,.405,.40), vec3(.48,.50,.475), distanceFromShore);
      vec3 reflected = mirror.rgb + (1.-mirror.a)*sky;
      float facing = clamp(pitch + .23*slope, .08, .45);
      float fresnel = .03 + .97 * pow(1.-facing, 5.);
      vec3 base = mix(vec3(.038,.091,.096), vec3(.083,.141,.144), distanceFromShore);
      vec3 colour = mix(base, reflected, .32 + .61*fresnel);
      colour *= .74 + .26*smoothstep(3.,6.5,r);
      // Glints inherit the light already present in the reflection.
      float glint = smoothstep(.14, .40, slope + .12*(fineWave-.5));
      colour += reflected * glint * mix(.10,.32,distanceFromShore);
      colour += vec3(.037,.032,.026) * smoothstep(.57,.89,fineWave);
      colour += vec3(.037,.041,.037) * max(0., wake);
      float edge = smoothstep(.355, .468, abs(p.x/width - .032));
      float fade = smoothstep(-6.35, -6.03, p.y);
      gl_FragColor = vec4(colour, (1.-edge)*fade);
      #include <colorspace_fragment>
    }
  `,
};

export function makeLake(compact: boolean) {
  const resolution = compact ? 640 : 1280;
  const water = new Reflector(new PlaneGeometry(70, 26), {
    textureWidth: resolution,
    textureHeight: compact ? 384 : 420,
    multisample: 0,
    shader: reflection,
  });
  water.rotation.x = -Math.PI / 2;
  water.position.z = 6.65;
  const material = water.material as ShaderMaterial;
  material.transparent = true;
  material.depthWrite = false;
  water.renderOrder = 5;
  const view = new Matrix4();
  const projection = new Matrix4();
  const capture = water.onBeforeRender;
  let rotation = Infinity;
  const refresh = (angle: number) => {
    if (angle !== rotation) {
      rotation = angle;
      water.forceUpdate = true;
    }
  };
  water.onBeforeRender = (...args) => {
    const camera = args[2];
    if (!water.forceUpdate && camera.matrixWorld.equals(view) && camera.projectionMatrix.equals(projection)) return;
    view.copy(camera.matrixWorld);
    projection.copy(camera.projectionMatrix);
    // The visible sun is behind the HTML. Its reflection lives on layer 1.
    water.getReflectionCamera(camera).layers.enable(1);
    capture.apply(water, args);
  };
  return { water, material, refresh };
}
