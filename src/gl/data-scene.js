// Hero scene: one InstancedMesh of blocks that reshapes itself into the four project ideas.
// Pure illustration: no values, labels or real data.
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, InstancedMesh, Mesh, BoxGeometry, PlaneGeometry,
  MeshLambertMaterial, MeshBasicMaterial, HemisphereLight, DirectionalLight, Object3D, Color, CanvasTexture,
} from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

const COLS = 12, ROWS = 8, N = COLS * ROWS, GAP = 0.64, SIZE = 0.52
const C = { b0: '#164BC5', b1: '#4A78DB', b2: '#8DADEB', b3: '#C3D4F6', tile: '#E3EAF8', amber: '#F0A23C' }
const tile = [0.12, C.tile]

// Each formation returns [height, colour] for a cell.
const FORMS = {
  sales: (c, r) => {
    if ((r === 3 || r === 4) && c % 2 === 0) {
      const i = c / 2
      return [[2.7, 3.5, 1.7, 3.0, 3.9, 2.4][i], i === 2 ? C.amber : r === 4 ? C.b0 : C.b1]
    }
    return tile
  },
  cancellations: (c, r) => {
    if (c >= 2 && c <= 9 && r >= 1 && r <= 6) {
      const g = Math.floor((c - 2) / 2)
      return [0.35 + g * 0.7 + (r % 3) * 0.14, [C.b3, C.b2, C.b1, C.b0][g]]
    }
    return tile
  },
  reporting: (c, r) => {
    if (['2,2', '5,4', '9,3', '7,6', '3,5'].includes(`${c},${r}`)) return [1.5, C.amber]
    if (r === 0) return [0.55, C.b0]
    return [0.24, c === 0 ? C.b2 : (c + r) % 2 ? C.b3 : C.tile]
  },
  inventory: (c, r) => {
    if ((r === 1 || r === 2 || r === 5 || r === 6) && c % 2 === 0) {
      const h = (r < 4 ? [2.6, 1.9, 3.1, 0.8, 2.3, 1.7] : [1.8, 3.0, 0.7, 2.5, 1.0, 2.8])[c / 2]
      return [h, h < 1.3 ? C.amber : r < 4 ? C.b0 : C.b1]
    }
    return tile
  },
}

export function createDataScene(canvas, { reduced = false, initial = 'sales' } = {}) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75))
  const scene = new Scene()
  const camera = new PerspectiveCamera(24, 1, 1, 100)
  const world = new Group()
  scene.add(world, new HemisphereLight('#ffffff', '#b9c9ee', 2.1))
  const sun = new DirectionalLight('#ffffff', 1.5)
  sun.position.set(5, 12, 7)
  scene.add(sun)

  // Soft contact shadow (a texture, no shadow maps).
  const sc = document.createElement('canvas')
  sc.width = sc.height = 128
  const g = sc.getContext('2d'), grad = g.createRadialGradient(64, 64, 8, 64, 64, 64)
  grad.addColorStop(0, 'rgba(22,75,197,0.22)'); grad.addColorStop(1, 'rgba(22,75,197,0)')
  g.fillStyle = grad; g.fillRect(0, 0, 128, 128)
  const shadow = new Mesh(new PlaneGeometry(9.5, 7.5), new MeshBasicMaterial({ map: new CanvasTexture(sc), transparent: true, depthWrite: false }))
  shadow.rotation.x = -Math.PI / 2; shadow.position.y = -0.4
  world.add(shadow)

  const mesh = new InstancedMesh(new RoundedBoxGeometry(SIZE, 1, SIZE, 2, 0.07), new MeshLambertMaterial(), N)
  world.add(mesh)
  const marker = new Mesh(new BoxGeometry(1, 1, 1), new MeshBasicMaterial({ color: '#17212B', transparent: true, depthWrite: false }))
  world.add(marker)
  // y, depth, thickness, opacity per formation
  const MARK = { sales: [3.05, 0.1, 0.07, 1], inventory: [1.3, 5.4, 0.03, 0.2], cancellations: [0, 0.1, 0.07, 0], reporting: [0, 0.1, 0.07, 0] }

  const cur = new Float32Array(N), target = new Float32Array(N)
  const col = Array.from({ length: N }, () => new Color(C.tile)), colTo = Array.from({ length: N }, () => new Color())
  const delay = new Float32Array(N)
  const dummy = new Object3D()
  let form = initial, morphAt = 0, mark = [...MARK[initial]]

  function setForm(name, now = performance.now()) {
    form = name; morphAt = now
    for (let i = 0; i < N; i++) {
      const c = i % COLS, r = (i / COLS) | 0
      const [h, color] = FORMS[name](c, r)
      target[i] = h; colTo[i].set(color)
      delay[i] = (c + r) * 22 // wave across the floor
    }
    wake()
  }

  const pointer = { x: 0, y: 0 }, eased = { x: 0, y: 0 }
  let drag = null, spin = 0, spinVel = 0

  function frame(now) {
    const t = now / 1000
    const k = reduced ? 1 : 0.11
    for (let i = 0; i < N; i++) {
      if (reduced || now - morphAt > delay[i]) { cur[i] += (target[i] - cur[i]) * k; col[i].lerp(colTo[i], k) }
      const c = i % COLS, r = (i / COLS) | 0
      const h = Math.max(0.06, cur[i] + (reduced ? 0 : Math.sin(t * 1.3 + c * 0.5 + r * 0.4) * 0.035))
      dummy.position.set((c - (COLS - 1) / 2) * GAP, h / 2 - 0.3, (r - (ROWS - 1) / 2) * GAP)
      dummy.scale.set(1, h, 1); dummy.updateMatrix()
      mesh.setMatrixAt(i, dummy.matrix); mesh.setColorAt(i, col[i])
    }
    mesh.instanceMatrix.needsUpdate = true; mesh.instanceColor.needsUpdate = true

    const m = MARK[form]
    for (let i = 0; i < 4; i++) mark[i] += (m[i] - mark[i]) * (reduced ? 1 : 0.08)
    marker.position.y = mark[0] - 0.3
    marker.scale.set(COLS * GAP, mark[2], mark[1])
    marker.material.opacity = mark[3]; marker.visible = mark[3] > 0.01

    eased.x += (pointer.x - eased.x) * 0.06; eased.y += (pointer.y - eased.y) * 0.06
    if (!drag) { spin += spinVel; spinVel *= 0.93; spin *= 0.985 }
    world.rotation.y = -0.62 + spin + eased.x * 0.22 + (reduced ? 0 : Math.sin(t * 0.25) * 0.09)
    world.rotation.x = eased.y * 0.08
    renderer.render(scene, camera)
  }

  let raf = 0, visible = true, settleUntil = 0
  const loop = (now) => {
    frame(now)
    raf = visible && !document.hidden && (!reduced || now < settleUntil) ? requestAnimationFrame(loop) : 0
  }
  function wake() {
    settleUntil = performance.now() + 100
    if (!raf && visible) raf = requestAnimationFrame(loop)
  }

  function resize() {
    const { clientWidth: w, clientHeight: h } = canvas
    if (!w || !h) return
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    const d = 20.5 * Math.max(1, 1.18 / camera.aspect)
    camera.position.set(0, d * 0.52, d * 0.854)
    camera.lookAt(0, 0.55, 0)
    camera.updateProjectionMatrix()
    wake()
  }

  const onMove = (e) => {
    pointer.x = (e.clientX / window.innerWidth - 0.5) * 2
    pointer.y = (e.clientY / window.innerHeight - 0.5) * 2
    if (drag != null) { spinVel = (e.clientX - drag) * 0.006; spin += spinVel; drag = e.clientX }
    wake()
  }
  const onDown = (e) => { drag = e.clientX }
  const onUp = () => { drag = null }
  if (!reduced) {
    window.addEventListener('pointermove', onMove, { passive: true })
    canvas.addEventListener('pointerdown', onDown)
    window.addEventListener('pointerup', onUp); window.addEventListener('pointercancel', onUp)
  }
  const ro = new ResizeObserver(resize); ro.observe(canvas)
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) wake() }); io.observe(canvas)
  document.addEventListener('visibilitychange', wake)

  // Start flat so the blocks rise into the first chart.
  cur.fill(reduced ? 0 : 0.1)
  setForm(initial); resize()

  return {
    setForm,
    dispose() {
      cancelAnimationFrame(raf); raf = 0; visible = false
      ro.disconnect(); io.disconnect()
      window.removeEventListener('pointermove', onMove); window.removeEventListener('pointerup', onUp); window.removeEventListener('pointercancel', onUp)
      canvas.removeEventListener('pointerdown', onDown); document.removeEventListener('visibilitychange', wake)
      renderer.dispose()
    },
  }
}
