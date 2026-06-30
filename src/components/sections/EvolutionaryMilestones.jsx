import { useEffect, useRef } from 'react'

const items = [
  { num: '01', title: 'Hydrothermal Vents', desc: 'The first chemistry-fueled replicators emerge in the stable environments of the deep seafloor.' },
  { num: '02', title: 'The Great Oxidation', desc: 'Early lifeforms transform the planet\'s atmospheric composition, paving the way for aerobic complexity.' },
  { num: '03', title: 'Eukaryotic Expansion', desc: 'Biological cooperation leads to multicellular organisms, defining the trajectory of all complex life.' },
]

export default function EvolutionaryMilestones() {
  const ref = useRef(null)
  useEffect(() => {
    const obs = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) e.target.classList.add('active') }), { threshold: 0.1, rootMargin: '0px 0px -100px 0px' })
    ref.current?.querySelectorAll('.reveal-up').forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return (
    <section ref={ref} id="timeline" className="py-32 px-5 md:px-16 max-w-4xl mx-auto">
      <h2 className="reveal-up text-[36px] font-normal mb-16 text-center text-white" style={{ fontFamily: 'Inter', letterSpacing: '0.04em' }}>Key Evolutionary Milestones</h2>
      <div className="space-y-12">
        {items.map((it, i) => (
          <div key={it.num} className={`reveal-up flex gap-8 group`} style={{ transitionDelay: `${i * 100}ms` }}>
            <div className="text-[28px] font-medium opacity-30 group-hover:opacity-100 transition-opacity duration-500" style={{ fontFamily: 'Inter', color: '#7bd0ff' }}>{it.num}</div>
            <div className="pt-2 flex-1">
              <h3 className="text-[28px] font-medium mb-2 text-white" style={{ fontFamily: 'Inter' }}>{it.title}</h3>
              <p className="text-[16px] leading-[1.6] mb-4" style={{ fontFamily: 'Inter', color: '#c6c6cd' }}>{it.desc}</p>
              <div className="h-[1px] w-0 group-hover:w-full transition-all duration-700" style={{ background: 'linear-gradient(to right, #7bd0ff, transparent)' }} />
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
