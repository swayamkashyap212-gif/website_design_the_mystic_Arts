import { useRef, useEffect } from 'react'
import * as THREE from 'three'

export default function EarthVisualization() {
  const containerRef = useRef(null)
  const sectionRef = useRef(null)

  useEffect(() => {
    const obs = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) e.target.classList.add('active') }), { threshold: 0.1 })
    sectionRef.current?.querySelectorAll('.reveal-up').forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    const c = containerRef.current
    if (!c) return
    const w = c.clientWidth || window.innerWidth, h = c.clientHeight || 800
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(45, w / h, 0.1, 1000)
    camera.position.z = 2.2
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(w, h); renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)); c.appendChild(renderer.domElement)

    scene.add(new THREE.AmbientLight(0xffffff, 0.3))
    const sun = new THREE.DirectionalLight(0xffffff, 1.2); sun.position.set(5, 3, 5); scene.add(sun)
    const eg = new THREE.Group(); scene.add(eg)

    const earth = new THREE.Mesh(new THREE.SphereGeometry(1, 64, 64), new THREE.MeshPhongMaterial({ color: 0x1133aa, emissive: 0x051133, specular: 0x333333, shininess: 15 }))
    eg.add(earth)

    const cc = document.createElement('canvas'); cc.width = 1024; cc.height = 512
    const ctx = cc.getContext('2d'); ctx.fillStyle = 'rgba(255,255,255,0)'; ctx.fillRect(0, 0, 1024, 512)
    for (let i = 0; i < 400; i++) { const x = Math.random() * 1024, y = Math.random() * 512, r = Math.random() * 40 + 10; const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, 'rgba(255,255,255,0.4)'); g.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill() }
    const ct = new THREE.CanvasTexture(cc)
    const clouds = new THREE.Mesh(new THREE.SphereGeometry(1.03, 64, 64), new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.4, alphaTest: 0.05, map: ct }))
    eg.add(clouds)
    eg.add(new THREE.Mesh(new THREE.SphereGeometry(1.08, 32, 32), new THREE.MeshBasicMaterial({ color: 0x4488ff, transparent: true, opacity: 0.15, side: THREE.BackSide })))

    const dg = new THREE.SphereGeometry(0.01, 8, 8), dm = new THREE.MeshPhongMaterial({ color: 0x99ccff, transparent: true, opacity: 0.6 })
    const drops = []
    for (let i = 0; i < 60; i++) { const d = new THREE.Mesh(dg, dm); const phi = Math.acos(-1 + (2 * i) / 60), theta = Math.sqrt(60 * Math.PI) * phi; d.position.setFromSphericalCoords(1.1 + Math.random() * 0.1, phi, theta); d.userData.v = 0.001 + Math.random() * 0.003; scene.add(d); drops.push(d) }

    let raf
    const anim = () => { raf = requestAnimationFrame(anim); earth.rotation.y += 0.0015; clouds.rotation.y += 0.0025; drops.forEach(d => { d.position.y -= d.userData.v; if (d.position.y < -1.5) d.position.y = 1.5 }); renderer.render(scene, camera) }
    anim()
    const onR = () => { const w2 = c.clientWidth || window.innerWidth, h2 = c.clientHeight || 800; camera.aspect = w2 / h2; camera.updateProjectionMatrix(); renderer.setSize(w2, h2) }
    window.addEventListener('resize', onR)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', onR); if (c.contains(renderer.domElement)) c.removeChild(renderer.domElement); renderer.dispose() }
  }, [])

  return (
    <section ref={sectionRef} id="universe" className="relative min-h-[1000px] flex items-center justify-center overflow-hidden">
      <div ref={containerRef} className="absolute inset-0 z-0" />
      <div className="relative z-10 max-w-xl text-center px-5 reveal-up">
        <span className="text-[12px] uppercase tracking-[0.5em] mb-6 inline-block" style={{ fontFamily: 'Geist, sans-serif', color: '#7bd0ff' }}>Living Documentary</span>
        <h2 className="text-[40px] md:text-[64px] font-light mb-8 text-white leading-tight" style={{ fontFamily: 'Inter', letterSpacing: '0.05em' }}>Phase II: The Great <br />Condensation.</h2>
        <div className="p-8 text-left" style={{ background: 'rgba(16,20,21,0.4)', backdropFilter: 'blur(24px)', border: '1px solid rgba(192,198,222,0.2)', borderLeft: '4px solid #7bd0ff', borderRadius: '0.5rem' }}>
          <p className="text-[18px] leading-relaxed" style={{ fontFamily: 'Inter', color: '#c6c6cd' }}>A transformative epoch where steam became the sea. As the atmosphere reached a critical cooling point, continuous rainfall for thousands of years filled the basins, creating the first planetary-scale oceans.</p>
        </div>
        <div className="mt-12 flex justify-center gap-8">
          <div className="text-center"><p className="text-[12px] uppercase mb-1" style={{ fontFamily: 'Geist, sans-serif', color: '#7bd0ff' }}>Depth</p><p className="text-[28px] font-medium text-white" style={{ fontFamily: 'Inter' }}>4,000m</p></div>
          <div className="w-[1px] h-12" style={{ background: 'rgba(255,255,255,0.1)' }} />
          <div className="text-center"><p className="text-[12px] uppercase mb-1" style={{ fontFamily: 'Geist, sans-serif', color: '#7bd0ff' }}>Salinity</p><p className="text-[28px] font-medium text-white" style={{ fontFamily: 'Inter' }}>3.5%</p></div>
        </div>
      </div>
      <div className="absolute right-16 top-1/2 -translate-y-1/2 flex-col gap-8 hidden lg:flex">
        <div className="w-2 h-2 rounded-full" style={{ background: '#7bd0ff' }} />
        <div className="w-1 h-1 rounded-full" style={{ background: 'rgba(255,255,255,0.2)' }} />
        <div className="w-1 h-1 rounded-full" style={{ background: 'rgba(255,255,255,0.2)' }} />
        <div className="w-1 h-1 rounded-full" style={{ background: 'rgba(255,255,255,0.2)' }} />
      </div>
    </section>
  )
}
