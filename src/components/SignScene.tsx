"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { SVGLoader } from "three/addons/loaders/SVGLoader.js";
import { markParts, type MarkPart } from "@/content/mark";

/**
 * The logo as an enamel sign on a sunlit wall.
 * One unit is one unit of the logo's 200 x 200 artwork. The wall is the plane z = 0.
 *
 * Wall light and shadows are baked into two small textures, so a phone draws soft shadows for free:
 *   light.webp   window light on an empty wall, 1024 x 640 units
 *   shadow.webp  one shadow per part in the red, green and blue channels, 320 x 320 units, stored as a square root
 */
const FOV = 24;
const TAN = Math.tan(((FOV / 2) * Math.PI) / 180);
const SIGN = 196; // height of the logo in units
const DEPTH = 26;
const LOCK_MS = 1900;

// The colours of the official on-dark logo.
const parts: { id: MarkPart; color: string; out: [number, number] }[] = [
  { id: "marigold", color: "#FFB31A", out: [0.35, 1] },
  { id: "peacock", color: "#19A7B0", out: [0.95, -0.55] },
  { id: "ink", color: "#F3F7F8", out: [-1, -0.35] },
];

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (v: number) => clamp(v) ** 2 * (3 - 2 * clamp(v));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** Parts open a little, then slide home and stop dead. Returns the gap in units. */
function lockGap(ms: number): number {
  const t = clamp(ms / LOCK_MS);
  if (t < 0.34) return 30 * smooth(t / 0.34);
  return 30 * (1 - clamp((t - 0.34) / 0.66)) ** 3;
}

const wallVertex = /* glsl */ `
  varying vec2 p;
  void main() { p = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
const wallFragment = /* glsl */ `
  uniform sampler2D light, shade; uniform vec2 o0, o1, o2; uniform vec3 paint; varying vec2 p;
  float s(vec2 o, int c) {
    vec2 u = (p - o) / 320.0 + 0.5;
    vec2 e = smoothstep(vec2(0.0), vec2(0.04), u) * smoothstep(vec2(0.0), vec2(0.04), 1.0 - u);
    vec3 v = texture2D(shade, u).rgb;
    float r = c == 0 ? v.r : c == 1 ? v.g : v.b;
    return mix(1.0, r * r, e.x * e.y);
  }
  void main() {
    float l = pow(texture2D(light, p / vec2(1024.0, 640.0) + 0.5).r, 3.4) * 1.12;
    gl_FragColor = vec4(paint * l * s(o0, 0) * s(o1, 1) * s(o2, 2), 1.0);
    #include <colorspace_fragment>
  }`;

const windowFragment = /* glsl */ `
  uniform sampler2D a, b; uniform vec4 fa, fb; uniform float w; varying vec2 p;
  vec3 pick(sampler2D t, vec4 f) { return texture2D(t, f.xy + p / 118.0 * f.zw).rgb; }
  void main() {
    float edge = smoothstep(-6.0, 6.0, mix(-90.0, 90.0, w) - (p.x * 0.8 + p.y * 0.6));
    vec3 c = mix(pick(a, fa), pick(b, fb), edge);
    float rim = smoothstep(57.0, 44.0, max(abs(p.x), max(abs(p.x * 0.5 + p.y * 0.866), abs(p.x * 0.5 - p.y * 0.866))) + 7.0);
    gl_FragColor = vec4(c * mix(0.55, 1.0, rim), 1.0);
    #include <colorspace_fragment>
  }`;

/** What the window shows: centre and size of the crop in each picture. The first one is the view we pass through. */
const views: { src: string; frame: [number, number, number, number] }[] = [
  { src: "/hero/temple.webp", frame: [0.5, 0.5, 1, 1 / 1.08] },
  { src: "/clipgenius/editor.webp", frame: [0.493, 0.6, 0.3, 0.48] },
  { src: "/bhaktinagari/ganga-ghat.webp", frame: [0.5, 0.4, 1, 0.474] },
];

function useTexture(src: string, srgb: boolean, onLoad: () => void) {
  return useMemo(() => {
    const t = new THREE.TextureLoader().load(src, onLoad);
    if (srgb) t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    return t;
    // eslint-disable-next-line react-hooks/exhaustive-deps -- load once per file
  }, [src, srgb]);
}

/** A bright room with one tall window, used only for reflections in the enamel. */
function roomTexture(gl: THREE.WebGLRenderer): THREE.Texture {
  const room = new THREE.Scene();
  const flat = (c: string, k: number) => new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: THREE.DoubleSide });
  room.add(new THREE.Mesh(new THREE.BoxGeometry(20, 20, 12), flat("#9fb6ba", 0.42)));
  for (let i = 0; i < 3; i++) {
    const pane = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 6), flat("#fff8ea", 6));
    pane.position.set(-9.8, 2, -3 + i * 2.9);
    pane.rotation.y = Math.PI / 2;
    room.add(pane);
  }
  const top = new THREE.Mesh(new THREE.PlaneGeometry(14, 3), flat("#ffffff", 2.4));
  top.position.set(0, 9.8, 2);
  top.rotation.x = Math.PI / 2;
  room.add(top);
  const pmrem = new THREE.PMREMGenerator(gl);
  const texture = pmrem.fromScene(room, 0.03).texture;
  pmrem.dispose();
  return texture;
}

type Props = { onReady: () => void; onSlow: () => void };

function Sign({ onReady, onSlow }: Props) {
  const { gl, camera, invalidate, setDpr, size } = useThree();
  const groups = useRef<(THREE.Mesh | null)[]>([]);
  const wall = useRef<THREE.ShaderMaterial>(null);
  const win = useRef<THREE.ShaderMaterial>(null);
  const state = useRef({ loaded: 0, start: 0, view: 0, next: 0, wipe: 0, held: 0, px: 0, py: 0, tx: 0, ty: 0, box: { x: 0, y: 0, k: 1 }, pass: 1, progress: 0, seen: true, frames: 0, checked: false });

  const count = () => {
    state.current.loaded++;
    invalidate();
  };
  const light = useTexture("/hero/light.webp", false, count);
  const shade = useTexture("/hero/shadow.webp", false, count);
  const v0 = useTexture(views[0].src, true, count);
  const v1 = useTexture(views[1].src, true, count);
  const v2 = useTexture(views[2].src, true, count);
  const pictures = useMemo(() => [v0, v1, v2], [v0, v1, v2]);

  const shapes = useMemo(
    () =>
      parts.map(({ id }) => {
        // The matrix centres the artwork and turns SVG's downward y the right way up.
        const svg = `<svg xmlns="http://www.w3.org/2000/svg"><path transform="matrix(1 0 0 -1 -100 100)" d="${markParts[id]}"/></svg>`;
        const shape = new SVGLoader().parse(svg).paths[0].toShapes()[0];
        const g = new THREE.ExtrudeGeometry(shape, { depth: DEPTH, bevelEnabled: true, bevelThickness: 2.2, bevelSize: 1.7, bevelOffset: -1.7, bevelSegments: 4, curveSegments: 6 });
        return g;
      }),
    [],
  );
  const pane = useMemo(() => {
    const s = new THREE.Shape();
    for (let i = 0; i < 6; i++) {
      const a = Math.PI / 2 + (i * Math.PI) / 3;
      s[i ? "lineTo" : "moveTo"](Math.cos(a) * 66, Math.sin(a) * 66);
    }
    return new THREE.ShapeGeometry(s);
  }, []);
  const wallUniforms = useMemo(
    () => ({ light: { value: light }, shade: { value: shade }, o0: { value: new THREE.Vector2() }, o1: { value: new THREE.Vector2() }, o2: { value: new THREE.Vector2() }, paint: { value: new THREE.Color("#00707A") } }),
    [light, shade],
  );
  const winUniforms = useMemo(
    () => ({ a: { value: v0 }, b: { value: v1 }, fa: { value: new THREE.Vector4(...views[0].frame) }, fb: { value: new THREE.Vector4(...views[1].frame) }, w: { value: 0 } }),
    [v0, v1],
  );

  // Where the sign sits comes from the page layout, so the still picture and the live scene always agree.
  useEffect(() => {
    const hero = gl.domElement.closest<HTMLElement>(".hero");
    const box = hero?.querySelector<HTMLElement>(".sign-box");
    const pass = hero?.querySelector<HTMLElement>(".hero-pass");
    if (!hero || !box || !pass) return;
    const s = state.current;
    const measure = () => {
      const page = hero.getBoundingClientRect();
      const r = box.getBoundingClientRect();
      s.box = { x: r.left - page.left + r.width / 2, y: r.top - page.top + r.height / 2, k: Math.min(r.height, r.width * 1.03) / SIGN };
      s.pass = pass.offsetHeight + innerHeight * 0.25;
      scroll();
    };
    const scroll = () => {
      s.progress = clamp((-hero.getBoundingClientRect().top - innerHeight * 0.12) / s.pass);
      invalidate();
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      s.tx = e.clientX / innerWidth - 0.5;
      s.ty = e.clientY / innerHeight - 0.5;
      invalidate();
    };
    const watch = new IntersectionObserver(([e]) => {
      s.seen = e.isIntersecting;
      invalidate();
    });
    watch.observe(gl.domElement);
    const fit = new ResizeObserver(measure);
    fit.observe(box);
    fit.observe(gl.domElement);
    fit.observe(pass);
    addEventListener("scroll", scroll, { passive: true });
    addEventListener("pointermove", move, { passive: true });
    const change = setInterval(() => {
      if (s.seen && s.progress === 0 && performance.now() > s.start + 3600 && s.start && !document.hidden) {
        s.next = (s.view + 1) % views.length;
        invalidate();
      }
    }, 4200);
    return () => {
      watch.disconnect();
      fit.disconnect();
      removeEventListener("scroll", scroll);
      removeEventListener("pointermove", move);
      clearInterval(change);
    };
  }, [gl, invalidate]);

  useFrame((_, delta) => {
    const s = state.current;
    if (!s.seen || s.loaded < 5 || !wall.current || !win.current) return;
    const now = performance.now();
    if (!s.start) {
      s.start = now + 350; // hold the locked pose while the still picture fades away
      onReady();
    }
    const dt = Math.min(delta, 0.05);
    let busy = now < s.start + LOCK_MS + 50;

    // The lock doubles as a speed test. Slow: fewer pixels. Very slow: keep the still picture.
    if (now > s.start) s.frames++;
    if (!s.checked && now > s.start + LOCK_MS) {
      s.checked = true;
      const ms = (now - s.start) / s.frames;
      if (ms > 70) onSlow();
      else if (ms > 28) setDpr(1);
    }

    // Lock
    const gap = lockGap(now - s.start);
    const offsets = [wallUniforms.o0, wallUniforms.o1, wallUniforms.o2];
    parts.forEach(({ out }, i) => {
      groups.current[i]?.position.set(out[0] * gap, out[1] * gap, 1);
      offsets[i].value.set(out[0] * gap, out[1] * gap);
    });

    // Window picture
    if (s.progress > 0.01 && s.next !== 0) s.next = 0;
    if (s.next !== s.view || s.wipe > 0) {
      const u = win.current.uniforms;
      if (s.wipe === 0) {
        u.b.value = pictures[s.next];
        u.fb.value.set(...views[s.next].frame);
        s.held = s.next;
      }
      s.wipe = Math.min(1, s.wipe + dt * (s.progress > 0.01 ? 4 : 1.25));
      if (s.wipe >= 1) {
        s.view = s.held;
        u.a.value = pictures[s.view];
        u.fa.value.set(...views[s.view].frame);
        s.wipe = 0;
      }
      u.w.value = smooth(s.wipe);
      busy = true;
    }

    // Camera: from beside the sign, round to the front, then through the opening
    const ease = 1 - Math.exp(-dt * 6);
    s.px += (s.tx - s.px) * ease;
    s.py += (s.ty - s.py) * ease;
    if (Math.abs(s.tx - s.px) + Math.abs(s.ty - s.py) > 0.002) busy = true;
    const turn = smooth(s.progress / 0.62);
    const go = smooth((s.progress - 0.22) / 0.78);
    const { width: W, height: H } = size;
    const far = H / (2 * TAN * s.box.k);
    const near = Math.min(86 / (2 * TAN * (W / H)), 84 / (2 * TAN));
    const d = Math.exp(mix(Math.log(far), Math.log(near), go));
    const dir = new THREE.Vector3(mix(-0.34 + s.px * 0.16, 0, turn), mix(-0.13 - s.py * 0.12, 0, turn), 1).normalize();
    const cam = camera as THREE.PerspectiveCamera;
    cam.position.copy(dir.multiplyScalar(d));
    cam.lookAt(0, 0, 0);
    const place = 1 - smooth(s.progress / 0.7);
    cam.setViewOffset(W, H, (W / 2 - s.box.x) * place, (H / 2 - s.box.y) * place, W, H);
    if (busy) invalidate();
  });

  return (
    <>
      <directionalLight position={[-560, 420, 400]} intensity={3.3} color="#fff4e0" castShadow shadow-mapSize={[1024, 1024]} shadow-radius={5} shadow-bias={-0.002} shadow-normalBias={1}>
        <orthographicCamera attach="shadow-camera" args={[-140, 140, 140, -140, 100, 1500]} />
      </directionalLight>
      <hemisphereLight args={["#f2fbff", "#5d969a", 1.65]} />
      <mesh position-z={-0.2}>
        <planeGeometry args={[6000, 4000]} />
        <shaderMaterial ref={wall} vertexShader={wallVertex} fragmentShader={wallFragment} uniforms={wallUniforms} />
      </mesh>
      <mesh geometry={pane} position-z={0.6}>
        <shaderMaterial ref={win} vertexShader={wallVertex} fragmentShader={windowFragment} uniforms={winUniforms} />
      </mesh>
      {parts.map(({ id, color }, i) => (
        <mesh key={id} ref={(m) => { groups.current[i] = m; }} geometry={shapes[i]} castShadow receiveShadow>
          <meshPhysicalMaterial color={color} roughness={0.5} clearcoat={0.8} clearcoatRoughness={0.14} />
        </mesh>
      ))}
    </>
  );
}

export default function SignScene({ onReady, onSlow }: Props) {
  return (
    <Canvas className="sign-canvas" aria-hidden="true" flat shadows="percentage" frameloop="demand" dpr={[1, 2]} gl={{ antialias: true, powerPreference: "low-power" }} camera={{ fov: FOV, near: 5, far: 6000 }}
      onCreated={({ gl, scene }) => {
        scene.environment = roomTexture(gl);
        scene.environmentIntensity = 0.42;
      }}
    >
      <Sign onReady={onReady} onSlow={onSlow} />
    </Canvas>
  );
}
