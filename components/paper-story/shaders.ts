/**
 * Every sheet of paper is also one tile of a screenshot. `uTurn` carries the
 * sheets from face A (seen from behind) to face B (seen from the front).
 */
export const VERTEX_SHADER = /* glsl */ `#version 300 es
precision highp float;

in vec3 position;
in vec2 uv;
in vec2 cell;
in vec4 seed;

uniform mat4 projectionMatrix;
uniform mat4 viewMatrix;
uniform vec2 uGrid;
uniform vec2 uView;
uniform vec4 uPlaneA; // centre x, centre y, width, height
uniform vec4 uPlaneB;
uniform vec2 uCropA;  // start, share of the picture's width
uniform vec2 uCropB;
uniform vec2 uAtlas;
uniform vec2 uPointer;
uniform vec2 uTilt;
uniform float uPush;
uniform float uTurn;
uniform float uLoose; // 1 while face A is the scattered paperwork
uniform float uTime;
uniform float uDistance;

out vec2 vFaceA;
out vec2 vFaceB;
out vec2 vEdge;
out vec2 vSize;
out vec3 vNormal;
out float vDepth;
out float vSpread;

const float PI = 3.14159265;

mat3 rotation(vec3 a) {
  vec3 s = sin(a), c = cos(a);
  mat3 x = mat3(1., 0., 0., 0., c.x, s.x, 0., -s.x, c.x);
  mat3 y = mat3(c.y, 0., -s.y, 0., 1., 0., s.y, 0., c.y);
  mat3 z = mat3(c.z, s.z, 0., -s.z, c.z, 0., 0., 0., 1.);
  return z * y * x;
}

void main() {
  vec2 place = (cell + .5) / uGrid;

  // Sheets leave one after another, roughly from left to right.
  float delay = mix(place.x * .7 + place.y * .3, seed.w, mix(.3, .6, uLoose));
  float t = clamp(uTurn * 1.7 - delay * .7, 0., 1.);
  float e = t < .5 ? 4. * t * t * t : 1. - pow(-2. * t + 2., 3.) / 2.;
  float spread = mix(.16 * sin(PI * e), 1. - e, uLoose);

  vec4 plane = mix(uPlaneA, uPlaneB, e);
  vec2 tile = plane.zw / uGrid;
  vec3 home = vec3(plane.xy + (place - .5) * vec2(plane.z, -plane.w), 0.);

  // Loose sheets keep clear of the headline: right of it, or below on phones.
  float portrait = step(uView.x, uView.y);
  float z = mix(-950., 260., seed.z);
  vec2 side = vec2(mix(.13, .6, pow(seed.x, .7)), mix(-.58, .54, seed.y));
  vec2 below = vec2(mix(-.58, .58, seed.x), mix(-.62, -.2, seed.y));
  vec3 loose = vec3(mix(side, below, portrait) * uView, z);
  loose.xy *= (uDistance - z) / uDistance;
  loose.x += sin(uTime * .32 + seed.w * 40.) * 26.;
  loose.y += cos(uTime * .27 + seed.x * 40.) * 34.;

  vec3 centre = mix(home, loose, spread);
  centre.z += sin(PI * e) * mix(120., 40., uLoose) * (.4 + seed.y);

  vec2 away = centre.xy - uPointer;
  float push = exp(-dot(away, away) / 42000.) * uPush * min(spread * 2., 1.);
  centre.xy += normalize(away + .001) * push * 110.;
  centre.z += push * 120.;

  vec3 lean = (seed.yzx - .5) * vec3(1.5, 1.7, 2.2);
  lean += vec3(sin(uTime * .4 + seed.x * 30.), cos(uTime * .35 + seed.y * 30.), 0.) * .16;
  lean += vec3(away.y, -away.x, 0.) * push * .006;
  vec3 angles = lean * min(spread * 1.2, 1.);
  angles.y += (1. - e) * PI;

  float size = mix(1.004, mix(1.5, 2.7, seed.w), spread * uLoose);
  size *= mix(1., .82, portrait * spread * uLoose);
  float curl = .16 * min(spread * 1.5, 1.);
  float wave = position.x * 3. + seed.x * 6. + uTime * .5;
  vec3 corner = vec3(position.xy * tile, sin(wave) * curl * tile.x) * size;
  vec3 normal = normalize(vec3(-cos(wave) * 3. * curl, 0., 1.));

  mat3 turn = rotation(angles);
  vec3 world = centre + turn * corner;
  vNormal = turn * normal;

  // The finished screen leans slightly towards the pointer.
  mat3 tilt = rotation(vec3(uTilt, 0.) * (1. - min(spread, 1.)));
  vec3 middle = vec3(plane.xy, 0.);
  world = middle + tilt * (world - middle);

  vec2 inB = (cell + vec2(uv.x, 1. - uv.y)) / uGrid;
  vec2 inA = (cell + vec2(1. - uv.x, 1. - uv.y)) / uGrid;
  vFaceB = vec2(uCropB.x + inB.x * uCropB.y, 1. - inB.y);
  float sheet = floor(seed.w * uAtlas.x * uAtlas.y);
  vec2 slot = vec2(mod(sheet, uAtlas.x), floor(sheet / uAtlas.x));
  vec2 paper = (slot + vec2(1. - uv.x, 1. - uv.y)) / uAtlas;
  vFaceA = mix(
    vec2(uCropA.x + inA.x * uCropA.y, 1. - inA.y),
    vec2(paper.x, 1. - paper.y),
    uLoose
  );
  vEdge = (mix(inA, inB, step(.5, e)) - .5) * plane.zw;
  vSize = plane.zw;
  vDepth = world.z;
  vSpread = spread;
  gl_Position = projectionMatrix * viewMatrix * vec4(world, 1.);
}
`;

export const FRAGMENT_SHADER = /* glsl */ `#version 300 es
precision highp float;

in vec2 vFaceA;
in vec2 vFaceB;
in vec2 vEdge;
in vec2 vSize;
in vec3 vNormal;
in float vDepth;
in float vSpread;

uniform sampler2D tFaceA;
uniform sampler2D tFaceB;
uniform vec3 uBackdrop;
uniform float uRadius;

out vec4 colour;

const vec3 LIGHT = vec3(.34, .46, .82);

void main() {
  vec3 face = gl_FrontFacing
    ? texture(tFaceB, vFaceB).rgb
    : texture(tFaceA, vFaceA).rgb;
  vec3 normal = normalize(gl_FrontFacing ? vNormal : -vNormal);
  float light = clamp(dot(normal, LIGHT) / LIGHT.z, .42, 1.12);
  face *= light;
  face = mix(face, uBackdrop, smoothstep(60., -1150., vDepth) * .82);

  // Round the corners of the finished screen only.
  vec2 corner = abs(vEdge) - vSize * .5 + uRadius;
  float outside = length(max(corner, 0.)) - uRadius;
  float rounded = 1. - smoothstep(-.75, .75, outside);
  float alpha = mix(rounded, 1., smoothstep(0., .04, vSpread));
  colour = vec4(face * alpha, alpha);
}
`;
