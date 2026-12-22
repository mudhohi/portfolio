// Glass cube that refracts a headline drawn on a 2D canvas. Plain Three.js, no React.
import {
  BackSide, BufferAttribute, CanvasTexture, Euler, FrontSide, Group, HalfFloatType, LinearFilter,
  MathUtils, Mesh, PerspectiveCamera, PlaneGeometry, Quaternion, Raycaster, Scene, ShaderMaterial,
  SRGBColorSpace, Vector2, Vector3, WebGLRenderer, WebGLRenderTarget,
} from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { mergeGeometries, mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { bgFragment, bgVertex, glassFragment, glassVertex } from './shaders.js'

const MODEL_URL = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260929_212926_92423081-b0e4-4f5a-b650-14af6c05c058.glb'

const X_AXIS = new Vector3(1, 0, 0)
const Y_AXIS = new Vector3(0, 1, 0)
const isMobile = (w, h) => w < 768 || w / h < 1
const fallbackGeometry = () => new RoundedBoxGeometry(1, 1, 1, 8, 0.12)

// Quantized or interleaved attributes would clip when transformed, so copy them to floats.
function toFloat(geometry, name) {
  const source = geometry.getAttribute(name)
  if (!source || (source.array instanceof Float32Array && !source.isInterleavedBufferAttribute)) return
  const data = new Float32Array(source.count * 3)
  for (let i = 0; i < source.count; i++) data.set([source.getX(i), source.getY(i), source.getZ(i)], i * 3)
  geometry.setAttribute(name, new BufferAttribute(data, 3))
}

function geometryFromModel(root) {
  const parts = []
  root.updateMatrixWorld(true)
  root.traverse((object) => {
    if (!object.isMesh) return
    let geometry = object.geometry.clone()
    for (const name of ['uv', 'color', 'tangent']) geometry.deleteAttribute(name)
    toFloat(geometry, 'position')
    toFloat(geometry, 'normal')
    geometry = mergeVertices(geometry, 1e-4)
    geometry.computeVertexNormals()
    geometry.applyMatrix4(object.matrixWorld)
    parts.push(geometry)
  })
  return mergeGeometries(parts)
}

export function createGlassScene({ canvas, container, lines, onReady }) {
  // Throws when WebGL is unavailable; the caller shows a text fallback.
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: false })
  renderer.setClearColor(0x000000)
  renderer.outputColorSpace = SRGBColorSpace

  const camera = new PerspectiveCamera(30, 1, 0.1, 100)
  camera.position.set(0, 0, 10)

  // Headline texture
  const textCanvas = document.createElement('canvas')
  const context = textCanvas.getContext('2d')
  const textTexture = new CanvasTexture(textCanvas)
  textTexture.colorSpace = SRGBColorSpace
  textTexture.minFilter = textTexture.magFilter = LinearFilter
  textTexture.generateMipmaps = false

  const buffer = new Vector2()
  let width = 0
  let height = 0
  let ratio = 0

  function drawHeadline() {
    if (!width) return
    const mobile = isMobile(width, height)
    textCanvas.width = buffer.x
    textCanvas.height = buffer.y
    context.setTransform(buffer.x / width, 0, 0, buffer.y / height, 0, 0)
    context.fillStyle = '#000'
    context.fillRect(0, 0, width, height)

    let size = Math.min(height * 0.21, width * (mobile ? 0.21 : 0.118))
    const setFont = () => { context.font = `800 ${size}px Poppins, sans-serif` }
    setFont()
    const widest = Math.max(...lines.map((line) => context.measureText(line).width))
    // in portrait, also leave room for the dots on the right edge (same offsets as Hero.css)
    const dotsInset = width <= 640 ? 26 : MathUtils.clamp(width * 0.0695, 20, 120) + 7
    const maxWidth = mobile ? Math.min(width * 0.9, width - 2 * (dotsInset + 6)) : width * 0.5
    if (widest > maxWidth) {
      size *= maxWidth / widest
      setFont()
    }

    context.fillStyle = '#e9e9e9'
    context.textAlign = 'center'
    context.textBaseline = 'alphabetic'
    const x = width * (mobile ? 0.5 : 0.505)
    const y = height * (mobile ? 0.45 : 0.468)
    const middle = (lines.length - 1) / 2
    lines.forEach((line, i) => context.fillText(line, x, y + (size * 0.7) / 2 + (i - middle) * size * 1.07))

    textTexture.dispose() // the canvas size may have changed
    textTexture.needsUpdate = true
  }

  const background = new Mesh(
    new PlaneGeometry(2, 2),
    new ShaderMaterial({
      uniforms: { uTex: { value: textTexture } },
      vertexShader: bgVertex,
      fragmentShader: bgFragment,
      depthTest: false,
      depthWrite: false,
    }),
  )
  background.frustumCulled = false
  const bgScene = new Scene().add(background)

  const rtBack = new WebGLRenderTarget(1, 1, { type: HalfFloatType })
  const rtFront = new WebGLRenderTarget(1, 1, { type: HalfFloatType })

  const glass = (backside, texture) => new ShaderMaterial({
    vertexShader: glassVertex,
    fragmentShader: glassFragment,
    side: backside ? BackSide : FrontSide,
    uniforms: {
      uTexture: { value: texture },
      uResolution: { value: new Vector2() },
      uIorR: { value: 1.15 }, uIorY: { value: 1.16 }, uIorG: { value: 1.18 },
      uIorC: { value: 1.22 }, uIorB: { value: 1.22 }, uIorP: { value: 1.22 },
      uRefractPower: { value: backside ? 0.22 : 0.3 },
      uChromatic: { value: 0.5 },
      uSaturation: { value: 1.08 },
      uShininess: { value: 90 },
      uDiffuseness: { value: 0.02 },
      uFresnelPower: { value: 5 },
      uLight: { value: new Vector3(-1, 1, 1) },
      uBackside: { value: backside ? 1 : 0 },
    },
  })
  const backMaterial = glass(true, rtBack.texture)
  const frontMaterial = glass(false, rtFront.texture)

  // scene -> pivot (position and size) -> spinner (rotation) -> cube
  const scene = new Scene()
  const pivot = new Group()
  const spinner = new Group()
  spinner.quaternion.setFromEuler(new Euler(-0.42, 0.62, 0.18))
  scene.add(pivot.add(spinner))

  let cube = null
  let disposed = false

  function addCube(geometry) {
    if (disposed) return
    geometry.computeBoundingBox()
    const size = geometry.boundingBox.getSize(new Vector3())
    const centre = geometry.boundingBox.getCenter(new Vector3())
    const scale = 1 / Math.max(size.x, size.y, size.z)
    geometry.translate(-centre.x, -centre.y, -centre.z).scale(scale, scale, scale)
    cube = new Mesh(geometry, frontMaterial)
    spinner.add(cube)
    onReady()
  }

  new GLTFLoader().load(
    MODEL_URL,
    (gltf) => {
      let geometry = null
      try {
        geometry = geometryFromModel(gltf.scene)
      } catch {
        // unusable model: fall through to the rounded box
      }
      addCube(geometry ?? fallbackGeometry())
    },
    undefined,
    () => addCube(fallbackGeometry()),
  )

  function layout() {
    const w = container.clientWidth
    const h = container.clientHeight
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    if (!w || !h || (w === width && h === height && dpr === ratio)) return
    width = w
    height = h
    ratio = dpr

    renderer.setPixelRatio(dpr)
    renderer.setSize(w, h, false)
    renderer.getDrawingBufferSize(buffer)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
    rtBack.setSize(buffer.x, buffer.y)
    rtFront.setSize(buffer.x, buffer.y)
    backMaterial.uniforms.uResolution.value.copy(buffer)
    frontMaterial.uniforms.uResolution.value.copy(buffer)
    drawHeadline()

    const mobile = isMobile(w, h)
    const visibleHeight = 2 * Math.tan(MathUtils.degToRad(camera.fov) / 2) * camera.position.z
    const visibleWidth = visibleHeight * camera.aspect
    const sx = mobile ? 0.5 : 0.517
    const sy = mobile ? 0.45 : 0.488
    pivot.position.set((sx - 0.5) * visibleWidth, (0.5 - sy) * visibleHeight, 0)
    const edge = Math.min(h * 0.44, w * (mobile ? 0.45 : 0.29))
    pivot.scale.setScalar((edge / h) * visibleHeight)
  }

  function render() {
    renderer.autoClear = true
    renderer.setRenderTarget(rtBack)
    renderer.render(bgScene, camera)

    renderer.setRenderTarget(rtFront)
    renderer.render(bgScene, camera)
    if (cube) {
      renderer.autoClear = false
      cube.material = backMaterial
      renderer.render(scene, camera)
    }

    renderer.autoClear = true
    renderer.setRenderTarget(null)
    renderer.render(bgScene, camera)
    if (cube) {
      renderer.autoClear = false
      renderer.clearDepth()
      cube.material = frontMaterial
      renderer.render(scene, camera)
    }
  }

  // Motion
  const step = new Quaternion()
  const rotate = (axis, angle) => spinner.quaternion.premultiply(step.setFromAxisAngle(axis, angle))
  let pointer = null // id of the dragging pointer
  let lastX = 0
  let lastY = 0
  let lastMove = 0
  let vx = 0
  let vy = 0
  let spinLeft = 0
  let releasedAt = -Infinity
  let lastFrame = 0
  let frameId = 0

  function frame(now) {
    frameId = requestAnimationFrame(frame)
    const frames = MathUtils.clamp((now - lastFrame) / 1000, 0, 0.05) * 60
    lastFrame = now

    if (pointer === null) {
      rotate(Y_AXIS, vx * frames) // inertia
      rotate(X_AXIS, vy * frames)
      const damping = Math.pow(0.94, frames)
      vx *= damping
      vy *= damping
      const drift = MathUtils.clamp((now - releasedAt) / 1000 - 0.6, 0, 1) // idle drift
      rotate(Y_AXIS, 0.0035 * drift * frames)
      rotate(X_AXIS, 0.0012 * drift * frames)
    }
    if (spinLeft !== 0) {
      let turn = spinLeft * Math.min(1, 0.09 * frames)
      if (Math.abs(spinLeft - turn) < 0.0005) turn = spinLeft
      rotate(Y_AXIS, turn)
      spinLeft -= turn
    }
    spinner.quaternion.normalize()
    render()
  }

  const start = () => {
    if (frameId) return
    lastFrame = performance.now()
    frameId = requestAnimationFrame(frame)
  }
  const stop = () => {
    cancelAnimationFrame(frameId)
    frameId = 0
  }

  function onPointerDown(event) {
    if (event.button !== 0 || pointer !== null) return
    pointer = event.pointerId
    canvas.setPointerCapture(pointer)
    lastX = event.clientX
    lastY = event.clientY
    lastMove = performance.now()
    vx = vy = spinLeft = 0
    canvas.classList.add('dragging')
  }
  function onPointerMove(event) {
    if (event.pointerId !== pointer) return
    const dx = (event.clientX - lastX) * 0.008
    const dy = (event.clientY - lastY) * 0.008
    const now = performance.now()
    const perFrame = 16.67 / Math.max(now - lastMove, 8)
    rotate(Y_AXIS, dx)
    rotate(X_AXIS, dy)
    vx = dx * perFrame
    vy = dy * perFrame
    lastX = event.clientX
    lastY = event.clientY
    lastMove = now
  }
  function onPointerEnd(event) {
    if (event.pointerId !== pointer) return
    pointer = null
    releasedAt = performance.now()
    // no fling after a pause, or when the browser took the gesture over to scroll
    if (event.type === 'pointercancel' || releasedAt - lastMove > 80) vx = vy = 0
    canvas.classList.remove('dragging')
  }

  // Touch: a swipe that starts on the cube rotates it; elsewhere it still scrolls the page.
  const raycaster = new Raycaster()
  const ndc = new Vector2()
  function onTouchStart(event) {
    if (!cube) return
    const rect = canvas.getBoundingClientRect()
    const { clientX, clientY } = event.touches[0]
    ndc.set(((clientX - rect.left) / rect.width) * 2 - 1, -((clientY - rect.top) / rect.height) * 2 + 1)
    raycaster.setFromCamera(ndc, camera)
    if (raycaster.intersectObject(cube).length) event.preventDefault()
  }

  canvas.addEventListener('pointerdown', onPointerDown)
  canvas.addEventListener('pointermove', onPointerMove)
  canvas.addEventListener('pointerup', onPointerEnd)
  canvas.addEventListener('pointercancel', onPointerEnd)
  canvas.addEventListener('touchstart', onTouchStart, { passive: false })

  const resizeObserver = new ResizeObserver(layout)
  // Stop drawing while the hero is scrolled out of view.
  const visibility = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()))
  const redraw = () => drawHeadline()

  const fonts = Promise.race([
    Promise.all([document.fonts.load('800 100px Poppins'), document.fonts.ready]),
    new Promise((resolve) => setTimeout(resolve, 2500)),
  ])
  fonts.catch(() => {}).then(() => {
    if (disposed) return
    layout()
    resizeObserver.observe(container)
    window.addEventListener('resize', layout)
    document.fonts.addEventListener('loadingdone', redraw)
    visibility.observe(container)
  })

  return {
    // direction: -1 turns a quarter left, 1 a quarter right
    spin(direction) {
      spinLeft += (direction * Math.PI) / 2
      vx = vy = 0
    },
    dispose() {
      disposed = true
      stop()
      resizeObserver.disconnect()
      visibility.disconnect()
      window.removeEventListener('resize', layout)
      document.fonts.removeEventListener('loadingdone', redraw)
      canvas.removeEventListener('pointerdown', onPointerDown)
      canvas.removeEventListener('pointermove', onPointerMove)
      canvas.removeEventListener('pointerup', onPointerEnd)
      canvas.removeEventListener('pointercancel', onPointerEnd)
      canvas.removeEventListener('touchstart', onTouchStart)
      cube?.geometry.dispose()
      background.geometry.dispose()
      for (const item of [background.material, backMaterial, frontMaterial, textTexture, rtBack, rtFront]) item.dispose()
      renderer.dispose()
    },
  }
}
