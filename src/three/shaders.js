export const bgVertex = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`

export const bgFragment = /* glsl */ `
uniform sampler2D uTex;
varying vec2 vUv;
void main() {
  gl_FragColor = texture2D(uTex, vUv);
  #include <colorspace_fragment>
}
`

export const glassVertex = /* glsl */ `
varying vec3 vNormal;
varying vec3 vEye;
void main() {
  vec4 worldPos = modelMatrix * vec4(position, 1.0);
  vec4 mvPos = viewMatrix * worldPos;
  gl_Position = projectionMatrix * mvPos;
  vNormal = normalize(normalMatrix * normal);
  vEye = normalize(mvPos.xyz);
}
`

// Screen-space refraction with 6-band chromatic dispersion.
export const glassFragment = /* glsl */ `
uniform sampler2D uTexture;
uniform vec2 uResolution;
uniform vec3 uLight;
uniform float uIorR, uIorY, uIorG, uIorC, uIorB, uIorP;
uniform float uRefractPower, uChromatic, uSaturation, uShininess, uDiffuseness, uFresnelPower, uBackside;
varying vec3 vNormal;
varying vec3 vEye;

const int LOOP = 16;

float specular(vec3 n, vec3 eye, vec3 light, float shininess, float diffuseness) {
  vec3 lightVec = normalize(-light);
  vec3 halfVec = normalize(-eye + lightVec);
  return pow(max(dot(n, halfVec), 0.0), shininess) + max(0.0, dot(n, lightVec)) * diffuseness;
}

vec3 tex(vec2 uv, vec3 refraction, float power) {
  return texture2D(uTexture, uv + refraction.xy * power * uChromatic).rgb;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uResolution;
  bool back = uBackside > 0.5; // gl_FrontFacing is unreliable: three.js flips winding for BackSide
  vec3 n = normalize(vNormal);
  if (back) n = -n;
  vec3 eye = normalize(vEye);

  vec3 dirR = refract(eye, n, 1.0 / uIorR);
  vec3 dirY = refract(eye, n, 1.0 / uIorY);
  vec3 dirG = refract(eye, n, 1.0 / uIorG);
  vec3 dirC = refract(eye, n, 1.0 / uIorC);
  vec3 dirB = refract(eye, n, 1.0 / uIorB);
  vec3 dirP = refract(eye, n, 1.0 / uIorP);

  vec3 color = vec3(0.0);
  for (int i = 0; i < LOOP; i++) {
    float slide = float(i) / float(LOOP) * 0.045;

    float r = tex(uv, dirR, uRefractPower + slide).x * 0.5;
    vec3 sy = tex(uv, dirY, uRefractPower + slide);
    float y = (sy.x * 2.0 + sy.y * 2.0 - sy.z) / 6.0;
    float g = tex(uv, dirG, uRefractPower + slide * 2.0).y * 0.5;
    vec3 sc = tex(uv, dirC, uRefractPower + slide * 2.5);
    float c = (sc.y * 2.0 + sc.z * 2.0 - sc.x) / 6.0;
    float b = tex(uv, dirB, uRefractPower + slide * 3.0).z * 0.5;
    vec3 sp = tex(uv, dirP, uRefractPower + slide);
    float p = (sp.z * 2.0 + sp.x * 2.0 - sp.y) / 6.0;

    color.r += r + (2.0 * p + 2.0 * y - c) / 3.0;
    color.g += g + (2.0 * y + 2.0 * c - p) / 3.0;
    color.b += b + (2.0 * c + 2.0 * p - y) / 3.0;
  }
  color /= float(LOOP);
  color = mix(vec3(dot(color, vec3(0.2125, 0.7154, 0.0721))), color, uSaturation);

  float spec = specular(n, eye, uLight, uShininess, uDiffuseness)
    + 0.6 * specular(n, eye, vec3(1.0, 1.0, -1.0), uShininess * 0.6, uDiffuseness * 0.5);
  color += spec * (back ? 0.35 : 1.0);

  float fresnel = pow(clamp(1.0 + dot(eye, n), 0.0, 1.0), uFresnelPower);
  color = mix(color, vec3(1.0), fresnel * (back ? 0.25 : 0.55));
  color += vec3(0.004, 0.005, 0.007);

  gl_FragColor = vec4(max(color, 0.0), 1.0);
  #include <colorspace_fragment>
}
`
