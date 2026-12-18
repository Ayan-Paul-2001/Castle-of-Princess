'use client'

import { useEffect, useRef } from 'react'
import {
  AdditiveBlending, BufferGeometry, Float32BufferAttribute, MathUtils,
  PerspectiveCamera, Points, Scene, ShaderMaterial, WebGLRenderer,
} from 'three'

export default function GoldDust() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const hero = canvas?.parentElement
    if (!canvas || !hero) return
    const context = canvas.getContext('webgl2', { alpha: true, depth: false, antialias: false })
    if (!context) return
    const renderer = new WebGLRenderer({ canvas, context, alpha: true })
    const scene = new Scene()
    const camera = new PerspectiveCamera(45, 1, 0.1, 20)
    camera.position.z = 5
    const geometry = new BufferGeometry()
    const positions = Array.from({ length: 155 }, () => [
      MathUtils.randFloat(-6, 6), MathUtils.randFloat(-3, 3), MathUtils.randFloat(-2, 2),
    ])
    geometry.setAttribute('position', new Float32BufferAttribute(positions.flat(), 3))
    const material = new ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: AdditiveBlending,
      uniforms: { time: { value: 0 }, ratio: { value: 1 } },
      vertexShader: `
        uniform float time, ratio;
        varying float glow;
        void main() {
          vec3 p = position;
          float phase = p.x * 16. + p.z;
          p.x += 0.13 * sin(time * .45 + phase);
          p.y = mod(p.y + time * (.06 + .015 * p.z) + 3., 6.) - 3.;
          vec4 view = modelViewMatrix * vec4(p, 1.);
          glow = .35 + .25 * sin(time * .9 + phase);
          gl_Position = projectionMatrix * view;
          gl_PointSize = ratio * (20. + 9. * sin(phase)) / -view.z;
        }
      `,
      fragmentShader: `
        varying float glow;
        void main() {
          float d = length(gl_PointCoord - .5);
          float opacity = (1. - smoothstep(.0, .5, d)) * glow;
          gl_FragColor = vec4(1., .68, .28, opacity);
        }
      `,
    })
    scene.add(new Points(geometry, material))

    const resize = new ResizeObserver(() => {
      const { clientWidth: width, clientHeight: height } = hero
      if (!width || !height) return
      const ratio = Math.min(window.devicePixelRatio, 1.5)
      renderer.setPixelRatio(ratio)
      renderer.setSize(width, height, false)
      material.uniforms.ratio.value = ratio
      camera.aspect = width / height
      camera.updateProjectionMatrix()
    })
    resize.observe(hero)

    let x = 0, y = 0
    function move(event: PointerEvent) {
      const bounds = canvas!.getBoundingClientRect()
      x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 0.32
      y = (0.5 - (event.clientY - bounds.top) / bounds.height) * 0.16
    }
    function reset() {
      x = y = 0
    }
    hero.addEventListener('pointermove', move)
    hero.addEventListener('pointerleave', reset)
    let last = 0
    function draw(now: number) {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      material.uniforms.time.value += dt
      camera.position.x = MathUtils.damp(camera.position.x, x, 3, dt)
      camera.position.y = MathUtils.damp(camera.position.y, y, 3, dt)
      renderer.render(scene, camera)
    }
    const visibility = new IntersectionObserver(([entry]) => {
      renderer.setAnimationLoop(entry.isIntersecting ? draw : null)
    })
    visibility.observe(hero)

    return () => {
      visibility.disconnect()
      resize.disconnect()
      hero.removeEventListener('pointermove', move)
      hero.removeEventListener('pointerleave', reset)
      renderer.setAnimationLoop(null)
      geometry.dispose()
      material.dispose()
      renderer.dispose()
    }
  }, [])

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />
}
