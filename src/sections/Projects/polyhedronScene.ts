import { motion } from '../../content/motion'
import {
  AmbientLight,
  BufferGeometry,
  CanvasTexture,
  Color,
  DirectionalLight,
  Float32BufferAttribute,
  Group,
  LineLoop,
  LineBasicMaterial,
  Matrix4,
  Mesh,
  MeshStandardMaterial,
  PerspectiveCamera,
  Quaternion,
  Scene,
  SRGBColorSpace,
  type Texture,
  TextureLoader,
  Vector3,
  WebGLRenderer,
} from 'three'
import { art, projects } from '../../content/portfolio'

const axis = new Vector3(0, 0, 1)

// Hexagon indices from truncatedIcosahedron's vertex order. The first four
// centres form a regular tetrahedron. Their antipodes complete an inscribed
// cube, leaving a plain face between neighbouring artworks.
const tetrahedron = [1, 16, 9, 12]
const antipodes = [15, 7, 17, 2]
const artworkSlots = [...tetrahedron, ...antipodes]

function truncatedIcosahedron() {
  const phi = (1 + Math.sqrt(5)) / 2
  const vertices = [-1, 1].flatMap((a) =>
    [-1, 1].flatMap((b) => [
      new Vector3(0, a, b * phi),
      new Vector3(a, b * phi, 0),
      new Vector3(b * phi, 0, a),
    ]),
  )
  const neighbours = vertices.map((vertex) =>
    vertices.filter((other) => Math.abs(vertex.distanceToSquared(other) - 4) < 0.001),
  )
  const cut = (from: Vector3, towards: Vector3) => from.clone().lerp(towards, 1 / 3)
  const pentagons = vertices.map((v, i) => neighbours[i]!.map((n) => cut(v, n)))
  const hexagons: Vector3[][] = []
  for (const [i, a] of vertices.entries()) {
    for (const [j, b] of vertices.entries()) {
      if (j <= i || !neighbours[i]!.includes(b)) continue
      for (const c of neighbours[j]!) {
        if (vertices.indexOf(c) <= j || !neighbours[i]!.includes(c)) continue
        hexagons.push([cut(a, b), cut(b, a), cut(b, c), cut(c, b), cut(c, a), cut(a, c)])
      }
    }
  }
  return { pentagons, hexagons }
}

function makeFace(points: Vector3[]) {
  const centre = points.reduce((sum, point) => sum.add(point), new Vector3()).divideScalar(points.length)
  const z = centre.clone().normalize()
  const origin = points[0]
  if (!origin) throw new Error('Missing face vertices')
  const t = origin.clone().sub(centre).normalize()
  const bitangent = z.clone().cross(t)
  const angle = (p: Vector3) => Math.atan2(p.clone().sub(centre).dot(bitangent), p.clone().sub(centre).dot(t))
  const corners = [...points].sort((a, b) => angle(a) - angle(b))
  const [first, second] = corners
  if (!first || !second) throw new Error('Invalid polyhedron edge')
  const x = second.clone().sub(first).normalize()
  const y = z.clone().cross(x)
  if (y.dot(first.clone().sub(centre)) < 0) {
    x.negate()
    y.negate()
  }
  const side = Math.max(...corners.map((p) => Math.abs(p.clone().sub(centre).dot(x))))
  const vertices = [centre, ...corners]
  const geometry = new BufferGeometry()
  geometry.setAttribute(
    'position',
    new Float32BufferAttribute(
      vertices.flatMap((p) => p.toArray()),
      3,
    ),
  )
  geometry.setAttribute(
    'uv',
    new Float32BufferAttribute(
      vertices.flatMap((p) => {
        const delta = p.clone().sub(centre)
        return [0.5 + delta.dot(x) / (2 * side), 0.5 + delta.dot(y) / (2 * side)]
      }),
      2,
    ),
  )
  geometry.setIndex(corners.flatMap((_, i) => [0, i + 1, ((i + 1) % corners.length) + 1]))
  geometry.computeVertexNormals()
  return {
    geometry,
    outline: new BufferGeometry().setFromPoints(corners.map((point) => point.clone().multiplyScalar(1.002))),
    front: new Quaternion().setFromRotationMatrix(new Matrix4().makeBasis(x, y, z)).invert(),
  }
}

function surfaceTexture(hatching: boolean) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 192
  const ctx = canvas.getContext('2d')!
  const pixels = ctx.createImageData(192, 192)
  let seed = 231
  for (let i = 0; i < pixels.data.length; i += 4) {
    seed = (Math.imul(1664525, seed) + 1013904223) | 0
    pixels.data.fill(156 + (seed >>> 25) * 0.75, i, i + 3)
    pixels.data[i + 3] = 255
  }
  ctx.putImageData(pixels, 0, 0)
  if (hatching) {
    ctx.strokeStyle = 'rgba(23, 31, 64, 0.55)'
    for (let offset = -192; offset < 192; offset += 9) {
      ctx.beginPath()
      ctx.moveTo(offset, 0)
      ctx.lineTo(offset + 192, 192)
      ctx.stroke()
    }
  }
  const texture = new CanvasTexture(canvas)
  texture.colorSpace = SRGBColorSpace
  return texture
}

export function mountPolyhedron(host: HTMLDivElement) {
  const renderer = new WebGLRenderer({ alpha: true, antialias: true })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75))
  renderer.domElement.setAttribute('aria-hidden', 'true')
  const camera = new PerspectiveCamera(34, 1, 0.1, 50)
  camera.position.z = 6.95
  const scene = new Scene()
  const object = new Group()
  scene.add(object, new AmbientLight('#ffffff', 2.1))
  const light = new DirectionalLight('#e6ecff', 2.3)
  light.position.set(-3, 5, 7)
  scene.add(light)
  let disposed = false
  const render = () => {
    if (!disposed) renderer.render(scene, camera)
  }
  const geometry = truncatedIcosahedron()
  const fronts: Quaternion[] = []
  const textures: Texture[] = [surfaceTexture(false), surfaceTexture(true)]
  const materials = textures.flatMap((texture) =>
    Array.from({ length: 3 }, () => new MeshStandardMaterial({ map: texture, roughness: 1 })),
  )
  const projectMaterials = projects.map(({ id, artwork }) => {
    const texture = new TextureLoader().load(art(artwork), render)
    if (id === 'portfolio') {
      // Keep the orbit inside the hexagon, extending the paper at its edges.
      texture.center.set(0.5, 0.5)
      texture.repeat.set(1.45, 1.45)
    }
    texture.colorSpace = SRGBColorSpace
    textures.push(texture)
    return new MeshStandardMaterial({
      map: texture,
      emissive: '#151c4a',
      emissiveIntensity: 0.23,
      roughness: 1,
    })
  })
  const borders = new LineBasicMaterial({ transparent: true, opacity: 0.66 })
  const featuredFaces = artworkSlots.slice(0, projects.length)
  const assigned = featuredFaces.map((_, index) => index)
  let activeSlot = 0
  const panels: Mesh[] = []
  for (const [i, points] of [...geometry.hexagons, ...geometry.pentagons].entries()) {
    const face = makeFace(points)
    const featured = featuredFaces.indexOf(i)
    const material =
      featured < 0 ? materials[(i * 7 + Math.floor(i / 4)) % materials.length] : projectMaterials[featured]
    const panel = new Mesh(face.geometry, material)
    object.add(panel, new LineLoop(face.outline, borders))
    if (featured >= 0) {
      fronts[featured] = face.front
      panels[featured] = panel
    }
  }
  if (fronts[0]) object.quaternion.copy(fronts[0])
  host.append(renderer.domElement)
  const resize = () => {
    const { width, height } = host.getBoundingClientRect()
    if (!width || !height) return
    camera.aspect = width / height
    camera.updateProjectionMatrix()
    renderer.setSize(width, height, false)
    render()
  }
  const observer = new ResizeObserver(resize)
  observer.observe(host)
  resize()
  let frame = 0
  const restingLight = light.position.clone()
  const baseColour = light.color.clone()
  const glint = new Color()
  function resetEntry() {
    object.position.z = 0
    light.position.copy(restingLight)
    light.color.copy(baseColour)
    light.intensity = 2.3
    host.removeAttribute('data-entering')
  }

  return {
    enter() {
      const target = object.quaternion.clone()
      object.rotateOnWorldAxis(new Vector3(1, 0, 0), (Math.PI * 25) / 180)
      object.rotateOnWorldAxis(new Vector3(0, 1, 0), (Math.PI * 65) / 180)
      const from = object.quaternion.clone()
      host.dataset.entering = 'true'
      const start = performance.now()
      const tick = (now: number) => {
        const elapsed = Math.max(0, now - start)
        const t = Math.min(1, Math.max(0, (elapsed - 200) / 1100))
        const turn = t * t * (3 - 2 * t)
        object.quaternion.slerpQuaternions(from, target, turn)
        // Convert apparent scale to depth, with a slight overshoot before settling.
        const u = Math.min(1, t / 0.8)
        const settle = Math.max(0, (t - 0.8) / 0.2)
        const scale = 0.2 + 0.83 * u * u * (3 - 2 * u) - 0.03 * settle * settle * (3 - 2 * settle)
        object.position.z = camera.position.z * (1 - 1 / scale)
        const sweep = Math.min(1, Math.max(0, (elapsed - 1050) / (motion.projects.entrance - 1050)))
        const pulse = Math.sin(Math.PI * sweep) ** 2
        light.position.copy(restingLight)
        light.position.x += pulse * (sweep * 18 - 5)
        light.color.copy(baseColour).lerp(glint.setHSL(0.48 + 0.38 * sweep, 0.9, 0.82), pulse)
        light.intensity = 2.3 + pulse * 1.6
        if (elapsed < motion.projects.entrance) frame = requestAnimationFrame(tick)
        else resetEntry()
        render()
      }
      tick(start)
    },
    theme(dark: boolean) {
      const palette = dark ? ['#495dd2', '#2c3c9b', '#7187fd'] : ['#5369a8', '#94a5d0', '#c1cbeb']
      materials.forEach((material, i) => material.color.set(palette[i % palette.length]!))
      borders.color = new Color(dark ? '#8fa4f5' : '#1b306e')
      render()
    },
    select(index: number, animate: boolean) {
      cancelAnimationFrame(frame)
      resetEntry()
      const from = object.quaternion.clone()
      // Beyond eight projects, replace an image on the back of the solid.
      const existing = assigned.indexOf(index)
      const slot = existing >= 0 ? existing : (activeSlot + tetrahedron.length) % artworkSlots.length
      const panel = panels[slot]
      const material = projectMaterials[index]
      const target = fronts[slot]
      if (!panel || !material || !target) return
      const direction = slot >= activeSlot ? 1 : -1
      assigned[slot] = index
      activeSlot = slot
      panel.material = material
      if (!animate || from.angleTo(target) < 0.005) {
        object.quaternion.copy(target)
        render()
        return
      }
      const start = performance.now()
      const roll = (direction * Math.PI) / 2
      const twist = new Quaternion()
      const tick = (now: number) => {
        const progress = Math.min((now - start) / motion.projects.rotation, 1)
        const eased = progress * progress * (3 - 2 * progress)
        twist.setFromAxisAngle(axis, Math.sin(progress * Math.PI) * roll)
        object.quaternion.slerpQuaternions(from, target, eased).premultiply(twist)
        render()
        if (progress < 1) frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
    },
    dispose() {
      disposed = true
      cancelAnimationFrame(frame)
      observer.disconnect()
      for (const child of object.children) {
        if (child instanceof Mesh || child instanceof LineLoop) child.geometry.dispose()
      }
      for (const item of [...textures, ...materials, ...projectMaterials, borders]) item.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    },
  }
}
