import { useRef, useEffect } from 'react'

export default function StarfieldBackground() {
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
varying vec2 v;uniform float t;uniform vec2 r;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);float a=h(i),b=h(i+vec2(1,0)),c=h(i+vec2(0,1)),d=h(i+vec2(1,1));vec2 u=f*f*(3.-2.*f);return mix(a,b,u.x)+(c-a)*u.y*(1.-u.x)+(d-b)*u.x*u.y;}
float shoot(vec2 uv,vec2 o,vec2 d,float sp,float t,float off){
  float ct=mod(t*sp+off,7.);if(ct>5.)return 0.;
  vec2 hd=o+d*ct;float hdD=length(uv-hd);
  float core=exp(-hdD*150.)*smoothstep(0.,.2,ct);
  float glow=exp(-hdD*40.)*smoothstep(0.,.3,ct)*.6;
  float tr=0.;for(int i=1;i<=12;i++){float fi=float(i);float fd=1.-fi/12.;vec2 sp2=o+d*max(ct-fi*.08,0.);float sd=length(uv-sp2);tr+=exp(-sd*(80.-fi*3.))*fd*fd;}
  tr*=smoothstep(0.,.5,ct)*.4;
  vec2 to=uv-o;float pj=dot(to,d);vec2 cl=o+d*clamp(pj,0.,ct);float lt=exp(-length(uv-cl)*25.)*smoothstep(-.5,.3,pj)*smoothstep(ct,ct-2.,pj);lt*=smoothstep(0.,.5,ct)*.3;
  return(core+glow+tr+lt)*smoothstep(5.,3.5,ct);
}
void main(){
  vec2 uv=v;vec2 p=(gl_FragCoord.xy*2.-r)/min(r.y,r.x);float T=t;
  vec3 c=vec3(.001,.003,.006);
  float n1=n(p*.4+T*.012),n2=n(p*.7-T*.008),n3=n(p*1.2+T*.005);
  c+=vec3(.02,.04,.08)*(pow(n1*n2,2.)*.7+pow(n2*n2*n3,3.)*.3);
  c+=vec3(.01,.015,.04)*pow(n3,3.);
  vec2 su=uv*450.;vec2 ip=floor(su);float hh=h(ip);
  if(hh>.993){float tw=sin(T*(1.+hh*4.)+hh*80.)*.5+.5;float br=(hh-.993.)*160.;vec3 sc=mix(vec3(.8,.9,1.),vec3(1.,.9,.85),h(ip+1.));c+=sc*tw*br;}
  float d=length(uv-vec2(.5));c+=vec3(.008,.015,.04)*exp(-d*1.8);
  float s1=shoot(uv,vec2(-.4,.88),normalize(vec2(1.1,-.5)),.65,T,0.);c+=vec3(.85,.92,1.)*s1*1.6;
  float s2=shoot(uv,vec2(.65,.92),normalize(vec2(-.5,-1.)),.5,T,3.);c+=vec3(.75,.88,1.)*s2*1.3;
  float s3=shoot(uv,vec2(-.8,.45),normalize(vec2(1.4,-.25)),.7,T,6.);c+=vec3(1.,.92,.8)*s3*1.4;
  float s4=shoot(uv,vec2(.75,.7),normalize(vec2(-.7,-.85)),.4,T,10.);c+=vec3(.8,.88,1.)*s4*1.1;
  float s5=shoot(uv,vec2(-.15,.96),normalize(vec2(.55,-1.)),.9,T,14.);c+=vec3(.9,.95,1.)*s5*1.8;
  float s6=shoot(uv,vec2(.3,.82),normalize(vec2(-.3,-.9)),.3,T,18.);c+=vec3(.7,.8,1.)*s6*.8;
  gl_FragColor=vec4(c,1.);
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
    <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none">
      <canvas ref={ref} className="block w-full h-full" style={{ width: '100%', height: '100%' }} />
    </div>
  )
}
