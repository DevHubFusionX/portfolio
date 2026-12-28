import { useEffect, useRef } from 'react'
import {
  BufferGeometry,
  Color,
  CylinderGeometry,
  DataTexture,
  DoubleSide,
  Float32BufferAttribute,
  Group,
  LineBasicMaterial,
  LineSegments,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  Raycaster,
  RGBAFormat,
  Scene,
  ShaderMaterial,
  SRGBColorSpace,
  TextureLoader,
  Vector2,
  Vector3,
  WebGLRenderer,
} from 'three'

const TREE_CARD_W = 2.34
const TREE_CARD_H = 1.4625 // 16:10
const TREE_RADIUS = 3.4
const TIER_STEP = 1.52
const ANGLE_STEP = 0.78

const SUB_CARD_W = 2.74
const SUB_CARD_H = 1.7125 // 16:10
const SUB_RADIUS = 3.65

const textureCache = new Map()
const texturePromises = new Map()
const sharedLoader = new TextureLoader()

function loadCachedTexture(url, maxAnisotropy = 4) {
  if (textureCache.has(url)) return Promise.resolve(textureCache.get(url))
  if (texturePromises.has(url)) return texturePromises.get(url)
  const p = new Promise((resolve) => {
    sharedLoader.load(
      url,
      (tex) => {
        tex.colorSpace = SRGBColorSpace
        tex.anisotropy = maxAnisotropy
        tex.needsUpdate = true
        textureCache.set(url, tex)
        texturePromises.delete(url)
        resolve(tex)
      },
      undefined,
      () => {
        texturePromises.delete(url)
        resolve(null)
      },
    )
  })
  texturePromises.set(url, p)
  return p
}

function createCurvedPlaneGeometry(width, height, radius, segX = 16, segY = 1) {
  const geo = new PlaneGeometry(width, height, segX, segY)
  const pos = geo.attributes.position
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i)
    const theta = x / radius
    pos.setX(i, Math.sin(theta) * radius)
    pos.setZ(i, Math.cos(theta) * radius - radius)
  }
  geo.computeVertexNormals()
  return geo
}

function createTreeLinesGeometry(count, midIndex) {
  const vertices = []
  const ringSegs = 40
  for (let i = 0; i < count; i++) {
    const y = (midIndex - i) * TIER_STEP
    const angle = i * ANGLE_STEP
    // Radial branch arm
    vertices.push(0, y, 0, Math.sin(angle) * TREE_RADIUS, y, Math.cos(angle) * TREE_RADIUS)
    // Orbital tier halo
    for (let s = 0; s < ringSegs; s++) {
      const a0 = (s / ringSegs) * Math.PI * 2
      const a1 = ((s + 1) / ringSegs) * Math.PI * 2
      vertices.push(
        Math.sin(a0) * TREE_RADIUS,
        y,
        Math.cos(a0) * TREE_RADIUS,
        Math.sin(a1) * TREE_RADIUS,
        y,
        Math.cos(a1) * TREE_RADIUS,
      )
    }
  }
  const geo = new BufferGeometry()
  geo.setAttribute('position', new Float32BufferAttribute(vertices, 3))
  return geo
}

const VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  uniform float uVelocity;

  void main() {
    vUv = uv;
    vec3 p = position;
    float edge = abs(uv.x - 0.5) * 2.0;
    p.z -= edge * edge * min(abs(uVelocity) * 0.14, 0.11);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`

const FRAGMENT_SHADER = /* glsl */ `
  varying vec2 vUv;
  uniform sampler2D uMap;
  uniform float uHover;
  uniform float uActive;
  uniform float uFacing;
  uniform float uAlpha;
  uniform float uShift;
  uniform vec3 uAccent;

  float sdRoundedBox(vec2 p, vec2 b, float r) {
    vec2 q = abs(p) - b + r;
    return min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - r;
  }

  void main() {
    vec2 aspect = vec2(1.6, 1.0);
    vec2 p = (vUv - 0.5) * aspect;
    float d = sdRoundedBox(p, aspect * 0.5 - 0.008, 0.038);

    float mask = (1.0 - smoothstep(-0.005, 0.005, d)) * uAlpha;
    if (mask < 0.01) discard;

    vec2 ca = vec2(uShift, uShift * 0.35);
    float r = texture2D(uMap, clamp(vUv + ca, 0.0, 1.0)).r;
    float g = texture2D(uMap, vUv).g;
    float b = texture2D(uMap, clamp(vUv - ca, 0.0, 1.0)).b;
    vec3 texRgb = vec3(r, g, b);

    float depthShade = mix(0.32, 1.0, uFacing);
    vec3 color = texRgb * depthShade * (1.0 + uHover * 0.05 + uActive * 0.06);

    float border = smoothstep(-0.014, -0.004, d);
    vec3 idleBorder = vec3(0.18, 0.18, 0.21);
    vec3 activeBorder = mix(vec3(0.92, 0.92, 0.91), uAccent * 1.3, 0.45);
    vec3 borderCol = mix(idleBorder, activeBorder, max(uHover * 0.7, uActive));
    color = mix(color, borderCol, border * mix(0.45, 0.92, max(uHover, uActive)));

    gl_FragColor = vec4(color, mask);
    #include <colorspace_fragment>
  }
`

function createCardMaterial(texture, accentHex) {
  return new ShaderMaterial({
    vertexShader: VERTEX_SHADER,
    fragmentShader: FRAGMENT_SHADER,
    transparent: true,
    side: DoubleSide,
    toneMapped: false,
    uniforms: {
      uMap: { value: texture },
      uHover: { value: 0 },
      uActive: { value: 0 },
      uFacing: { value: 1 },
      uAlpha: { value: 1 },
      uVelocity: { value: 0 },
      uShift: { value: 0 },
      uAccent: { value: new Color(accentHex || '#b0512e') },
    },
  })
}

const clamp = (v, min, max) => Math.max(min, Math.min(max, v))
const damp = (curr, target, lambda, dt) => MathUtils.lerp(curr, target, 1 - Math.exp(-lambda * dt))

export default function ShowcaseCarouselCanvas({
  items,
  sectionRef,
  dragOffsetRef,
  dragVelRef,
  hoveredIndex,
  activeTreeIndex,
  focusedIndex,
  onHover,
  onDraggingChange,
  onSelectProject,
  onActiveTreeChange,
  subTargetRotRef,
  subVelRef,
  hoveredSub,
  onHoverSub,
  activeSubIndex,
  onSubIndexChange,
  onCenterCardClick,
  onExitZoom,
  reducedMotion,
}) {
  const containerRef = useRef(null)

  // Keep latest React props/callbacks in a ref so the WebGL loop never restarts on prop updates
  const stateRef = useRef({})
  stateRef.current = {
    hoveredIndex,
    activeTreeIndex,
    focusedIndex,
    hoveredSub,
    activeSubIndex,
    reducedMotion,
    onHover,
    onDraggingChange,
    onSelectProject,
    onActiveTreeChange,
    onHoverSub,
    onSubIndexChange,
    onCenterCardClick,
    onExitZoom,
  }

  const subSyncRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let disposed = false
    const scene = new Scene()
    scene.background = new Color('#111113')

    const camera = new PerspectiveCamera(40, Math.max(container.clientWidth, 1) / Math.max(container.clientHeight, 1), 0.1, 40)
    camera.position.set(0, 4.5, 8.45)

    const renderer = new WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
      alpha: false,
      stencil: false,
    })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5))
    renderer.setSize(container.clientWidth, container.clientHeight)
    renderer.domElement.style.display = 'block'
    renderer.domElement.style.width = '100%'
    renderer.domElement.style.height = '100%'
    container.appendChild(renderer.domElement)

    const maxAniso = Math.min(6, renderer.capabilities.getMaxAnisotropy())
    const midIndex = (items.length - 1) / 2

    // Shared 1x1 dark placeholder texture so every card material always renders cleanly on frame 0
    const placeholderTex = new DataTexture(new Uint8Array([24, 24, 28, 255]), 1, 1, RGBAFormat)
    placeholderTex.colorSpace = SRGBColorSpace
    placeholderTex.needsUpdate = true

    // Shared geometries
    const treeGeo = createCurvedPlaneGeometry(TREE_CARD_W, TREE_CARD_H, TREE_RADIUS, 16, 1)
    const subGeo = createCurvedPlaneGeometry(SUB_CARD_W, SUB_CARD_H, SUB_RADIUS, 16, 1)
    const trunkGeo = new CylinderGeometry(0.01, 0.01, items.length * TIER_STEP + 0.8, 8)
    const linesGeo = createTreeLinesGeometry(items.length, midIndex)

    const trunkMat = new MeshBasicMaterial({ color: '#52525b', transparent: true, opacity: 0.24 })
    const linesMat = new LineBasicMaterial({ color: '#71717a', transparent: true, opacity: 0.16 })

    const treeGroup = new Group()
    treeGroup.add(new Mesh(trunkGeo, trunkMat))
    treeGroup.add(new LineSegments(linesGeo, linesMat))
    scene.add(treeGroup)

    const subGroup = new Group()
    subGroup.visible = false
    scene.add(subGroup)

    const treeMeshes = []
    const treeMaterials = []
    const subMaterials = []
    let subMeshes = []
    let loadedProjectId = null
    let zoomEnteredAt = 0

    const worldPos = new Vector3()
    const hitWorldPos = new Vector3()
    const raycaster = new Raycaster()
    const pointer = new Vector2(99, 99)
    let pointerDirty = false

    // Build outer 3D tree synchronously so clicking/scrolling never waits on network loads
    items.forEach((item, i) => {
      const initialTex = textureCache.get(item.cover) || placeholderTex
      const mat = createCardMaterial(initialTex, item.accent)
      const mesh = new Mesh(treeGeo, mat)
      const y = (midIndex - i) * TIER_STEP
      const angle = i * ANGLE_STEP
      mesh.position.set(Math.sin(angle) * TREE_RADIUS, y, Math.cos(angle) * TREE_RADIUS)
      mesh.rotation.set(0, angle, 0)
      mesh.userData = { kind: 'tree', index: i, angle }
      treeGroup.add(mesh)
      treeMeshes.push(mesh)
      treeMaterials.push(mat)

      if (!textureCache.has(item.cover)) {
        loadCachedTexture(item.cover, maxAniso).then((tex) => {
          if (!disposed && tex) mat.uniforms.uMap.value = tex
        })
      }
    })

    let subScale = 0.76
    let subVel = 0
    let prevSubRot = 0
    let activeSubRef = 0

    // Silent background preload of active project's section images so zooming feels instant
    const preloadSections = (proj) => {
      if (!proj) return
      proj.sections.forEach((s) => loadCachedTexture(s.image, maxAniso))
    }

    const rebuildSubGallery = (proj) => {
      subMeshes.forEach((m) => subGroup.remove(m))
      subMaterials.forEach((m) => m.dispose())
      subMeshes = []
      subMaterials.length = 0

      if (!proj) {
        loadedProjectId = null
        subGroup.visible = false
        return
      }

      const targetId = proj.id
      loadedProjectId = targetId
      zoomEnteredAt = performance.now()
      subScale = 0.76
      subVel = 0
      prevSubRot = 0
      activeSubRef = 0
      subGroup.rotation.y = 0
      subGroup.scale.setScalar(0.76)

      // Mount curved section meshes immediately on frame 0 so clicks never hit an empty scene
      const count = proj.sections.length
      proj.sections.forEach((sec, i) => {
        const cached = textureCache.get(sec.image)
        const initialTex = cached || (i === 0 ? textureCache.get(proj.cover) : null) || placeholderTex
        const mat = createCardMaterial(initialTex, proj.accent)
        const mesh = new Mesh(subGeo, mat)
        const angle = (i / count) * Math.PI * 2
        mesh.position.set(Math.sin(angle) * SUB_RADIUS, 0, Math.cos(angle) * SUB_RADIUS)
        mesh.rotation.set(0, angle, 0)
        mesh.userData = { kind: 'sub', index: i, angle }
        subGroup.add(mesh)
        subMeshes.push(mesh)
        subMaterials.push(mat)

        if (!cached) {
          loadCachedTexture(sec.image, maxAniso).then((tex) => {
            if (!disposed && loadedProjectId === targetId && tex) {
              mat.uniforms.uMap.value = tex
            }
          })
        }
      })
      subGroup.visible = true
    }
    subSyncRef.current = rebuildSubGallery

    // Resize observer
    const ro = new ResizeObserver(() => {
      if (disposed) return
      const w = Math.max(container.clientWidth, 1)
      const h = Math.max(container.clientHeight, 1)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    })
    ro.observe(container)

    // Front-facing raycast helper so dim rear cards behind the trunk never hijack clicks or hovers
    const updatePointer = (e) => {
      const rect = renderer.domElement.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1
    }

    const pickFrontHit = (meshes, zThreshold) => {
      if (!meshes.length) return null
      raycaster.setFromCamera(pointer, camera)
      const hits = raycaster.intersectObjects(meshes, false)
      for (let i = 0; i < hits.length; i++) {
        hits[i].object.getWorldPosition(hitWorldPos)
        if (hitWorldPos.z > zThreshold) return hits[i].object.userData
      }
      return null
    }

    // Unified pointerdown -> pointermove -> pointerup intent handler (net displacement, not cumulative jitter)
    const dragState = {
      active: false,
      moved: false,
      pointerId: null,
      downX: 0,
      downY: 0,
      lastX: 0,
      lastTime: 0,
      pressedHit: null,
    }

    const onPointerDown = (e) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return
      updatePointer(e)
      const s = stateRef.current
      const isZoomed = s.focusedIndex !== null
      const now = performance.now()

      dragState.active = true
      dragState.moved = false
      dragState.pointerId = e.pointerId
      dragState.downX = e.clientX
      dragState.downY = e.clientY
      dragState.lastX = e.clientX
      dragState.lastTime = now
      dragState.pressedHit = isZoomed ? pickFrontHit(subMeshes, -0.4) : pickFrontHit(treeMeshes, -0.5)

      dragVelRef.current = 0
      subVelRef.current = 0

      try {
        renderer.domElement.setPointerCapture?.(e.pointerId)
      } catch {
        // Ignore if capture is unavailable for synthetic pointers
      }
    }

    const onPointerMove = (e) => {
      updatePointer(e)
      if (!dragState.active) {
        pointerDirty = true
        return
      }

      const netDist = Math.hypot(e.clientX - dragState.downX, e.clientY - dragState.downY)
      if (netDist > 4 && !dragState.moved) {
        dragState.moved = true
        stateRef.current.onDraggingChange?.(true)
      }

      const now = performance.now()
      const dx = e.clientX - dragState.lastX
      const dt = Math.max((now - dragState.lastTime) / 1000, 0.008)
      dragState.lastX = e.clientX
      dragState.lastTime = now

      if (!dragState.moved) return

      const s = stateRef.current
      const isZoomed = s.focusedIndex !== null
      const angleStep = dx * 0.0046
      if (isZoomed) {
        const proj = items[s.focusedIndex]
        const count = proj ? proj.sections.length : 1
        const minRot = -((count - 1) / count) * Math.PI * 2
        subTargetRotRef.current = clamp(subTargetRotRef.current + angleStep, minRot, 0)
        subVelRef.current = clamp(angleStep / dt, -2.4, 2.4)
      } else {
        dragOffsetRef.current += angleStep
        dragVelRef.current = clamp(angleStep / dt, -3.2, 3.2)
      }
    }

    const finishPointer = (e, cancelled) => {
      if (!dragState.active) return
      const netDist = Math.hypot(e.clientX - dragState.downX, e.clientY - dragState.downY)
      const wasClick = !cancelled && netDist < 12
      const pressedHit = dragState.pressedHit

      try {
        if (dragState.pointerId !== null) {
          renderer.domElement.releasePointerCapture?.(dragState.pointerId)
        }
      } catch {
        // Ignore if already released
      }

      dragState.active = false
      dragState.moved = false
      dragState.pointerId = null
      dragState.pressedHit = null
      stateRef.current.onDraggingChange?.(false)

      if (!wasClick) return

      updatePointer(e)
      const s = stateRef.current
      const isZoomed = s.focusedIndex !== null

      if (!isZoomed) {
        const hit = pressedHit || pickFrontHit(treeMeshes, -0.5)
        if (hit) {
          preloadSections(items[hit.index])
          zoomEnteredAt = performance.now()
          s.onSelectProject(hit.index)
        }
        return
      }

      const hit = pressedHit || pickFrontHit(subMeshes, -0.4)
      if (!hit) {
        if (performance.now() - zoomEnteredAt > 260) {
          s.onExitZoom()
        }
        return
      }

      const proj = items[s.focusedIndex]
      if (!proj) return
      if (hit.index === activeSubRef) {
        s.onCenterCardClick()
      } else {
        subTargetRotRef.current = -(hit.index / proj.sections.length) * Math.PI * 2
        subVelRef.current = 0
      }
    }

    const onPointerUp = (e) => finishPointer(e, false)
    const onPointerCancel = (e) => finishPointer(e, true)

    const onContextLost = (e) => {
      e.preventDefault()
      if (rafId) {
        cancelAnimationFrame(rafId)
        rafId = 0
      }
    }
    const onContextRestored = () => {
      if (visible && !rafId && !disposed) {
        lastTime = performance.now()
        rafId = requestAnimationFrame(tick)
      }
    }

    renderer.domElement.addEventListener('pointerdown', onPointerDown)
    renderer.domElement.addEventListener('pointermove', onPointerMove, { passive: true })
    renderer.domElement.addEventListener('pointerup', onPointerUp)
    renderer.domElement.addEventListener('pointercancel', onPointerCancel)
    renderer.domElement.addEventListener('webglcontextlost', onContextLost)
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored)

    // Animation loop (paused automatically when scrolled away or tab hidden)
    let rafId = 0
    let visible = true
    let lastTime = performance.now()
    let treeFade = 1
    let treeVel = 0
    let prevTreeRot = 0
    let activeBranch = -1

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries.some((e) => e.isIntersecting)
        if (visible && !rafId && !disposed) {
          lastTime = performance.now()
          rafId = requestAnimationFrame(tick)
        }
      },
      { rootMargin: '300px 0px' },
    )
    if (sectionRef.current) io.observe(sectionRef.current)

    function tick(now) {
      rafId = 0
      if (disposed || !visible) return

      const dt = Math.min((now - lastTime) / 1000, 0.05)
      lastTime = now
      const s = stateRef.current
      const isZoomed = s.focusedIndex !== null

      // Frame-locked scroll read directly inside RAF (1:1 synced with Lenis)
      let scrollProgress = 0
      if (sectionRef.current) {
        const r = sectionRef.current.getBoundingClientRect()
        const vh = window.innerHeight
        const total = Math.max(r.height - vh, vh)
        scrollProgress = MathUtils.clamp(-r.top / total, 0, 1)
      }

      // Raycast front-facing hover at most once per frame when pointer moved
      if (pointerDirty && !dragState.active) {
        pointerDirty = false
        if (!isZoomed) {
          const hit = pickFrontHit(treeMeshes, -0.5)
          const nextHover = hit ? hit.index : null
          if (nextHover !== s.hoveredIndex) {
            if (nextHover !== null) preloadSections(items[nextHover])
            s.onHover(nextHover)
          }
        } else {
          const hit = pickFrontHit(subMeshes, -0.4)
          const nextHoverSub = hit ? hit.index : null
          if (nextHoverSub !== s.hoveredSub) s.onHoverSub(nextHoverSub)
        }
      }

      treeFade = damp(treeFade, isZoomed ? 0 : 1, 7.5, dt)
      treeGroup.visible = treeFade > 0.015
      trunkMat.opacity = 0.24 * treeFade
      linesMat.opacity = 0.16 * treeFade

      if (!isZoomed) {
        if (!dragState.active && Math.abs(dragVelRef.current) > 0.0005) {
          dragOffsetRef.current += dragVelRef.current * dt
          dragVelRef.current *= Math.exp(-5.4 * dt)
        }

        const maxStep = Math.max(items.length - 1, 1)
        const rawStep = scrollProgress * maxStep
        const targetRot = -(rawStep * ANGLE_STEP) + dragOffsetRef.current
        treeGroup.rotation.y = damp(treeGroup.rotation.y, targetRot, 9.5, dt)

        const instVel = (treeGroup.rotation.y - prevTreeRot) / Math.max(dt, 0.001)
        prevTreeRot = treeGroup.rotation.y
        treeVel = damp(treeVel, instVel, 9, dt)

        const targetCamY = (midIndex - rawStep) * TIER_STEP
        const aspect = camera.aspect
        const baseZ = aspect < 1.05 ? 9.6 : 8.45
        const spinPull = Math.min(Math.abs(treeVel) * 0.12, 0.35)

        camera.position.z = damp(camera.position.z, baseZ + spinPull, 8.5, dt)
        camera.position.y = damp(camera.position.y, targetCamY + 0.08, 9.5, dt)
        camera.lookAt(0, camera.position.y - 0.14, 0)

        const nearestBranch = MathUtils.clamp(Math.round(rawStep), 0, maxStep)
        if (nearestBranch !== activeBranch) {
          activeBranch = nearestBranch
          preloadSections(items[nearestBranch])
          s.onActiveTreeChange(nearestBranch)
        }

        for (let i = 0; i < treeMeshes.length; i++) {
          const mesh = treeMeshes[i]
          const u = treeMaterials[i].uniforms
          const isHov = s.hoveredIndex === i ? 1 : 0
          const isAct = nearestBranch === i ? 1 : 0

          mesh.getWorldPosition(worldPos)
          const facing = MathUtils.clamp((worldPos.z + TREE_RADIUS) / (TREE_RADIUS * 2), 0, 1)

          u.uHover.value = damp(u.uHover.value, isHov, 9, dt)
          u.uActive.value = damp(u.uActive.value, isAct, 7, dt)
          u.uFacing.value = Math.pow(facing, 0.72)
          u.uAlpha.value = treeFade
          u.uVelocity.value = treeVel
          u.uShift.value = s.reducedMotion ? 0 : Math.min(Math.abs(treeVel) * 0.0016, 0.0045)

          const angle = mesh.userData.angle
          const r = TREE_RADIUS + (isHov ? 0.14 : isAct ? 0.08 : 0)
          mesh.position.x = damp(mesh.position.x, Math.sin(angle) * r, 9, dt)
          mesh.position.z = damp(mesh.position.z, Math.cos(angle) * r, 9, dt)
          const sc = damp(mesh.scale.x, isHov ? 1.045 : isAct ? 1.015 : 0.96, 9, dt)
          mesh.scale.set(sc, sc, 1)
        }
      } else {
        const proj = items[s.focusedIndex]
        const count = proj ? proj.sections.length : 1
        const minRot = -((count - 1) / count) * Math.PI * 2
        if (!dragState.active && Math.abs(subVelRef.current) > 0.0005) {
          subTargetRotRef.current = MathUtils.clamp(subTargetRotRef.current + subVelRef.current * dt, minRot, 0)
          subVelRef.current *= Math.exp(-7 * dt)
        }

        subGroup.rotation.y = damp(subGroup.rotation.y, subTargetRotRef.current, 8.5, dt)
        subScale = damp(subScale, 1, 8, dt)
        subGroup.scale.setScalar(subScale)

        const instVel = (subGroup.rotation.y - prevSubRot) / Math.max(dt, 0.001)
        prevSubRot = subGroup.rotation.y
        subVel = damp(subVel, instVel, 9, dt)

        const aspect = camera.aspect
        const zoomedZ = aspect < 1.05 ? 8.6 : 7.15
        const spinPull = Math.min(Math.abs(subVel) * 0.12, 0.35)
        camera.position.z = damp(camera.position.z, zoomedZ + spinPull, 7.5, dt)
        camera.position.y = damp(camera.position.y, 0.04, 7.5, dt)
        camera.lookAt(0, 0, 0)

        if (proj) {
          const step = (Math.PI * 2) / proj.sections.length
          const norm = (((-subGroup.rotation.y % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2))
          const idx = Math.round(norm / step) % proj.sections.length
          if (idx !== activeSubRef) {
            activeSubRef = idx
            s.onSubIndexChange(idx)
          }

          for (let i = 0; i < subMeshes.length; i++) {
            const mesh = subMeshes[i]
            const u = subMaterials[i].uniforms
            const isHov = s.hoveredSub === i ? 1 : 0
            const isAct = idx === i ? 1 : 0

            mesh.getWorldPosition(worldPos)
            const facing = MathUtils.clamp((worldPos.z + SUB_RADIUS) / (SUB_RADIUS * 2), 0, 1)

            u.uHover.value = damp(u.uHover.value, isHov, 9, dt)
            u.uActive.value = damp(u.uActive.value, isAct, 8, dt)
            u.uFacing.value = Math.pow(facing, 0.68)
            u.uAlpha.value = 1
            u.uVelocity.value = subVel
            u.uShift.value = s.reducedMotion ? 0 : Math.min(Math.abs(subVel) * 0.0016, 0.0045)

            const angle = mesh.userData.angle
            const r = SUB_RADIUS + (isAct ? 0.22 : isHov ? 0.1 : 0)
            mesh.position.x = damp(mesh.position.x, Math.sin(angle) * r, 9, dt)
            mesh.position.z = damp(mesh.position.z, Math.cos(angle) * r, 9, dt)
            const sc = damp(mesh.scale.x, isAct ? 1.055 : isHov ? 1.025 : 0.96, 9, dt)
            mesh.scale.set(sc, sc, 1)
          }
        }
      }

      renderer.render(scene, camera)
      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)

    return () => {
      disposed = true
      cancelAnimationFrame(rafId)
      ro.disconnect()
      io.disconnect()
      renderer.domElement.removeEventListener('pointerdown', onPointerDown)
      renderer.domElement.removeEventListener('pointermove', onPointerMove)
      renderer.domElement.removeEventListener('pointerup', onPointerUp)
      renderer.domElement.removeEventListener('pointercancel', onPointerCancel)
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost)
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored)
      placeholderTex.dispose()
      treeGeo.dispose()
      subGeo.dispose()
      trunkGeo.dispose()
      linesGeo.dispose()
      trunkMat.dispose()
      linesMat.dispose()
      treeMaterials.forEach((m) => m.dispose())
      subMaterials.forEach((m) => m.dispose())
      renderer.dispose()
      renderer.domElement.remove()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [items])

  // Sync zoomed project gallery when focusedIndex changes
  useEffect(() => {
    const proj = focusedIndex !== null ? items[focusedIndex] : null
    subSyncRef.current?.(proj)
  }, [focusedIndex, items])

  return <div ref={containerRef} className="h-full w-full" />
}
