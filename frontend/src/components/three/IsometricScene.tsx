import { useEffect, useRef } from 'react'
import * as THREE from 'three'

function mats() {
  return {
    wire:       new THREE.MeshBasicMaterial({ color: 0x000000, wireframe: true }),
    accent:     new THREE.MeshBasicMaterial({ color: 0xccff00 }),
    edge:       new THREE.LineBasicMaterial({ color: 0x000000 }),
    accentEdge: new THREE.LineBasicMaterial({ color: 0x000000 }),
  }
}

function solidWithEdge(
  geo: THREE.BufferGeometry,
  mat: THREE.Material,
  edgeMat: THREE.LineBasicMaterial
): THREE.Mesh {
  const mesh = new THREE.Mesh(geo, mat)
  mesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo), edgeMat))
  return mesh
}

function addBaseCubes(scene: THREE.Scene, M: ReturnType<typeof mats>, tick: Array<(t: number) => void>) {
  const configs = [
    { x: 0,    z: 0,    w: 0.9, h: 1.8, d: 0.9, accent: true,  phase: 0   },
    { x: 2.2,  z: 0,    w: 0.7, h: 1.0, d: 0.7, accent: false, phase: 0.5 },
    { x: -2.2, z: 0,    w: 0.8, h: 1.4, d: 0.8, accent: false, phase: 1.0 },
    { x: 0,    z: 2.2,  w: 0.7, h: 0.9, d: 0.7, accent: false, phase: 1.5 },
    { x: 0,    z: -2.2, w: 0.6, h: 1.2, d: 0.6, accent: true,  phase: 2.0 },
    { x: 2.2,  z: 2.2,  w: 0.5, h: 0.8, d: 0.5, accent: false, phase: 2.5 },
    { x: -2.2, z: 2.2,  w: 0.6, h: 1.0, d: 0.6, accent: false, phase: 3.0 },
    { x: 2.2,  z: -2.2, w: 0.8, h: 0.7, d: 0.8, accent: false, phase: 3.5 },
    { x: -2.2, z: -2.2, w: 0.5, h: 1.5, d: 0.5, accent: true,  phase: 4.0 },
  ]
  configs.forEach(({ x, z, w, h, d, accent, phase }) => {
    const geo = new THREE.BoxGeometry(w, h, d)
    const mesh = solidWithEdge(geo, accent ? M.accent : M.wire, M.accentEdge)
    const baseY = h / 2
    mesh.position.set(x, baseY, z)
    scene.add(mesh)
    tick.push((t) => {
      mesh.position.y = baseY + Math.sin(t * 1.2 + phase) * 0.12
      mesh.rotation.y += 0.005
    })
  })
  scene.add(new THREE.GridHelper(16, 16, 0xcccccc, 0xe8e8e8))
}

function addServerRacks(scene: THREE.Scene, M: ReturnType<typeof mats>, tick: Array<(t: number) => void>) {
  const rackPositions = [
    { x: -4.2, z: -0.8, phase: 0.3 },
    { x: -4.2, z:  0.5, phase: 1.1 },
    { x: -4.2, z:  1.8, phase: 2.0 },
  ]
  rackPositions.forEach(({ x, z, phase }) => {
    const group = new THREE.Group()
    const bodyGeo = new THREE.BoxGeometry(0.55, 2.4, 0.38)
    const body = new THREE.Mesh(bodyGeo, M.wire)
    body.add(new THREE.LineSegments(new THREE.EdgesGeometry(bodyGeo), M.edge))
    group.add(body)
    for (let i = 0; i < 6; i++) {
      const slotGeo = new THREE.BoxGeometry(0.50, 0.01, 0.01)
      const slot = new THREE.Mesh(slotGeo, new THREE.MeshBasicMaterial({ color: 0x333333 }))
      slot.position.set(0, -0.9 + i * 0.32, 0.2)
      group.add(slot)
    }
    const ledPositions = [-0.7, 0, 0.7]
    ledPositions.forEach((ly) => {
      const led = new THREE.Mesh(new THREE.SphereGeometry(0.04, 6, 6), new THREE.MeshBasicMaterial({ color: 0xccff00 }))
      led.position.set(0.18, ly, 0.21)
      group.add(led)
      const ring = new THREE.Mesh(new THREE.SphereGeometry(0.07, 6, 6), new THREE.MeshBasicMaterial({ color: 0xccff00, transparent: true, opacity: 0.25 }))
      ring.position.copy(led.position)
      group.add(ring)
    })
    const baseY = 1.2
    group.position.set(x, baseY, z)
    scene.add(group)
    tick.push((t) => { group.position.y = baseY + Math.sin(t * 0.9 + phase) * 0.08 })
  })
}

function addMonitors(scene: THREE.Scene, M: ReturnType<typeof mats>, tick: Array<(t: number) => void>) {
  const monitorDefs = [
    { x: 4.0, z: -0.5, phase: 0.7 },
    { x: 4.0, z:  2.0, phase: 1.8 },
  ]
  monitorDefs.forEach(({ x, z, phase }) => {
    const group = new THREE.Group()
    const standGeo = new THREE.BoxGeometry(0.15, 0.6, 0.15)
    const stand = new THREE.Mesh(standGeo, M.wire)
    stand.add(new THREE.LineSegments(new THREE.EdgesGeometry(standGeo), M.edge))
    stand.position.y = 0.3
    group.add(stand)
    const baseGeo = new THREE.BoxGeometry(0.7, 0.06, 0.35)
    const base = new THREE.Mesh(baseGeo, M.wire)
    base.add(new THREE.LineSegments(new THREE.EdgesGeometry(baseGeo), M.edge))
    base.position.y = 0.03
    group.add(base)
    const frameGeo = new THREE.BoxGeometry(1.1, 0.75, 0.07)
    const frame = new THREE.Mesh(frameGeo, M.wire)
    frame.add(new THREE.LineSegments(new THREE.EdgesGeometry(frameGeo), M.edge))
    frame.position.set(0, 1.0, 0)
    frame.rotation.x = -0.12
    group.add(frame)
    const screenGeo = new THREE.BoxGeometry(0.95, 0.6, 0.01)
    const screen = new THREE.Mesh(screenGeo, new THREE.MeshBasicMaterial({ color: 0xccff00, transparent: true, opacity: 0.35 }))
    screen.position.set(0, 1.0, 0.04)
    screen.rotation.x = -0.12
    group.add(screen)
    for (let i = 0; i < 3; i++) {
      const lineGeo = new THREE.BoxGeometry(0.55, 0.04, 0.01)
      const lineM = new THREE.Mesh(lineGeo, new THREE.MeshBasicMaterial({ color: 0x000000 }))
      lineM.position.set(-0.12, 0.88 + i * 0.15, 0.05)
      lineM.rotation.x = -0.12
      group.add(lineM)
    }
    const baseY = 0
    group.position.set(x, baseY, z)
    scene.add(group)
    tick.push((t) => { group.position.y = baseY + Math.sin(t * 0.8 + phase) * 0.1 })
  })
}

function addNeuralNetwork(scene: THREE.Scene, M: ReturnType<typeof mats>, tick: Array<(t: number) => void>) {
  const hubPos = new THREE.Vector3(0, 2.5, -4.5)
  const satelliteOffsets = [
    new THREE.Vector3(-1.4, 0.6,  0.4),
    new THREE.Vector3( 1.4, 0.4,  0.2),
    new THREE.Vector3(-0.8, -0.8, -0.8),
    new THREE.Vector3( 0.9, -0.6,  0.9),
  ]
  const hubGeo = new THREE.SphereGeometry(0.22, 10, 10)
  const hubMesh = new THREE.Mesh(hubGeo, M.accent)
  hubMesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(hubGeo), M.accentEdge))
  const satMat = new THREE.MeshBasicMaterial({ color: 0x000000, wireframe: true })
  const satMeshes = satelliteOffsets.map((offset) => {
    const geo = new THREE.SphereGeometry(0.14, 8, 8)
    const mesh = new THREE.Mesh(geo, satMat)
    mesh.position.copy(offset)
    return mesh
  })
  const lineMat = new THREE.LineBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.4 })
  const connectionLines = satelliteOffsets.map((offset) => {
    const geo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, 0), offset.clone()])
    return new THREE.Line(geo, lineMat)
  })
  const peerPairs: [number, number][] = [[0, 1], [1, 3], [3, 2], [2, 0]]
  const peerLines = peerPairs.map(([a, b]) => {
    const geo = new THREE.BufferGeometry().setFromPoints([satelliteOffsets[a].clone(), satelliteOffsets[b].clone()])
    return new THREE.Line(geo, new THREE.LineBasicMaterial({ color: 0x888888, transparent: true, opacity: 0.25 }))
  })
  const group = new THREE.Group()
  group.add(hubMesh)
  satMeshes.forEach((m) => group.add(m))
  connectionLines.forEach((l) => group.add(l))
  peerLines.forEach((l) => group.add(l))
  group.position.copy(hubPos)
  scene.add(group)
  const baseY = hubPos.y
  tick.push((t) => {
    group.rotation.y = t * 0.25
    group.position.y = baseY + Math.sin(t * 0.7) * 0.18
    const pulse = 1 + Math.sin(t * 2.5) * 0.1
    hubMesh.scale.setScalar(pulse)
  })
}

// ── Robot ─────────────────────────────────────────────────────────────────
interface RobotParts {
  group:    THREE.Group
  leftArm:  THREE.Group   // pivot at shoulder
  rightArm: THREE.Group
  eyeL:     THREE.Mesh
  eyeR:     THREE.Mesh
  antTip:   THREE.Mesh
}

function buildRobot(scene: THREE.Scene, M: ReturnType<typeof mats>): RobotParts {
  const group = new THREE.Group()
  const box = (w: number, h: number, d: number, mat: THREE.Material, edgeMat: THREE.LineBasicMaterial) => {
    const geo = new THREE.BoxGeometry(w, h, d)
    const mesh = new THREE.Mesh(geo, mat)
    mesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo), edgeMat))
    return mesh
  }

  // Body
  const body = box(0.7, 0.9, 0.45, M.wire, M.edge)
  body.position.y = 0.45
  group.add(body)

  // Head
  const head = box(0.5, 0.45, 0.42, M.wire, M.edge)
  head.position.y = 1.15
  group.add(head)

  // Eyes
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0xccff00 })
  const eyeL = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.08, 0.04), eyeMat)
  const eyeR = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.08, 0.04), eyeMat)
  eyeL.position.set(-0.13, 1.18, 0.23)
  eyeR.position.set( 0.13, 1.18, 0.23)
  group.add(eyeL, eyeR)

  // Antenna
  const ant = box(0.06, 0.35, 0.06, M.wire, M.edge)
  ant.position.set(0, 1.56, 0)
  group.add(ant)
  const antTip = new THREE.Mesh(
    new THREE.SphereGeometry(0.07, 6, 6),
    new THREE.MeshBasicMaterial({ color: 0xccff00 })
  )
  antTip.position.set(0, 1.76, 0)
  group.add(antTip)

  // Arms — pivot at shoulder so we can rotate them up for banzai
  const makeArm = (side: -1 | 1) => {
    const pivot = new THREE.Group()
    pivot.position.set(side * 0.46, 0.9, 0)
    const armMesh = box(0.18, 0.65, 0.18, M.wire, M.edge)
    armMesh.position.set(0, -0.32, 0)
    const hand = box(0.22, 0.2, 0.22, M.accent, M.accentEdge)
    hand.position.set(0, -0.77, 0)
    pivot.add(armMesh, hand)
    return pivot
  }
  const leftArm  = makeArm(-1)
  const rightArm = makeArm(1)
  group.add(leftArm, rightArm)

  // Legs
  ;[-1, 1].forEach((side) => {
    const leg = box(0.22, 0.55, 0.22, M.wire, M.edge)
    leg.position.set(side * 0.22, -0.27, 0)
    group.add(leg)
  })

  // Chest panel
  const panel = new THREE.Mesh(
    new THREE.BoxGeometry(0.28, 0.18, 0.02),
    new THREE.MeshBasicMaterial({ color: 0xccff00, transparent: true, opacity: 0.8 })
  )
  panel.position.set(0, 0.5, 0.24)
  group.add(panel)

  group.position.set(3.5, 0.55, -3.5)
  scene.add(group)

  return { group, leftArm, rightArm, eyeL, eyeR, antTip }
}

function addStarfield(scene: THREE.Scene, tick: Array<(t: number) => void>) {
  const hash = (n: number) => Math.abs(Math.sin(n * 127.1 + 311.7) * 43758.5453) % 1
  const COUNT = 55
  const MIN_R = 5.5, MAX_R = 11.0
  const meshes: Array<{ mesh: THREE.Mesh; baseY: number; phase: number; driftX: number; driftZ: number }> = []
  for (let i = 0; i < COUNT; i++) {
    const size = 0.04 + hash(i * 3) * 0.12
    const r = MIN_R + hash(i * 7) * (MAX_R - MIN_R)
    const theta = hash(i * 13) * Math.PI * 2
    const y = hash(i * 17) * 3.5 - 0.5
    const x = Math.cos(theta) * r
    const z = Math.sin(theta) * r
    const isAccent = hash(i * 31) < 0.2
    const mat = isAccent
      ? new THREE.MeshBasicMaterial({ color: 0xccff00, transparent: true, opacity: 0.75 })
      : new THREE.MeshBasicMaterial({ color: 0x222222, transparent: true, opacity: 0.45 })
    const geo = new THREE.BoxGeometry(size, size, size)
    const mesh = new THREE.Mesh(geo, mat)
    mesh.position.set(x, y, z)
    mesh.rotation.set(hash(i) * Math.PI, hash(i * 2) * Math.PI, hash(i * 5) * Math.PI)
    scene.add(mesh)
    meshes.push({ mesh, baseY: y, phase: hash(i * 19) * Math.PI * 2, driftX: (hash(i * 23) - 0.5) * 0.003, driftZ: (hash(i * 29) - 0.5) * 0.003 })
  }
  tick.push((t) => {
    meshes.forEach(({ mesh, baseY, phase, driftX, driftZ }) => {
      mesh.position.y = baseY + Math.sin(t * 0.6 + phase) * 0.18
      mesh.position.x += driftX
      mesh.position.z += driftZ
      mesh.rotation.x += 0.004
      mesh.rotation.y += 0.005
    })
  })
}

// 말풍선 앵커: 각 건물/오브젝트 꼭대기 world 좌표
const BUBBLE_ANCHORS = [
  new THREE.Vector3(  0,   1.95,  0   ),   // 중앙 큰 큐브 꼭대기
  new THREE.Vector3(  2.2, 1.10,  0   ),   // 작은 큐브
  new THREE.Vector3( -2.2, 1.50,  0   ),
  new THREE.Vector3(  0,   1.00,  2.2 ),
  new THREE.Vector3(  0,   1.30, -2.2 ),
  new THREE.Vector3( -2.2, 1.10,  2.2 ),
  new THREE.Vector3( -4.2, 2.55,  0.5 ),   // 서버랙 꼭대기
  new THREE.Vector3(  4.0, 1.65, -0.5 ),   // 모니터 위
  new THREE.Vector3(  4.0, 1.65,  2.0 ),
]

// 로봇 배회 웨이포인트 (건물 사이 통로)
const WAYPOINTS = [
  new THREE.Vector3( 3.5,  0.55, -3.5),
  new THREE.Vector3( 1.8,  0.55, -2.0),
  new THREE.Vector3( 0.6,  0.55,  0.6),
  new THREE.Vector3(-1.5,  0.55,  1.5),
  new THREE.Vector3( 1.5,  0.55,  2.8),
  new THREE.Vector3( 3.0,  0.55,  1.5),
  new THREE.Vector3(-1.5,  0.55, -2.0),
  new THREE.Vector3( 0.0,  0.55, -3.5),
]

const ROBOT_BASE_Y  = 0.55
const WALK_SPEED    = 0.60  // units/sec
const CELEBRATE_DUR = 2.2   // sec
const CELEBRATE_JUMPS = 3   // 점프 횟수

interface Props {
  onRobotClick?: (x: number, y: number) => void
}

export default function IsometricScene({ onRobotClick }: Props) {
  const mountRef = useRef<HTMLDivElement>(null)
  const cbRef    = useRef(onRobotClick)
  useEffect(() => { cbRef.current = onRobotClick }, [onRobotClick])

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    const w = mount.clientWidth  || 800
    const h = mount.clientHeight || 480

    const scene = new THREE.Scene()
    scene.background = new THREE.Color(0xffffff)

    const aspect = w / h
    const frustum = 7
    const camera = new THREE.OrthographicCamera(
      -frustum * aspect, frustum * aspect,
      frustum, -frustum,
      0.01, 200
    )

    const R = Math.sqrt(12 * 12 + 10 * 10 + 12 * 12)
    let theta = Math.PI / 4
    let phi   = Math.acos(10 / R)
    const updateCamera = () => {
      camera.position.set(
        R * Math.sin(phi) * Math.sin(theta),
        R * Math.cos(phi),
        R * Math.sin(phi) * Math.cos(theta)
      )
      camera.lookAt(0, 0, 0)
    }
    updateCamera()

    const renderer = new THREE.WebGLRenderer({ antialias: true })
    renderer.setSize(w, h)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    mount.appendChild(renderer.domElement)
    const canvas = renderer.domElement

    const M    = mats()
    const tick: Array<(t: number) => void> = []

    addBaseCubes(scene, M, tick)
    addServerRacks(scene, M, tick)
    addMonitors(scene, M, tick)
    addNeuralNetwork(scene, M, tick)
    const robot = buildRobot(scene, M)
    addStarfield(scene, tick)

    // ── Robot state machine ───────────────────────────────────────
    let mode: 'walk' | 'idle' | 'celebrate' = 'walk'
    let wpIdx       = 0
    let idleTimer   = 0
    let celebrateEnd = 0
    let robotRotY   = Math.atan2(-1, -1)  // initial facing direction

    const clock = new THREE.Clock()
    let prevT = 0
    let frameId: number

    const animate = () => {
      frameId = requestAnimationFrame(animate)
      const t  = clock.getElapsedTime()
      const dt = Math.min(t - prevT, 0.05)
      prevT = t

      // 건물 / 별 애니메이션
      tick.forEach((fn) => fn(t))

      // 눈 깜박임
      const blink = Math.sin(t * 1.7) > 0.92
      robot.eyeL.scale.y = blink ? 0.1 : 1
      robot.eyeR.scale.y = blink ? 0.1 : 1

      // 안테나 펄스
      robot.antTip.scale.setScalar(1 + Math.sin(t * 3.0) * 0.15)

      // ── 만세 (celebrate) ─────────────────────────────────────
      if (mode === 'celebrate') {
        const ct = t - (celebrateEnd - CELEBRATE_DUR)
        // 방방 점프: CELEBRATE_JUMPS회
        robot.group.position.y = ROBOT_BASE_Y
          + Math.abs(Math.sin(ct * Math.PI * CELEBRATE_JUMPS / CELEBRATE_DUR)) * 0.45

        // 팔 올리기 (x축 회전 → 위로, z축 → 바깥으로)
        robot.leftArm.rotation.x  += (-2.3 - robot.leftArm.rotation.x)  * 0.18
        robot.rightArm.rotation.x += (-2.3 - robot.rightArm.rotation.x) * 0.18
        robot.leftArm.rotation.z  += (-0.5 - robot.leftArm.rotation.z)  * 0.18
        robot.rightArm.rotation.z += ( 0.5 - robot.rightArm.rotation.z) * 0.18

        if (t >= celebrateEnd) {
          mode = 'walk'
          robot.group.position.y = ROBOT_BASE_Y
        }
        renderer.render(scene, camera)
        return
      }

      // ── 배회 (walk / idle) ────────────────────────────────────
      const wp  = WAYPOINTS[wpIdx]
      const dx  = wp.x - robot.group.position.x
      const dz  = wp.z - robot.group.position.z
      const dist = Math.sqrt(dx * dx + dz * dz)

      if (mode === 'idle') {
        idleTimer -= dt
        robot.group.position.y = ROBOT_BASE_Y + Math.sin(t * 1.1) * 0.06
        // 주변 둘러보기
        robot.group.rotation.y += (Math.sin(t * 0.5) * 0.7 - robot.group.rotation.y) * 0.015
        // 팔 자연스러운 idle swing
        robot.leftArm.rotation.x  += (Math.sin(t * 0.9) * 0.12 - robot.leftArm.rotation.x)  * 0.04
        robot.rightArm.rotation.x += (-Math.sin(t * 0.9) * 0.12 - robot.rightArm.rotation.x) * 0.04
        robot.leftArm.rotation.z  += (0 - robot.leftArm.rotation.z)  * 0.05
        robot.rightArm.rotation.z += (0 - robot.rightArm.rotation.z) * 0.05

        if (idleTimer <= 0) {
          wpIdx = (wpIdx + 1) % WAYPOINTS.length
          mode  = 'walk'
        }
      } else {
        // walk
        if (dist < 0.12) {
          // 웨이포인트 도착 → idle 잠깐
          const hashV = Math.abs(Math.sin(t * 37.3)) // deterministic fake-random
          idleTimer = 0.4 + hashV * 1.6
          mode = 'idle'
        } else {
          const ndx = dx / dist
          const ndz = dz / dist
          robot.group.position.x += ndx * WALK_SPEED * dt
          robot.group.position.z += ndz * WALK_SPEED * dt

          // 이동 방향을 바라봄 (각도 보간, wrap 처리)
          const targetRot = Math.atan2(ndx, ndz)
          const diff = ((targetRot - robotRotY + Math.PI * 3) % (Math.PI * 2)) - Math.PI
          robotRotY += diff * 0.12
          robot.group.rotation.y = robotRotY

          // 걷기 바운스
          robot.group.position.y = ROBOT_BASE_Y + Math.abs(Math.sin(t * 5.5)) * 0.04

          // 팔 스윙 (좌우 반대 위상)
          robot.leftArm.rotation.x  += ( Math.sin(t * 5.5) * 0.38 - robot.leftArm.rotation.x)  * 0.22
          robot.rightArm.rotation.x += (-Math.sin(t * 5.5) * 0.38 - robot.rightArm.rotation.x) * 0.22
          robot.leftArm.rotation.z  += (0 - robot.leftArm.rotation.z)  * 0.1
          robot.rightArm.rotation.z += (0 - robot.rightArm.rotation.z) * 0.1
        }
      }

      renderer.render(scene, camera)
    }
    animate()

    // ── Resize ───────────────────────────────────────────────────
    const onResize = () => {
      const nw = mount.clientWidth
      const nh = mount.clientHeight
      const na = nw / nh
      camera.left  = -frustum * na
      camera.right =  frustum * na
      camera.updateProjectionMatrix()
      renderer.setSize(nw, nh)
    }
    window.addEventListener('resize', onResize)

    // ── Orbit drag ───────────────────────────────────────────────
    let isDragging = false
    let lastX = 0, lastY = 0, dragTotal = 0
    let lastPointerType = 'mouse'

    const onPD = (e: PointerEvent) => {
      isDragging = true; lastX = e.clientX; lastY = e.clientY; dragTotal = 0
      lastPointerType = e.pointerType
      try { canvas.setPointerCapture(e.pointerId) } catch { /* ignore */ }
    }
    const onPM = (e: PointerEvent) => {
      if (!isDragging) return
      const dx = e.clientX - lastX
      const dy = e.clientY - lastY
      dragTotal += Math.abs(dx) + Math.abs(dy)
      lastX = e.clientX; lastY = e.clientY
      theta -= dx * 0.007
      phi = Math.max(0.28, Math.min(1.38, phi + dy * 0.007))
      updateCamera()
    }
    const onPU = (e: PointerEvent) => {
      isDragging = false
      try { canvas.releasePointerCapture(e.pointerId) } catch { /* ignore */ }
    }

    // ── Hover cursor ─────────────────────────────────────────────
    const raycaster = new THREE.Raycaster()
    const onMM = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      const mouse = new THREE.Vector2(
        (e.clientX - rect.left) / rect.width  *  2 - 1,
       -(e.clientY - rect.top)  / rect.height *  2 + 1
      )
      raycaster.setFromCamera(mouse, camera)
      const hits = raycaster.intersectObject(robot.group, true)
      canvas.style.cursor = hits.length > 0 ? 'pointer' : 'default'
    }

    // ── Click → celebrate + 말풍선 앵커 투영 ────────────────────
    const onClick = (e: MouseEvent) => {
      // 터치는 미세 떨림이 누적되므로 임계값을 크게
      if (dragTotal > (lastPointerType === 'touch' ? 22 : 8)) return
      const rect = canvas.getBoundingClientRect()
      const mouse = new THREE.Vector2(
        (e.clientX - rect.left) / rect.width  *  2 - 1,
       -(e.clientY - rect.top)  / rect.height *  2 + 1
      )
      raycaster.setFromCamera(mouse, camera)
      const hits = raycaster.intersectObject(robot.group, true)
      if (hits.length === 0) return

      const t = clock.getElapsedTime()
      mode = 'celebrate'
      celebrateEnd = t + CELEBRATE_DUR

      // 랜덤 건물 꼭대기를 화면 좌표로 투영
      const hash = Math.abs(Math.sin(t * 137.5)) // quasi-random per click time
      const anchor = BUBBLE_ANCHORS[Math.floor(hash * BUBBLE_ANCHORS.length) % BUBBLE_ANCHORS.length]
      const ndc = anchor.clone().project(camera)
      const sx = (ndc.x * 0.5 + 0.5) * rect.width
      const sy = (ndc.y * -0.5 + 0.5) * rect.height
      cbRef.current?.(sx, sy)
    }

    canvas.addEventListener('pointerdown', onPD)
    canvas.addEventListener('pointermove', onPM)
    canvas.addEventListener('pointerup',   onPU)
    canvas.addEventListener('mousemove',   onMM)
    canvas.addEventListener('click',       onClick)

    return () => {
      cancelAnimationFrame(frameId)
      window.removeEventListener('resize', onResize)
      canvas.removeEventListener('pointerdown', onPD)
      canvas.removeEventListener('pointermove', onPM)
      canvas.removeEventListener('pointerup',   onPU)
      canvas.removeEventListener('mousemove',   onMM)
      canvas.removeEventListener('click',       onClick)
      renderer.dispose()
      if (mount.contains(canvas)) mount.removeChild(canvas)
    }
  }, [])

  return <div ref={mountRef} style={{ width: '100%', height: '100%' }} />
}
