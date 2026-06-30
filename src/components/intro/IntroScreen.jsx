import { useRef, useEffect, useCallback } from 'react'

export default function IntroScreen({ onComplete }) {
  const cRef = useRef(null)
  const doneRef = useRef(false)

  const finish = useCallback(() => {
    if (doneRef.current) return
    doneRef.current = true
    onComplete()
  }, [onComplete])

  useEffect(() => {
    const c = cRef.current
    if (!c) return

    function sz() {
      const w = c.clientWidth || 1280, h = c.clientHeight || 720
      if (c.width !== w || c.height !== h) { c.width = w; c.height = h }
    }
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(sz) : null
    ro?.observe(c); sz()

    const gl = c.getContext('webgl') || c.getContext('experimental-webgl')
    if (!gl) return

    const vs = `attribute vec2 a;varying vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0,1);}`

    const fs = `precision highp float;
uniform float t;
uniform vec2 r;
varying vec2 v;

vec3 perm(vec3 x){return mod(((x*34.)+1.)*x,289.);}
float sn(vec2 v){
  const vec4 C=vec4(.211324865,.3660254,-.57735,.02439);
  vec2 i=floor(v+dot(v,C.yy)),x0=v-i+dot(i,C.xx);
  vec2 i1=(x0.x>x0.y)?vec2(1,0):vec2(0,1);
  vec4 x12=x0.xyxy+C.xxzz;x12.xy-=i1;i=mod(i,289.);
  vec3 p=perm(perm(i.y+vec3(0,i1.y,1))+i.x+vec3(0,i1.x,1));
  vec3 m=max(.5-vec3(dot(x0,x0),dot(x12.xy,x12.xy),dot(x12.zw,x12.zw)),0.);
  m=m*m;m=m*m;
  vec3 x=2.*fract(p*C.www)-1.,h=abs(x)-.5,a0=x-floor(x+.5);
  m*=1.7928-0.8537*(a0*a0+h*h);
  vec3 g;g.x=a0.x*x0.x+h.x*x0.y;g.yz=a0.yz*x12.xz+h.yz*x12.yw;
  return 130.*dot(m,g);
}

float fbm(vec2 p){
  float f=0.,a=.5;
  for(int i=0;i<5;i++){f+=a*sn(p);p*=2.;a*=.5;}
  return f;
}

void main(){
  vec2 uv=v*2.-1.;
  uv.x*=r.x/r.y;
  float dist=length(uv);
  float T=t;

  vec3 gold=vec3(1.,.85,.3);
  vec3 orange=vec3(1.,.45,0.);
  vec3 red=vec3(.9,.08,0.);
  vec3 white=vec3(1.,.95,.9);
  vec3 blue=vec3(.3,.5,1.);

  vec3 col=vec3(0.);
  float a=0.;

  if(T<2.5){
    // PHASE 1: Pulsing core with multiple glow layers
    float pulse=sin(T*12.)*.003;
    float sz=mix(.015,.04,smoothstep(0.,2.,T))+pulse;

    // Inner white core
    float core=smoothstep(sz*.3,0.,dist);
    // Gold middle
    float mid=smoothstep(sz,0.,dist);
    // Outer orange glow
    float outer=exp(-dist*12.)*mix(.8,2.,smoothstep(1.5,2.5,T));
    // Far glow
    float far=exp(-dist*5.)*.3;

    col=white*core*2.+gold*mid*1.5+orange*outer+orange*far;
    a=core+mid*.8+outer*.6+far;

    // Energy rings
    float ring1=smoothstep(.08,.07,abs(dist-.12-sin(T*8.)*.02));
    float ring2=smoothstep(.05,.04,abs(dist-.2-sin(T*6.)*.03));
    col+=gold*ring1*.3+orange*ring2*.2;
    a+=ring1*.2+ring2*.1;

  } else if(T<4.5){
    // PHASE 2: Multiple blast waves
    float p=(T-2.5)/2.;

    // Main shockwave
    float rad=p*3.5;
    float thick=.15/(1.+p*3.);
    float ring=smoothstep(rad-thick,rad,dist)*smoothstep(rad+thick,rad,dist);

    // Turbulent noise on ring edge
    float n1=fbm(uv*4.-p*6.);
    float n2=sn(uv*8.+p*3.);
    ring*=(.4+n1*.4+n2*.3);

    // Second shockwave (delayed)
    float p2=max(0.,p-.3);
    float rad2=p2*4.;
    float thick2=.1/(1.+p2*4.);
    float ring2=smoothstep(rad2-thick2,rad2,dist)*smoothstep(rad2+thick2,rad2,dist);
    ring2*=(.5+sn(uv*5.-p2*8.)*.5);

    // Third shockwave (faster, thinner)
    float p3=max(0.,p-.5);
    float rad3=p3*5.;
    float thick3=.06/(1.+p3*5.);
    float ring3=smoothstep(rad3-thick3,rad3,dist)*smoothstep(rad3+thick3,rad3,dist);

    // Hot core remnant
    float core=exp(-dist*(3.+p*15.))*(1.-p*.8);

    // Flying embers/sparks
    float embers=0.;
    for(int i=0;i<8;i++){
      float fi=float(i);
      float angle=fi*0.785+sn(vec2(fi,0.))*2.;
      float speed=1.5+sn(vec2(fi,1.))*.8;
      vec2 pos=vec2(cos(angle),sin(angle))*p*speed;
      float d=length(uv-pos);
      embers+=exp(-d*80.)*smoothstep(0.,.2,p)*(1.-p);
    }

    // Radial streaks
    float streaks=0.;
    float ang=atan(uv.y,uv.x);
    for(int i=0;i<12;i++){
      float fi=float(i);
      float a2=fi*.523+sn(vec2(fi,t*.1))*.3;
      float wid=.02/(1.+p*2.);
      float st=smoothstep(wid,0.,abs(sin(ang-a2)))*exp(-dist*(2.+p*5.));
      streaks+=st;
    }

    // Color composition
    float noise=n1*.5+.5;
    col=mix(red,orange,noise)*ring*4.;
    col+=mix(orange,gold,noise)*ring2*3.;
    col+=gold*ring3*2.;
    col+=white*core*3.;
    col+=gold*embers*2.;
    col+=orange*streaks*(1.-p)*.5;

    // Heat distortion
    col+=red*exp(-dist*3.)*(1.-p)*.5;

    a=(ring+ring2*.7+ring3*.5+core+embers*.5+streaks*.3)*(1.-smoothstep(.7,1.,p));

  } else if(T<7.){
    // PHASE 3: Fading embers and smoke
    float p=(T-4.5)/2.5;

    // Lingering embers
    float embers=0.;
    for(int i=0;i<12;i++){
      float fi=float(i);
      float angle=fi*.523+sn(vec2(fi,0.))*3.;
      float speed=2.+sn(vec2(fi,1.))*1.5;
      vec2 pos=vec2(cos(angle),sin(angle))*(3.5+p*speed);
      float d=length(uv-pos);
      embers+=exp(-d*50.)*(1.-p)*.5;
    }

    // Fading smoke clouds
    float smoke=fbm(uv*2.-T*.3)*exp(-dist*1.5)*(1.-p)*.3;

    col=gold*embers*.8+orange*smoke;
    a=(embers*.4+smoke)*(1.-p);
  }

  gl_FragColor=vec4(col,clamp(a,0.,1.));
}`

    function cs(type, src) {
      const s = gl.createShader(type)
      gl.shaderSource(s, src)
      gl.compileShader(s)
      return s
    }

    const prog = gl.createProgram()
    gl.attachShader(prog, cs(gl.VERTEX_SHADER, vs))
    gl.attachShader(prog, cs(gl.FRAGMENT_SHADER, fs))
    gl.linkProgram(prog)
    gl.useProgram(prog)

    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,1,-1,-1,1,1,1]), gl.STATIC_DRAW)
    const aPos = gl.getAttribLocation(prog, 'a')
    gl.enableVertexAttribArray(aPos)
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0)

    const uT = gl.getUniformLocation(prog, 't')
    const uR = gl.getUniformLocation(prog, 'r')

    let raf
    const start = performance.now()

    function render() {
      sz()
      const elapsed = (performance.now() - start) / 1000
      gl.viewport(0, 0, c.width, c.height)
      gl.uniform1f(uT, elapsed)
      gl.uniform2f(uR, c.width, c.height)
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)

      if (elapsed >= 6.5 && !doneRef.current) finish()
      raf = requestAnimationFrame(render)
    }
    render()

    c.addEventListener('click', finish)
    return () => {
      cancelAnimationFrame(raf)
      c.removeEventListener('click', finish)
      ro?.disconnect()
      gl.deleteProgram(prog)
      gl.deleteBuffer(buf)
    }
  }, [finish])

  return (
    <div
      className={`fixed inset-0 z-[100] transition-opacity duration-700 ${doneRef.current ? 'opacity-0 pointer-events-none' : ''}`}
      style={{ background: '#000', cursor: 'pointer' }}
    >
      <canvas ref={cRef} className="block w-full h-full" style={{ width: '100%', height: '100%' }} />
      <button
        onClick={(e) => { e.stopPropagation(); finish() }}
        className="absolute bottom-8 right-8 z-[110] px-5 py-2 rounded-full text-[10px] uppercase tracking-[0.25em] transition-all duration-500 hover:bg-white/10"
        style={{ fontFamily: "'Space Grotesk'", color: 'rgba(255,200,130,0.25)', border: '1px solid rgba(255,200,130,0.08)', backdropFilter: 'blur(8px)', background: 'rgba(255,255,255,0.02)' }}>
        Skip
      </button>
    </div>
  )
}
