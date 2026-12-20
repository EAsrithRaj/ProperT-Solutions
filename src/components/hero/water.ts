import { CircleGeometry, Matrix4, ShaderMaterial } from "three";
import { Reflector } from "three/addons/objects/Reflector.js";

// Render the real skyline from a mirrored camera, then perturb its reflection in
// two directions. The ripples move in world space, independently of the camera.
const reflection = {
  name: "Hussain Sagar",
  uniforms: {
    color: { value: null },
    tDiffuse: { value: null },
    textureMatrix: { value: null },
    time: { value: 0 },
  },
  vertexShader: /* glsl */ `
    uniform mat4 textureMatrix;
    varying vec4 reflected;
    varying vec2 point;
    void main() {
      point = position.xy;
      reflected = textureMatrix * vec4(position,1.);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
    }
  `,
  fragmentShader: /* glsl */ `
    uniform float time;
    uniform sampler2D tDiffuse;
    varying vec4 reflected;
    varying vec2 point;
    float hash(vec2 p) {
      vec3 p3 = fract(vec3(p.xyx) * .1031);
      p3 += dot(p3,p3.yzx + 33.33);
      return fract((p3.x+p3.y)*p3.z);
    }
    float noise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      f = f*f*(3.-2.*f);
      return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),
                 mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),f.x),f.y);
    }
    void main() {
      vec2 p = point;
      float a = noise(p*vec2(1.8,7.2)+vec2(time*.42,time*.34));
      float b = noise(p*vec2(3.1,11.)+vec2(-time*.27,time*.65));
      float ripple = (a+b-1.);
      vec2 uv = reflected.xy/reflected.w + vec2(b-.5,ripple)*vec2(.0065,.018);
      vec4 mirror = texture2D(tDiffuse,uv)*.36;
      mirror += texture2D(tDiffuse,uv+vec2(.001,.007))*.21;
      mirror += texture2D(tDiffuse,uv-vec2(.001,.007))*.21;
      mirror += texture2D(tDiffuse,uv+vec2(.0027,.017))*.11;
      mirror += texture2D(tDiffuse,uv-vec2(.0027,.017))*.11;
      vec3 sky = vec3(.41,.48,.51);
      vec3 colour = mirror.rgb + (1.-mirror.a)*sky;
      vec3 lake = mix(vec3(.049,.116,.129),colour, .33 + .109*ripple);
      float spark = smoothstep(.43,.79,ripple);
      float shade = smoothstep(2.8,5.45,length(p+vec2(.24,.76)));
      lake *= .66 + .34*shade;
      lake += vec3(1.,.89,.69)*spark*.097;
      gl_FragColor=vec4(lake,1.);
      #include <colorspace_fragment>
    }
  `,
};

export function makeWater(compact: boolean) {
  const size = compact ? 384 : 768;
  const water = new Reflector(new CircleGeometry(10.91, 180), {
    textureWidth: size,
    textureHeight: Math.round(size * 0.7),
    multisample: 0,
    color: 0x6f878a,
    shader: reflection,
  });
  water.rotation.x = -Math.PI / 2;
  // The sky, shore and statue are fixed. Reuse the previous reflected view
  // while only the ripple shader is changing, halving the idle draw count.
  const view = new Matrix4(),
    projection = new Matrix4();
  const capture = water.onBeforeRender;
  water.onBeforeRender = (...args) => {
    const camera = args[2];
    if (camera.matrixWorld.equals(view) && camera.projectionMatrix.equals(projection)) return;
    view.copy(camera.matrixWorld);
    projection.copy(camera.projectionMatrix);
    capture.apply(water, args);
  };
  const material = water.material as ShaderMaterial;
  return { water, material };
}
