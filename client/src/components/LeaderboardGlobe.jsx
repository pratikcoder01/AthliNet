import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export function LeaderboardGlobe() {
  const ref = useRef(null)
  useEffect(() => {
    const container = ref.current
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(50, container.clientWidth / 320, 0.1, 1000)
    camera.position.z = 3
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(container.clientWidth, 320)
    container.appendChild(renderer.domElement)
    const geometry = new THREE.SphereGeometry(1, 32, 32)
    const material = new THREE.MeshStandardMaterial({ color: 0x0077ff, wireframe: true })
    const sphere = new THREE.Mesh(geometry, material)
    scene.add(sphere)
    const light = new THREE.PointLight(0x00e6a0, 2, 100)
    light.position.set(5, 5, 5)
    scene.add(light)
    let r = () => {
      sphere.rotation.y += 0.003
      renderer.render(scene, camera)
      requestAnimationFrame(r)
    }
    r()
    return () => {
      container.removeChild(renderer.domElement)
      renderer.dispose()
    }
  }, [])
  return (
    <section className="max-w-6xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">3D Leaderboard Globe</h2>
      <div ref={ref} className="rounded-xl border border-white/10 bg-white/5" style={{ height: 320 }} />
    </section>
  )
}

