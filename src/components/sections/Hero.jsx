import { useEffect, useRef } from 'react'

export default function Hero() {
  const ref = useRef(null)

  useEffect(() => {
    const obs = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) e.target.classList.add('active') }), { threshold: 0.1 })
    ref.current?.querySelectorAll('.reveal').forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    const c = document.getElementById('sparks')
    if (!c) return
    const sparks = []
    for (let i = 0; i < 25; i++) {
      const s = document.createElement('div')
      s.classList.add('spark')
      const sz = Math.random() * 4 + 2
      Object.assign(s.style, {
        width: `${sz}px`, height: `${sz}px`,
        left: `${Math.random() * 100}vw`, top: `${Math.random() * 100}vh`,
      })
      s.style.setProperty('--x', `${(Math.random() - 0.5) * 200}px`)
      s.style.setProperty('--y', `${(Math.random() - 0.5) * 200}px`)
      s.style.setProperty('--dur', `${Math.random() * 3 + 4}s`)
      s.style.animationDelay = `${Math.random() * 5}s`
      c.appendChild(s)
      sparks.push(s)
    }
    return () => sparks.forEach(s => s.remove())
  }, [])

  useEffect(() => {
    const onM = (e) => {
      if (Math.random() > 0.88) {
        const t = document.createElement('div')
        Object.assign(t.style, {
          position: 'absolute', width: '3px', height: '3px', borderRadius: '50%',
          left: `${e.clientX}px`, top: `${e.clientY}px`,
          background: '#ff9d00', boxShadow: '0 0 10px #ff9d00, 0 0 20px rgba(255,157,0,0.3)',
          pointerEvents: 'none', zIndex: '9999',
        })
        document.body.appendChild(t)
        t.animate([
          { opacity: 1, transform: 'scale(1)' },
          { opacity: 0, transform: 'scale(4) translate(0, 30px)' }
        ], { duration: 1200, easing: 'ease-out' }).onfinish = () => t.remove()
      }
    }
    document.addEventListener('mousemove', onM)
    return () => document.removeEventListener('mousemove', onM)
  }, [])

  return (
    <main ref={ref} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <PortalShader />
      <div id="sparks" className="absolute inset-0 z-10 pointer-events-none" />

      <div className="relative z-20 text-center px-6 max-w-4xl">
        <div className="reveal mb-6 inline-block px-5 py-2 rounded-full"
          style={{ border: '1px solid rgba(255,157,0,0.25)', background: 'rgba(255,157,0,0.04)', backdropFilter: 'blur(8px)' }}>
          <span className="text-[11px] font-medium tracking-[0.15em] uppercase"
            style={{ fontFamily: "'Space Grotesk', sans-serif", color: '#ffc485' }}>
            Ancient Wisdom Awaits
          </span>
        </div>

        <h1 className="reveal text-[44px] sm:text-[56px] md:text-[72px] font-semibold mb-6 text-glow leading-[1.05]"
          style={{ fontFamily: "'EB Garamond', serif", color: '#ffc485', letterSpacing: '-0.02em' }}>
          The Mystic Arts
        </h1>

        <p className="reveal text-[18px] md:text-[20px] mb-10 max-w-2xl mx-auto leading-relaxed"
          style={{ fontFamily: "'EB Garamond', serif", color: '#dac2ad' }}>
          Master the ancient relics and protect the multiverse from eldritch incursions. Unlock your latent potential within the sacred halls of the Sanctum.
        </p>

        <div className="reveal flex flex-col sm:flex-row items-center justify-center gap-4">
          <button className="btn-primary glow-border px-8 py-4 text-[14px] flex items-center gap-3">
            <span>Enter the Sanctum</span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
            </svg>
          </button>
          <button className="btn-outline px-8 py-4 text-[14px]">
            Study the Grimoire
          </button>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 opacity-40 hover:opacity-80 transition-opacity cursor-pointer">
        <span className="text-[11px] uppercase tracking-[0.2em]"
          style={{ fontFamily: "'Space Grotesk', sans-serif", color: '#ffc485' }}>Descend</span>
        <div className="w-[1px] h-10 animate-pulse" style={{ background: 'linear-gradient(to bottom, #ffc485, transparent)' }} />
      </div>
    </main>
  )
}

function PortalShader() {
  const ref = useRef(null)
  useEffect(() => {
    const c = ref.current
    if (!c) return
    function sz() { const w = c.clientWidth || 1280, h = c.clientHeight || 720; if (c.width !== w || c.height !== h) { c.width = w; c.height = h } }
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(sz) : null; ro?.observe(c); sz()
    const gl = c.getContext('webgl') || c.getContext('experimental-webgl')
    if (!gl) return

    const vs = `attribute vec2 a;varying vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0,1);}`
    const fs = `precision highp float;
uniform float t;uniform vec2 r;varying vec2 v;
vec3 permute(vec3 x){return mod(((x*34.0)+1.0)*x,289.0);}
float snoise(vec2 v){
  const vec4 C=vec4(.211324865405187,.366025403784439,-.577350269189626,.024390243902439);
  vec2 i=floor(v+dot(v,C.yy)),x0=v-i+dot(i,C.xx);
  vec2 i1=(x0.x>x0.y)?vec2(1,0):vec2(0,1);
  vec4 x12=x0.xyxy+C.xxzz;x12.xy-=i1;i=mod(i,289.);
  vec3 p=permute(permute(i.y+vec3(0,i1.y,1))+i.x+vec3(0,i1.x,1));
  vec3 m=max(.5-vec3(dot(x0,x0),dot(x12.xy,x12.xy),dot(x12.zw,x12.zw)),0.);m=m*m;m=m*m;
  vec3 x=2.*fract(p*C.www)-1.,h=abs(x)-.5,a0=x-floor(x+.5);
  m*=1.79284291400159-.85373472095314*(a0*a0+h*h);
  vec3 g;g.x=a0.x*x0.x+h.x*x0.y;g.yz=a0.yz*x12.xz+h.yz*x12.yw;
  return 130.*dot(m,g);
}
void main(){
  vec2 uv=v*2.-1.;uv.x*=r.x/r.y;
  float radius=.6,thickness=.15,dist=length(uv);
  float angle=atan(uv.y,uv.x);
  float swirl=angle+t*2.+snoise(uv*2.+t*.5)*.5;
  float ring=smoothstep(radius-thickness,radius,dist)*smoothstep(radius+thickness,radius,dist);
  float n1=snoise(vec2(dist*10.-t*5.,swirl*5.)),n2=snoise(vec2(dist*20.+t*8.,swirl*10.));
  float sparks=pow(max(0.,ring*(n1*.5+n2*.5+.3)),2.5)*15.;
  float innerGlow=smoothstep(radius,radius-.3,dist)*.4;
  vec3 cGold=vec3(1.,.7,.1),cOrange=vec3(1.,.4,0),cRed=vec3(.8,.1,0);
  vec3 fc=mix(cRed,cOrange,n1*.5+.5);fc=mix(fc,cGold,sparks);fc*=sparks;
  fc+=cOrange*innerGlow*ring;
  float embers=pow(max(0.,snoise(uv*15.-t*2.)),8.)*2.;
  fc+=cGold*embers*smoothstep(radius+.5,radius,dist);
  gl_FragColor=vec4(fc,ring*.8+embers);
}`

    function cs(t, s) { const sh = gl.createShader(t); gl.shaderSource(sh, s); gl.compileShader(sh); return sh }
    const pg = gl.createProgram(); gl.attachShader(pg, cs(gl.VERTEX_SHADER, vs)); gl.attachShader(pg, cs(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(pg); gl.useProgram(pg)
    const bf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, bf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,1,-1,-1,1,1,1]), gl.STATIC_DRAW)
    const a = gl.getAttribLocation(pg, 'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0)
    const uT = gl.getUniformLocation(pg, 't'), uR = gl.getUniformLocation(pg, 'r')
    let raf
    function render(t) { sz(); gl.viewport(0, 0, c.width, c.height); gl.uniform1f(uT, t * .001); gl.uniform2f(uR, c.width, c.height); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); raf = requestAnimationFrame(render) }
    render(0)
    return () => { cancelAnimationFrame(raf); ro?.disconnect(); gl.deleteProgram(pg); gl.deleteBuffer(bf) }
  }, [])

  return (
    <div className="absolute inset-0 z-0">
      <canvas ref={ref} className="absolute inset-0 w-full h-full" style={{ opacity: 0.75 }} />
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at center, transparent 0%, rgba(0,0,0,0.5) 50%, #000 100%)' }} />
    </div>
  )
}
