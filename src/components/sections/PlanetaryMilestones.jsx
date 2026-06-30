import { useEffect, useRef } from 'react'

function Glass({ children, className = '' }) {
  return (
    <div className={`reveal-up ${className}`}
      style={{ background: 'rgba(16,20,21,0.4)', backdropFilter: 'blur(24px)', border: '1px solid rgba(192,198,222,0.2)', borderRadius: '0.5rem', transition: 'border-color 0.5s ease' }}
      onMouseEnter={(e) => e.currentTarget.style.borderColor = 'rgba(192,198,222,0.5)'}
      onMouseLeave={(e) => e.currentTarget.style.borderColor = 'rgba(192,198,222,0.2)'}
    >{children}</div>
  )
}

export default function PlanetaryMilestones() {
  const ref = useRef(null)
  useEffect(() => {
    const obs = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) e.target.classList.add('active') }), { threshold: 0.1, rootMargin: '0px 0px -100px 0px' })
    ref.current?.querySelectorAll('.reveal-up').forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return (
    <section ref={ref} className="py-32 px-5 md:px-16 max-w-[1440px] mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        <Glass className="md:col-span-8 p-12 relative overflow-hidden group min-h-[500px] flex flex-col justify-end">
          <div className="absolute inset-0 opacity-30 group-hover:opacity-50 transition-opacity duration-700 -z-10" style={{ background: 'linear-gradient(to top, #101415, transparent)' }}>
            <div className="w-full h-full bg-cover bg-center" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuA4g7Az2oWl6E4RQaKo1KeKZyhlJiDmaJ2uVViVypyGmD6Dhw17D3K-NNSt9HSFprtzjLQBdCKmXpBZcy21IO3WjRaVXevv3FlY_OruSxGIuN8D3oapuviDqx7TlsOF12saaYJew_ybDP5XD1xwYp478kO6WR6y-SgKEDdFZ07E-faq-LrPRGNjkymFiupPsroQ84G7pZi-fXPUAtmGR4AyAGPaMpALRSFJeyB9zrdwDUX_q4pNfwBf9WfGgMMt9PlVm3Yb5qqpDz7V')" }} />
          </div>
          <div>
            <h2 className="text-[36px] font-normal leading-[1.2] mb-6 text-white" style={{ fontFamily: 'Inter', letterSpacing: '0.04em' }}>Phase I: The Archaean Cooling</h2>
            <p className="text-[16px] leading-[1.6] max-w-lg" style={{ fontFamily: 'Inter', color: '#c6c6cd' }}>Following the initial accretion, the planet's surface began a multi-million year cooling process, allowing for the stabilization of the first solid crust.</p>
          </div>
        </Glass>

        <Glass className="md:col-span-4 p-8 flex flex-col justify-center text-center">
          <div className="mb-6 flex justify-center"><svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#7bd0ff" strokeWidth="1.5"><path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z" /></svg></div>
          <h3 className="text-[28px] font-medium mb-4 text-white" style={{ fontFamily: 'Inter', letterSpacing: '0.02em' }}>2,000°C</h3>
          <p className="text-[16px] leading-[1.6]" style={{ fontFamily: 'Inter', color: '#c6c6cd' }}>The stabilization threshold for silicate crust formation on the proto-Earth surface.</p>
        </Glass>

        <Glass className="md:col-span-4 p-8 flex items-center gap-6">
          <div className="w-16 h-16 rounded-full flex items-center justify-center shrink-0" style={{ background: 'rgba(0,166,224,0.2)' }}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#7bd0ff" strokeWidth="1.5"><circle cx="12" cy="12" r="10" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10" /><path d="M2 12h20" /></svg>
          </div>
          <div>
            <h4 className="text-[12px] uppercase tracking-[0.1em] font-medium mb-1" style={{ fontFamily: 'Geist, sans-serif', color: '#7bd0ff' }}>Atmosphere</h4>
            <p className="text-[16px] leading-[1.6]" style={{ fontFamily: 'Inter', color: '#e0e3e5' }}>Atmospheric Stabilization</p>
          </div>
        </Glass>

        <Glass className="md:col-span-8 p-12 flex flex-col md:flex-row items-center gap-12 overflow-hidden">
          <div className="flex-1">
            <h2 className="text-[36px] font-normal leading-[1.2] mb-6 text-white" style={{ fontFamily: 'Inter', letterSpacing: '0.04em' }}>Cosmic Infusion</h2>
            <p className="text-[16px] leading-[1.6] mb-6" style={{ fontFamily: 'Inter', color: '#c6c6cd' }}>Mineral-rich impacts during the early phases of planetary development delivered the fundamental building blocks of terrestrial chemistry.</p>
            <a href="#" className="inline-flex items-center gap-2 text-[12px] uppercase tracking-[0.1em] font-medium" style={{ fontFamily: 'Geist, sans-serif', color: '#7bd0ff' }}>Explore Mineral Catalog <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg></a>
          </div>
          <div className="w-full md:w-64 h-64 rounded-full flex items-center justify-center p-4" style={{ background: 'rgba(16,20,21,0.4)', backdropFilter: 'blur(24px)', border: '1px solid rgba(192,198,222,0.2)' }}>
            <div className="w-full h-full rounded-full overflow-hidden">
              <div className="w-full h-full bg-cover bg-center rounded-full" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuChEwhW9BiuGdsSmzFXGVxvfAN09ZugbfcXmskwoLr_O5EH4M50qjSWbOuZ0Ct1Y1R0DUQ34ufwmT6vKW61jfLKQOBM_KtecARhjsIWW_co08Ncj2kwBf_506JKlmQdRZVGsEgVVlGI6I_wLwGENolABJX_aR7ERhyuPY-IHyXUj1UWHochLBqCAOOJfHThMJkxGEdqZRiRmMtRDgyGQIClHpCuFydMITVuNhd4KOB48AgeSO2PNGg_fW02Gnwd5eMiKJvXrjrQVQLv')" }} />
            </div>
          </div>
        </Glass>
      </div>
    </section>
  )
}
