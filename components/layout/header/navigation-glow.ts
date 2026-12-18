import {
  MathUtils, Mesh, OrthographicCamera, PlaneGeometry, Scene,
  ShaderMaterial, Vector2, WebGLRenderer,
} from 'three'

// Draw the glass, bevel and light in one pass. All distances are in CSS pixels.
const fragmentShader = `
  varying vec2 vUv;
  uniform vec2 size;
  uniform float center, span, shine, opacity, pulse, origin;

  void main() {
    vec2 p = (vUv - .5) * size;
    p.x += size.x * .5 - center;
    float radius = size.y * .5 - 5.;
    float straight = max(0., span * .5 - radius - 1.);
    float d = length(vec2(max(abs(p.x) - straight, 0.), p.y)) - radius;
    float inside = 1. - smoothstep(-.7, .7, d);
    float bevel = 1. - smoothstep(.15, 1.05, abs(d));
    float halo = exp(-abs(d) * .32);
    float light = exp(-abs(p.x - shine) * .05);
    float base = smoothstep(.25, 1., -p.y / radius);
    float glint = light * base;
    float wave = abs(length(vec2(p.x + center - origin, p.y)) - pulse * span);
    float ripple = exp(-wave * .1) * (1. - pulse) * inside;

    vec3 gold = vec3(1., .76, .35);
    vec3 color = mix(gold, vec3(1., .96, .76), clamp(glint + .25 * bevel, 0., 1.));
    float glass = inside * (.065 + .045 * vUv.y + .055 * light);
    float edge = bevel * (.46 + .2 * vUv.y + 1.3 * glint);
    float glow = halo * (.09 + .85 * glint);
    float flare = exp(-abs(p.y + radius) * .65) * pow(light, 1.7);
    color = mix(color, vec3(1., .99, .84), flare);
    gl_FragColor = vec4(color, min(1., glass + edge + glow + flare + .25 * ripple) * opacity);
  }
`

export function attachGlow(canvas: HTMLCanvasElement) {
  if (!canvas.parentElement) return
  const rail = canvas.parentElement
  const context = canvas.getContext('webgl2', { alpha: true, depth: false })
  if (!context) return

  const renderer = new WebGLRenderer({ canvas, context, alpha: true })
  const camera = new OrthographicCamera(-1, 1, 1, -1, 0, 2)
  const scene = new Scene()
  const geometry = new PlaneGeometry(2, 2)
  const uniforms = {
    size: { value: new Vector2() },
    center: { value: 0 }, span: { value: 0 }, shine: { value: 0 },
    opacity: { value: 0 }, pulse: { value: 1 }, origin: { value: 0 },
  }
  const material = new ShaderMaterial({
    uniforms, transparent: true, depthTest: false, depthWrite: false,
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

  let frame = 0
  let last = 0
  let hover: HTMLElement | null = null
  const target = { center: 0, span: 0, shine: 0, opacity: 0 }
  const keys = ['center', 'span', 'shine', 'opacity'] as const

  function draw(now: number) {
    frame = 0
    const dt = MathUtils.clamp((now - last) / 1000, 0, .05)
    last = now
    let moving = false
    for (const key of keys) {
      const field = uniforms[key]
      field.value = MathUtils.damp(field.value, target[key], key === 'shine' ? 12 : 20, dt)
      if (Math.abs(target[key] - field.value) < .001) field.value = target[key]
      else moving = true
    }
    uniforms.pulse.value = Math.min(1, uniforms.pulse.value + dt * 2.5)
    renderer.render(scene, camera)
    if (moving || uniforms.pulse.value < 1) frame = requestAnimationFrame(draw)
  }

  function requestDraw() {
    if (frame) return
    last = performance.now()
    frame = requestAnimationFrame(draw)
  }

  function aim(pointerX?: number) {
    const active = rail.querySelector<HTMLElement>('a[aria-current]')
    const link = hover ?? rail.querySelector<HTMLElement>('a:focus-visible') ?? active
    target.opacity = link ? 1 : 0
    if (link) {
      const left = link.offsetLeft
      target.span = link.offsetWidth
      target.center = left + target.span / 2
      const offset = pointerX === undefined ? target.span * .14 : pointerX - target.center
      target.shine = MathUtils.clamp(offset, -target.span * .33, target.span * .33)
      if (!uniforms.opacity.value) {
        uniforms.center.value = target.center
        uniforms.span.value = target.span
        uniforms.shine.value = -target.span * .3
      }
    }
    requestDraw()
  }

  const resize = new ResizeObserver(() => {
    const { clientWidth: width, clientHeight: height } = rail
    if (!width || !height) return
    renderer.setPixelRatio(Math.min(2, window.devicePixelRatio))
    renderer.setSize(width, height, false)
    uniforms.size.value.set(width, height)
    aim()
  })
  resize.observe(rail)
  rail.querySelectorAll('a').forEach((link) => resize.observe(link))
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
    hover = rail.querySelector<HTMLElement>('a:hover')
    aim(event.clientX - canvas.getBoundingClientRect().left)
  }
  rail.addEventListener('pointermove', track, options)
  rail.addEventListener('pointerleave', reset, options)
  rail.addEventListener('focusin', () => {
    if (rail.querySelector('a:focus-visible')) reset()
  }, options)
  rail.addEventListener('focusout', reset, options)
  rail.addEventListener('click', (event) => {
    if (!(event.target instanceof Element) || !event.target.closest('a')) return
    uniforms.origin.value = event.detail ? event.clientX - canvas.getBoundingClientRect().left : target.center
    uniforms.pulse.value = 0
    requestDraw()
  }, options)
  canvas.addEventListener('webglcontextlost', () => rail.removeAttribute('data-lit'), options)
  canvas.addEventListener('webglcontextrestored', () => {
    rail.dataset.lit = ''
    aim()
  }, options)
  rail.dataset.lit = ''

  return () => {
    events.abort()
    cancelAnimationFrame(frame)
    changes.disconnect()
    resize.disconnect()
    rail.removeAttribute('data-lit')
    geometry.dispose()
    material.dispose()
    renderer.dispose()
  }
}
