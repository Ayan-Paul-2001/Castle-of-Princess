import {
  BufferGeometry, Float32BufferAttribute, MathUtils, Mesh,
  OrthographicCamera, PlaneGeometry, Points, Scene, ShaderMaterial, Vector2,
  WebGLRenderer,
} from 'three'

// Draw the glass pill, bevel, specular light, and (on mobile) the opening/closing
// golden light curtain + panel perimeter rim in one GPU pass. Distances are in CSS px.
const fragmentShader = `
  varying vec2 vUv;
  uniform vec2 size;
  uniform float center, level, radius, span, shine, opacity, pulse, origin;
  uniform float reveal, energy, direction, time, isMobile;

  float sdRoundedBox(vec2 p, vec2 b, float r) {
    vec2 q = abs(p) - b + r;
    return min(max(q.x, q.y), 0.) + length(max(q, 0.)) - r;
  }

  void main() {
    float x = vUv.x * size.x;
    float y = (1. - vUv.y) * size.y;
    vec2 p = vec2(x - center, level - y);

    // ── Active / hovered / tapped golden glass pill (shared with desktop) ──
    float straight = max(0., span * .5 - radius - 1.);
    float d = length(vec2(max(abs(p.x) - straight, 0.), p.y)) - radius;
    float inside = 1. - smoothstep(-.7, .7, d);
    float bevel = 1. - smoothstep(.15, 1.05, abs(d));
    float halo = exp(-abs(d) * .32);

    float sweepShine = mix(-span * .38, shine, reveal);
    float light = exp(-abs(p.x - sweepShine) * .05);
    float base = smoothstep(.25, 1., -p.y / radius);
    float glint = light * base;

    float wave = abs(length(vec2(p.x + center - origin, p.y)) - pulse * span);
    float ripple = exp(-wave * .1) * (1. - pulse) * inside;

    vec3 gold = vec3(1., .76, .35);
    vec3 champagne = vec3(1., .96, .76);
    vec3 highlight = vec3(1., .99, .84);

    vec3 pillColor = mix(gold, champagne, clamp(glint + .25 * bevel, 0., 1.));
    float glass = inside * (.065 + .045 * vUv.y + .055 * light);
    float edge = bevel * (.46 + .2 * vUv.y + 1.3 * glint);
    float glow = halo * (.09 + .85 * glint);
    float flare = exp(-abs(p.y + radius) * .65) * pow(light, 1.7);
    pillColor = mix(pillColor, highlight, flare);

    // On mobile, progressively ignite the pill as the golden opening curtain passes over it.
    float pillGate = 1.;
    if (isMobile > .5) {
      float curtainY = size.y * reveal;
      pillGate = smoothstep(level - 68., level + 40., curtainY + 28.) * smoothstep(0., .16, reveal);
    }
    float pillAlpha = (glass + edge + glow + flare + .25 * ripple) * opacity * pillGate;

    // Desktop exits early with the exact pill shading.
    if (isMobile < .5) {
      gl_FragColor = vec4(pillColor, min(1., pillAlpha));
      return;
    }

    // ── Mobile opening/closing golden curtain, ambient aura & liquid-gold rim ──
    vec2 halfSize = size * .5;
    float panelRadius = min(27., min(halfSize.x, halfSize.y) - 1.);
    float panelDist = sdRoundedBox(vec2(x, y) - halfSize, halfSize - vec2(1.), panelRadius);
    float panelMask = 1. - smoothstep(-.8, .8, panelDist);
    float panelRim = 1. - smoothstep(.1, 1.5, abs(panelDist));
    float panelHalo = exp(-abs(panelDist) * .12) * panelMask;

    // Travelling energy crest along the top-right -> bottom perimeter during open/close.
    float transition = sin(clamp(reveal, 0., 1.) * 3.14159265);
    float motionBoost = max(transition, energy * .85);
    float curtainY = size.y * reveal;

    // Slightly arched wave crest originating from the top-right menu toggle.
    float arch = (1. - vUv.x) * 26. * transition;
    float waveY = curtainY - arch;
    float distToWave = y - waveY;
    float absWave = abs(distToWave);

    // Directional golden focal beam sliding across the crest as it opens or closes.
    float focusX = mix(.88, .18, reveal);
    float beam = exp(-abs(vUv.x - focusX) * 4.2);
    float crestLine = exp(-absWave * .42);
    float crestBloom = exp(-absWave * .055);
    // Warm trailing veil behind the moving edge (above on open, below on close).
    float trailSide = direction >= 0.
      ? (1. - smoothstep(-95., 14., distToWave))
      : smoothstep(-14., 95., distToWave);
    float trail = trailSide * exp(-absWave * .018) * .22;

    float sweepAlpha = (
      (.26 + .74 * beam) * (crestLine * .92 + crestBloom * .32) + trail
    ) * motionBoost * panelMask;

    // Animated golden rim: ignites brightly along the unfurling edge and settles to a warm bevel.
    float rimProgress = smoothstep(y - 44., y + 36., curtainY + 20.);
    float rimGlint = exp(-abs(y - waveY) * .04) * motionBoost;
    float ambientRimBreath = .85 + .15 * sin(time * 1.4 + vUv.x * 3.5);
    float rimAlpha = (
      panelRim * (.22 * ambientRimBreath + .95 * rimGlint) +
      panelHalo * (.055 + .22 * rimGlint)
    ) * rimProgress * smoothstep(0., .12, reveal);

    // Subtle candlelit champagne sheen anchored near the top-right menu button.
    vec2 cornerVec = vec2((vUv.x - .92) * (size.x / max(size.y, 1.)), (1. - vUv.y) - .04);
    float cornerAura = exp(-dot(cornerVec, cornerVec) * 3.6) * (.075 + .11 * motionBoost) * reveal * panelMask;

    // Soft silk sheen gliding diagonally across the panel during the open/close motion.
    float diag = abs((vUv.x * .65 + (1. - vUv.y) * .85) - mix(.1, 1.35, reveal));
    float silkSheen = exp(-diag * 6.5) * .095 * motionBoost * panelMask;

    vec3 curtainColor = mix(gold, champagne, clamp(beam * .55 + rimGlint * .5, 0., 1.));
    curtainColor = mix(curtainColor, highlight, clamp(crestLine * beam * .85, 0., 1.));

    float bgAlpha = min(1., sweepAlpha + rimAlpha + cornerAura + silkSheen);
    float totalAlpha = min(1., pillAlpha + bgAlpha);
    vec3 finalColor = totalAlpha > .0001
      ? (pillColor * pillAlpha + curtainColor * bgAlpha) / max(pillAlpha + bgAlpha, .0001)
      : gold;

    gl_FragColor = vec4(finalColor, totalAlpha);
  }
`

// Lightweight floating champagne-gold dust motes synchronized with the mobile menu animation.
const dustVertexShader = `
  attribute vec3 aSeed;
  uniform float time, reveal, energy, ratio, direction;
  varying float vAlpha;
  varying float vTemp;

  void main() {
    float phase = aSeed.x * 6.2831853;
    float speed = .35 + aSeed.y * .55;

    // Gentle luxury drift in normalized panel coordinates.
    float driftX = sin(time * speed + phase) * .032;
    float driftY = mod(aSeed.z - time * (.025 + aSeed.y * .02) + 1., 1.);

    // During open/close, lift motes slightly along the direction of motion.
    float pull = (1. - reveal) * (direction >= 0. ? -.08 : .06) * (.5 + aSeed.y);
    float nx = clamp(position.x + driftX, .04, .96);
    float ny = clamp(driftY + pull, .03, .97);

    // Convert normalized panel coords (top-down ny) to NDC (-1..1).
    vec2 ndc = vec2(nx * 2. - 1., 1. - ny * 2.);
    gl_Position = vec4(ndc, 0., 1.);

    // Particles bloom softly as the golden wave crosses their height, then shimmer calmly.
    float waveDist = abs(ny - reveal);
    float waveSpark = exp(-waveDist * 7.5) * max(sin(reveal * 3.14159265), energy);
    float revealed = smoothstep(ny - .14, ny + .08, reveal + .04);
    float twinkle = .55 + .45 * sin(time * (1.4 + aSeed.y * 1.6) + phase * 2.);

    vAlpha = (revealed * .32 * twinkle + waveSpark * .82) * smoothstep(0., .08, reveal);
    vTemp = clamp(aSeed.y * .5 + waveSpark * .75, 0., 1.);

    float px = (4.5 + aSeed.y * 6.5 + waveSpark * 5.5) * ratio;
    gl_PointSize = px;
  }
`

const dustFragmentShader = `
  varying float vAlpha;
  varying float vTemp;

  void main() {
    float d = length(gl_PointCoord - .5);
    if (d > .5) discard;
    float core = exp(-d * d * 18.);
    float halo = 1. - smoothstep(0., .5, d);
    float shape = halo * .55 + core * .85;
    vec3 color = mix(vec3(1., .74, .32), vec3(1., .98, .82), clamp(vTemp + core * .45, 0., 1.));
    gl_FragColor = vec4(color, min(1., shape * vAlpha));
  }
`

export type NavigationGlowHandle = {
  setReveal: (value: number, opening?: boolean) => void
  dispose: () => void
}

export function attachGlow(canvas: HTMLCanvasElement, mobile: boolean): NavigationGlowHandle | undefined {
  if (!canvas.parentElement) return
  const rail = canvas.parentElement
  const context = canvas.getContext('webgl2', { alpha: true, depth: false, antialias: true })
  if (!context) return

  const renderer = new WebGLRenderer({ canvas, context, alpha: true, antialias: true })
  const camera = new OrthographicCamera(-1, 1, 1, -1, 0, 2)
  const scene = new Scene()
  const geometry = new PlaneGeometry(2, 2)
  const uniforms = {
    size: { value: new Vector2() },
    level: { value: 0 },
    radius: { value: 1 },
    reveal: { value: mobile ? 0 : 1 },
    energy: { value: 0 },
    direction: { value: 1 },
    time: { value: 0 },
    isMobile: { value: mobile ? 1 : 0 },
    center: { value: 0 },
    span: { value: 0 },
    shine: { value: 0 },
    opacity: { value: 0 },
    pulse: { value: 1 },
    origin: { value: 0 },
  }
  const material = new ShaderMaterial({
    uniforms,
    transparent: true,
    depthTest: false,
    depthWrite: false,
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy, 0., 1.);
      }
    `,
    fragmentShader,
  })
  scene.add(new Mesh(geometry, material))

  let dustGeometry: BufferGeometry | undefined
  let dustMaterial: ShaderMaterial | undefined
  if (mobile) {
    const count = 42
    const positions = new Float32Array(count * 3)
    const seeds = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      // Golden-ratio distribution for balanced luxury coverage without clumping.
      const x = ((i * 0.61803398875 + 0.13) % 1) * 0.9 + 0.05
      const y = (i + 0.5) / count
      positions[i * 3] = x
      positions[i * 3 + 1] = y
      positions[i * 3 + 2] = 0
      seeds[i * 3] = (i * 0.371 + 0.19) % 1
      seeds[i * 3 + 1] = ((i * 0.754877666) % 1)
      seeds[i * 3 + 2] = y
    }
    dustGeometry = new BufferGeometry()
    dustGeometry.setAttribute('position', new Float32BufferAttribute(positions, 3))
    dustGeometry.setAttribute('aSeed', new Float32BufferAttribute(seeds, 3))
    dustMaterial = new ShaderMaterial({
      transparent: true,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        time: uniforms.time,
        reveal: uniforms.reveal,
        energy: uniforms.energy,
        direction: uniforms.direction,
        ratio: { value: 1 },
      },
      vertexShader: dustVertexShader,
      fragmentShader: dustFragmentShader,
    })
    const points = new Points(dustGeometry, dustMaterial)
    points.frustumCulled = false
    scene.add(points)
  }

  let frame = 0
  let last = 0
  let hover: HTMLElement | null = null
  const linkSelector = mobile ? 'a:not(.mobile-login)' : 'a'
  const target = { center: 0, level: 0, radius: 1, span: 0, shine: 0, opacity: 0 }
  const keys = ['center', 'level', 'radius', 'span', 'shine', 'opacity'] as const

  function draw(now: number) {
    frame = 0
    const dt = MathUtils.clamp((now - last) / 1000, 0, .05)
    last = now
    uniforms.time.value += dt
    uniforms.energy.value = MathUtils.damp(uniforms.energy.value, 0, 7.5, dt)
    if (uniforms.energy.value < 0.002) uniforms.energy.value = 0

    let moving = false
    for (const key of keys) {
      const field = uniforms[key]
      field.value = MathUtils.damp(field.value, target[key], key === 'shine' ? 12 : 20, dt)
      if (Math.abs(target[key] - field.value) < .001) field.value = target[key]
      else moving = true
    }
    uniforms.pulse.value = Math.min(1, uniforms.pulse.value + dt * 2.5)
    renderer.render(scene, camera)

    // Keep animating gently while mobile menu is open (for dust shimmer & rim breathing),
    // and stop completely (0% CPU/GPU) the instant the menu finishes closing.
    if (mobile && uniforms.reveal.value <= 0.001) return
    const keepAlive = mobile
      ? uniforms.reveal.value > 0.001 || uniforms.energy.value > 0
      : false
    if (moving || uniforms.pulse.value < 1 || keepAlive) {
      frame = requestAnimationFrame(draw)
    }
  }

  function requestDraw() {
    if (frame) return
    last = performance.now()
    frame = requestAnimationFrame(draw)
  }

  function aim(pointerX?: number) {
    const active = rail.querySelector<HTMLElement>(`${linkSelector}[aria-current]`)
    const focused = rail.querySelector<HTMLElement>(`${linkSelector}:focus-visible`)
    const link = hover ?? focused ?? active
    target.opacity = link ? 1 : 0
    if (link) {
      const left = link.offsetLeft
      target.span = link.offsetWidth
      target.center = left + target.span / 2
      target.level = link.offsetTop + link.offsetHeight / 2
      target.radius = Math.max(1, link.offsetHeight / 2 - 1)
      const offset = pointerX === undefined ? target.span * .14 : pointerX - target.center
      target.shine = MathUtils.clamp(offset, -target.span * .33, target.span * .33)
      if (!uniforms.opacity.value) {
        uniforms.center.value = target.center
        uniforms.level.value = target.level
        uniforms.radius.value = target.radius
        uniforms.span.value = target.span
        uniforms.shine.value = -target.span * .3
      }
    }
    requestDraw()
  }

  function syncSize() {
    const { clientWidth: width, clientHeight: height } = rail
    if (!width || !height) return
    const ratio = Math.min(2, window.devicePixelRatio || 1)
    renderer.setPixelRatio(ratio)
    renderer.setSize(width, height, false)
    uniforms.size.value.set(width, height)
    if (dustMaterial) dustMaterial.uniforms.ratio.value = ratio
    aim()
  }

  const resize = new ResizeObserver(syncSize)
  resize.observe(rail)
  rail.querySelectorAll(linkSelector).forEach((link) => resize.observe(link))
  syncSize()

  const changes = new MutationObserver(() => aim())
  changes.observe(rail, { attributes: true, attributeFilter: ['aria-current'], childList: true, subtree: true })

  const events = new AbortController()
  const options = { signal: events.signal }
  const reset = () => {
    hover = null
    aim()
  }
  const track = (event: PointerEvent) => {
    if (event.pointerType === 'touch') return
    hover = rail.querySelector<HTMLElement>(`${linkSelector}:hover`)
    aim(event.clientX - canvas.getBoundingClientRect().left)
  }
  rail.addEventListener('pointermove', track, options)
  if (mobile) {
    rail.addEventListener('pointerdown', (event) => {
      if (!(event.target instanceof Element)) return
      hover = event.target.closest<HTMLElement>(linkSelector)
      aim(event.clientX - canvas.getBoundingClientRect().left)
    }, options)
    rail.addEventListener('pointercancel', reset, options)
  }
  rail.addEventListener('pointerleave', reset, options)
  rail.addEventListener('focusin', () => {
    if (rail.querySelector(`${linkSelector}:focus-visible`)) reset()
  }, options)
  rail.addEventListener('focusout', reset, options)
  rail.addEventListener('click', (event) => {
    if (!(event.target instanceof Element)) return
    const clicked = event.target.closest<HTMLElement>(linkSelector)
    if (!clicked) return
    hover = clicked
    const bounds = canvas.getBoundingClientRect()
    uniforms.origin.value = event.detail ? event.clientX - bounds.left : target.center
    uniforms.pulse.value = 0
    aim(event.detail ? event.clientX - bounds.left : undefined)
  }, options)
  canvas.addEventListener('webglcontextlost', (event) => {
    event.preventDefault()
    rail.removeAttribute('data-lit')
  }, options)
  canvas.addEventListener('webglcontextrestored', () => {
    rail.dataset.lit = ''
    syncSize()
  }, options)
  rail.dataset.lit = ''

  return {
    setReveal(value: number, opening?: boolean) {
      const clamped = MathUtils.clamp(value, 0, 1)
      const delta = Math.abs(clamped - uniforms.reveal.value)
      uniforms.reveal.value = clamped
      if (opening !== undefined) {
        uniforms.direction.value = opening ? 1 : -1
      }
      if (delta > 0.0005) {
        uniforms.energy.value = Math.min(1, uniforms.energy.value + delta * 4.5)
      }
      if (!clamped) {
        hover = null
        uniforms.energy.value = 0
      } else if (uniforms.size.value.x === 0) {
        syncSize()
      }
      requestDraw()
    },
    dispose() {
      events.abort()
      cancelAnimationFrame(frame)
      changes.disconnect()
      resize.disconnect()
      rail.removeAttribute('data-lit')
      geometry.dispose()
      material.dispose()
      dustGeometry?.dispose()
      dustMaterial?.dispose()
      renderer.dispose()
    },
  }
}
