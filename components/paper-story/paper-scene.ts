import { Camera, Geometry, Mesh, Program, Renderer, Texture, Vec2, Vec3, Vec4 } from "ogl";
import { ATLAS_COLUMNS, ATLAS_ROWS, createPaperAtlas } from "./paper-atlas";
import { FRAGMENT_SHADER, VERTEX_SHADER } from "./shaders";

const FIELD_OF_VIEW = 34;
const PICTURE_RATIO = 1.6;
const CORNER_RADIUS = 14;

export interface SceneStop {
  /** Full-height block whose position drives the scene. */
  block: HTMLElement;
  /** Ordinary page picture that the sheets cover and copy. */
  picture: HTMLImageElement;
  colour: string;
}

export interface SceneState {
  /** 0 for loose paper, 1 for the first project, and so on. */
  position: number;
  /** How many screens each stop has scrolled past the top (below 0: to come). */
  offsets: number[];
  backdrop: string;
}

export interface PaperSceneOptions {
  host: HTMLElement;
  stops: SceneStop[];
  /** Draws the loose paperwork once, with no movement and no scrolling. */
  still: boolean;
  onFirstFrame: () => void;
  /** Called on every frame, except for a still scene. */
  onMove: (state: SceneState) => void;
}

interface Stop extends SceneStop {
  texture: Texture;
  rgb: Vec3;
  plane: Vec4;
  crop: Vec2;
}

const clamp = (value: number, min = 0, max = 1) =>
  Math.min(max, Math.max(min, value));

function parseColour(hex: string) {
  const value = Number.parseInt(hex.slice(1), 16);
  return new Vec3(
    ((value >> 16) & 255) / 255,
    ((value >> 8) & 255) / 255,
    (value & 255) / 255
  );
}

function createSheetGeometry(gl: Renderer["gl"], columns: number, rows: number) {
  const steps = 6;
  const position: number[] = [];
  const uv: number[] = [];
  for (let step = 0; step < steps; step += 1) {
    const from = step / steps;
    const to = (step + 1) / steps;
    for (const [x, y] of [[from, 0], [to, 0], [to, 1], [from, 0], [to, 1], [from, 1]]) {
      position.push(x - 0.5, y - 0.5, 0);
      uv.push(x, y);
    }
  }

  const count = columns * rows;
  const cell = new Float32Array(count * 2);
  const seed = new Float32Array(count * 4);
  for (let index = 0; index < count; index += 1) {
    cell.set([index % columns, Math.floor(index / columns)], index * 2);
    // Evenly spread, repeatable values: no clumps and no bare patches.
    seed.set(
      [0.7549, 0.5698, 0.3247, 0.6180].map((ratio, axis) => (0.37 * (axis + 1) + ratio * (index + 1)) % 1),
      index * 4
    );
  }

  return new Geometry(gl, {
    position: { size: 3, data: new Float32Array(position) },
    uv: { size: 2, data: new Float32Array(uv) },
    cell: { instanced: 1, size: 2, data: cell },
    seed: { instanced: 1, size: 4, data: seed },
  });
}

/** Starts the scene and returns its controls, or null without WebGL 2. */
export function createPaperScene(options: PaperSceneOptions) {
  const { host, still, onFirstFrame, onMove } = options;
  const canvas = document.createElement("canvas");
  if (!canvas.getContext("webgl2", { alpha: true, antialias: true, premultipliedAlpha: true })) {
    return null;
  }
  const renderer = new Renderer({
    canvas,
    alpha: true,
    antialias: true,
    premultipliedAlpha: true,
    dpr: Math.min(window.devicePixelRatio, 2),
  });
  const { gl } = renderer;
  gl.clearColor(0, 0, 0, 0);
  canvas.setAttribute("aria-hidden", "true");
  host.appendChild(canvas);

  const camera = new Camera(gl, { fov: FIELD_OF_VIEW, near: 10, far: 6000 });
  const textureOptions = {
    minFilter: gl.LINEAR_MIPMAP_LINEAR,
    generateMipmaps: true,
    anisotropy: 8,
  };
  const rootStyle = getComputedStyle(document.body);
  const titleElement = document.querySelector("h1") ?? document.body;
  const paper = new Texture(gl, {
    ...textureOptions,
    image: createPaperAtlas(
      rootStyle.fontFamily,
      getComputedStyle(titleElement).fontFamily
    ),
  });

  const stops: Stop[] = options.stops.map((stop) => {
    const rgb = parseColour(stop.colour);
    return {
      ...stop,
      rgb,
      // A lighter shade of the project's colour until its picture arrives.
      texture: new Texture(gl, {
        ...textureOptions,
        image: new Uint8Array([...rgb.map((part) => part * 255 + 40), 255]),
        width: 1,
        height: 1,
      }),
      plane: new Vec4(),
      crop: new Vec2(0, 1),
    };
  });

  const program = new Program(gl, {
    vertex: VERTEX_SHADER,
    fragment: FRAGMENT_SHADER,
    cullFace: false,
    uniforms: {
      tFaceA: { value: paper },
      tFaceB: { value: stops[0].texture },
      uGrid: { value: new Vec2(16, 7) },
      uView: { value: new Vec2(1, 1) },
      uPlaneA: { value: stops[0].plane },
      uPlaneB: { value: stops[0].plane },
      uCropA: { value: stops[0].crop },
      uCropB: { value: stops[0].crop },
      uAtlas: { value: new Vec2(ATLAS_COLUMNS, ATLAS_ROWS) },
      uPointer: { value: new Vec2(9999, 9999) },
      uTilt: { value: new Vec2() },
      uPush: { value: 0 },
      uTurn: { value: 0 },
      uLoose: { value: 1 },
      uTime: { value: 12 },
      uDistance: { value: 1 },
      uBackdrop: { value: stops[0].rgb.clone() },
      uRadius: { value: CORNER_RADIUS },
    },
  });
  const { uniforms } = program;
  let mesh: Mesh | null = null;
  let columns = 0;

  let width = 1;
  let height = 1;
  let frame = 0;
  let previous = 0;
  let position = -1;
  let onScreen = true;
  let paused = false;
  let started = false;
  const pointer = { x: 0, y: 0, inside: false };

  function measure() {
    width = host.clientWidth;
    height = host.clientHeight;
    if (!width || !height) return;
    renderer.setSize(width, height);
    const distance = height / 2 / Math.tan((FIELD_OF_VIEW * Math.PI) / 360);
    camera.perspective({ aspect: width / height });
    camera.position.set(0, 0, distance);
    uniforms.uDistance.value = distance;
    uniforms.uView.value.set(width, height);

    for (const stop of stops) {
      const block = stop.block.getBoundingClientRect();
      const box = stop.picture.getBoundingClientRect();
      stop.plane.set(
        box.left - block.left + box.width / 2 - width / 2,
        height / 2 - (box.top - block.top + box.height / 2),
        box.width,
        box.height
      );
      // Copies how the page crops the picture (`object-fit: cover`).
      const share = clamp(box.width / box.height / PICTURE_RATIO);
      const focus = Number.parseFloat(getComputedStyle(stop.picture).objectPosition) / 100;
      stop.crop.set((1 - share) * focus, share);
    }

    // The page's pictures are either 8:5 or square; both divide into sheets
    // with the proportions of A4 paper.
    const nextColumns = stops[0].plane.z / stops[0].plane.w > 1.3 ? 16 : 10;
    if (nextColumns !== columns) {
      columns = nextColumns;
      mesh?.geometry.remove();
      mesh = new Mesh(gl, {
        geometry: createSheetGeometry(gl, columns, 7),
        program,
        frustumCulled: false,
      });
      uniforms.uGrid.value.set(columns, 7);
    }
  }

  function readPosition(offsets: number[]) {
    return offsets.reduce((total, offset, index) => {
      const raw = clamp(1 + offset);
      // Projects hold still for a moment before the sheets turn again.
      return total + (index === 0 ? raw : clamp((raw - 0.14) / 0.72));
    }, 0);
  }

  function draw(now: number) {
    const delta = Math.min((now - previous) / 1000, 0.05);
    previous = now;
    const offsets = stops.map(({ block }) => -block.getBoundingClientRect().top / height);
    const target = still ? 0 : readPosition(offsets);
    position =
      position < 0 ? target : position + (target - position) * (1 - Math.exp(-delta * 9));
    if (Math.abs(target - position) < 0.0005) position = target;

    const index = Math.min(Math.floor(position), stops.length - 1);
    const to = stops[index];
    const from = stops[Math.max(index - 1, 0)];
    const turn = position - index;

    uniforms.uTurn.value = turn;
    uniforms.uLoose.value = index === 0 ? 1 : 0;
    uniforms.tFaceA.value = index === 0 ? paper : from.texture;
    uniforms.tFaceB.value = to.texture;
    uniforms.uPlaneA.value = from.plane;
    uniforms.uPlaneB.value = to.plane;
    uniforms.uCropA.value = from.crop;
    uniforms.uCropB.value = to.crop;
    if (!paused) uniforms.uTime.value += delta;

    const ease = 1 - Math.exp(-delta * 6);
    const active = pointer.inside && !paused;
    uniforms.uPush.value += ((active ? 1 : 0) - uniforms.uPush.value) * ease;
    uniforms.uPointer.value.set(pointer.x - width / 2, height / 2 - pointer.y);
    const tilt = uniforms.uTilt.value as Vec2;
    tilt.x += ((active ? (pointer.y / height - 0.5) * 0.09 : 0) - tilt.x) * ease;
    tilt.y += ((active ? (pointer.x / width - 0.5) * 0.12 : 0) - tilt.y) * ease;

    const backdrop = uniforms.uBackdrop.value as Vec3;
    backdrop.copy(from.rgb).lerp(to.rgb, clamp(turn));
    if (!still) {
      const channels = backdrop.map((part) => Math.round(part * 255));
      onMove({ position, offsets, backdrop: `rgb(${channels.join(" ")})` });
    }

    if (mesh) renderer.render({ scene: mesh, camera });
    if (!started) {
      started = true;
      onFirstFrame();
    }
  }

  function loop(now: number) {
    frame = requestAnimationFrame(loop);
    draw(now);
  }

  function refresh() {
    cancelAnimationFrame(frame);
    frame = 0;
    if (still) {
      frame = requestAnimationFrame(draw);
    } else if (onScreen) {
      previous = performance.now();
      frame = requestAnimationFrame(loop);
    }
  }

  const abort = new AbortController();
  const { signal } = abort;

  for (const stop of stops) {
    if (still) break;
    const { picture } = stop;
    const upload = () => {
      if (!picture.naturalWidth) return;
      stop.texture.image = picture;
      stop.texture.needsUpdate = true;
    };
    if (picture.complete) upload();
    picture.addEventListener("load", upload, { signal });
    picture.loading = "eager";
  }

  const resizeObserver = new ResizeObserver(() => {
    measure();
    refresh();
  });
  resizeObserver.observe(host);

  const visibility = new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    refresh();
  });
  visibility.observe(host);

  if (!still && window.matchMedia("(hover: hover)").matches) {
    window.addEventListener(
      "pointermove",
      (event) => {
        pointer.x = event.clientX;
        pointer.y = event.clientY;
        pointer.inside = true;
      },
      { passive: true, signal }
    );
    document.documentElement.addEventListener(
      "pointerleave",
      () => {
        pointer.inside = false;
      },
      { signal }
    );
  }

  return {
    setPaused(next: boolean) {
      paused = next;
    },
    destroy() {
      abort.abort();
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      visibility.disconnect();
      canvas.remove();
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    },
  };
}
