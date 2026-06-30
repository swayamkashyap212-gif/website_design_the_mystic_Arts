import { useEffect, useRef } from 'react'

const archives = [
  {
    type: 'large',
    label: 'Relic 001',
    title: 'Chronos Key',
    desc: 'Manipulate the flow of local time to undo catastrophic events.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA7_Ek4AFGe-rhE7RndTh8sv_uXbeu8yqdAHQyI1Mqm2IUMkCqvNoDTWdtYcmWmyvPDnN2CnIbJiM9zECsvnFzxE-DKHAviibozqYpjZQvvXqtQp9pmSH0C3WnuGQZ83qX9xo2y1p8j_inZzzByx9t9D4_d1Q7ajOWZGqnLbimOft3T2eQh4qnCboiTh3zOu4moHpvsujaVswlFOr6UcLNyriNEdfgrEgvNJ0INGHo43nj_Y8i8yp3jTH_le7GycjCgGIJF0FnxHPc',
  },
  {
    type: 'ritual',
    title: 'Incantation of Veil-Breaking',
    subtitle: 'Class III Ritual',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAPkSFo3gQb-SIsYMbFsBkDBmC6LUJbsBkALu-B_bhMarB531kkoJSo595xgKsRWlSbsm9ygk4sCMV0F0pE6t9rJhMJbmY2EQlpqlfOGUxw9geupx3Fw9n5AU2YhigQwIUzoX9yblLN4EnYBO7wCcYlc3FAbA0oBrzJKrjqQlb8zwp87uiYWxGwn0khx76f8jdDEgBq9ak_AwEAuUb55Jcdpx8JgkEUbI_E06jfamicXb53fyPfvZUM64nycQJt8wZ2_2XgR9i-Z_8',
  },
  {
    type: 'stats',
    value: '12k+',
    label: 'Active Adepts',
  },
  {
    type: 'action',
    title: 'Stellar Map',
    desc: 'Chart the multiverse',
  },
]

export default function ArcaneArchives() {
  const ref = useRef(null)
  useEffect(() => {
    const obs = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) e.target.classList.add('active') }), { threshold: 0.1, rootMargin: '0px 0px -80px 0px' })
    ref.current?.querySelectorAll('.reveal').forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return (
    <section ref={ref} className="relative z-30 py-20 px-6 md:px-12" style={{ background: '#131313' }}>
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-6">
          <div className="max-w-xl">
            <h2 className="reveal text-[32px] md:text-[36px] font-semibold mb-3 text-glow"
              style={{ fontFamily: "'EB Garamond', serif", color: '#ffc485' }}>
              Arcane Archives
            </h2>
            <p className="reveal text-[16px] leading-relaxed" style={{ color: '#dac2ad' }}>
              Explore the curated collection of mystical artifacts and ancient rituals guarded by the high magi.
            </p>
          </div>
          <button className="reveal text-[13px] font-medium uppercase tracking-[0.1em] transition-all duration-300 hover:tracking-[0.15em]"
            style={{ fontFamily: "'Space Grotesk', sans-serif", color: '#f7c69c' }}>
            View All Rituals →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-5 h-auto md:h-[580px]">
          {/* Large artifact */}
          <div className="reveal md:col-span-2 md:row-span-2 relative group overflow-hidden rounded-2xl card-hover"
            style={{ border: '1px solid rgba(84,68,51,0.15)', background: 'rgba(28,27,27,0.5)', backdropFilter: 'blur(20px)' }}>
            <div className="absolute inset-0 bg-cover bg-center transition-transform duration-[800ms] group-hover:scale-110"
              style={{ backgroundImage: `url('${archives[0].image}')` }} />
            <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.3) 40%, transparent 70%)' }} />
            <div className="absolute bottom-0 p-8 w-full">
              <span className="text-[11px] uppercase tracking-[0.15em] mb-3 block"
                style={{ fontFamily: "'Space Grotesk', sans-serif", color: '#ffc485' }}>
                {archives[0].label}
              </span>
              <h3 className="text-[28px] md:text-[32px] font-semibold text-white mb-3"
                style={{ fontFamily: "'EB Garamond', serif" }}>
                {archives[0].title}
              </h3>
              <p className="text-[16px] opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500"
                style={{ fontFamily: "'EB Garamond', serif", color: '#dac2ad' }}>
                {archives[0].desc}
              </p>
              <div className="mt-4 w-0 group-hover:w-16 h-[1px] bg-[#ffc485] transition-all duration-700" />
            </div>
          </div>

          {/* Ritual card */}
          <div className="reveal md:col-span-2 relative group overflow-hidden rounded-2xl card-hover"
            style={{ border: '1px solid rgba(84,68,51,0.15)', background: 'rgba(28,27,27,0.5)', backdropFilter: 'blur(20px)' }}>
            <div className="absolute inset-0 bg-cover bg-center grayscale group-hover:grayscale-0 transition-all duration-700"
              style={{ backgroundImage: `url('${archives[1].image}')` }} />
            <div className="absolute inset-0 transition-colors duration-500"
              style={{ background: 'rgba(19,19,19,0.5)' }} />
            <div className="absolute inset-0 flex flex-col justify-center items-center text-center p-6">
              <h3 className="text-[24px] md:text-[28px] font-semibold mb-2 text-glow"
                style={{ fontFamily: "'EB Garamond', serif", color: '#ffc485' }}>
                {archives[1].title}
              </h3>
              <p className="text-[11px] uppercase tracking-[0.15em]"
                style={{ fontFamily: "'Space Grotesk', sans-serif", color: '#dac2ad' }}>
                {archives[1].subtitle}
              </p>
            </div>
          </div>

          {/* Stats */}
          <div className="reveal relative p-8 flex flex-col justify-center rounded-2xl card-hover"
            style={{ border: '1px solid rgba(84,68,51,0.15)', background: 'rgba(53,53,52,0.15)', backdropFilter: 'blur(12px)' }}>
            <div className="w-16 h-16 magic-seal rounded-full flex items-center justify-center mb-5"
              style={{ border: '2px dashed rgba(255,157,0,0.35)' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffc485" strokeWidth="1.5">
                <path d="M12 2L2 7l10 5 10-5-10-5z" /><path d="M2 17l10 5 10-5" /><path d="M2 12l10 5 10-5" />
              </svg>
            </div>
            <div className="text-[36px] font-semibold leading-none mb-1"
              style={{ fontFamily: "'EB Garamond', serif", color: '#ffc485' }}>
              {archives[2].value}
            </div>
            <div className="text-[12px] font-medium uppercase tracking-[0.1em]"
              style={{ fontFamily: "'Space Grotesk', sans-serif", color: '#dac2ad' }}>
              {archives[2].label}
            </div>
          </div>

          {/* Action */}
          <div className="reveal relative group p-8 flex flex-col justify-between rounded-2xl cursor-pointer card-hover"
            style={{ border: '1px solid rgba(255,157,0,0.15)', background: 'rgba(255,157,0,0.03)' }}
            onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,157,0,0.08)'}
            onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(255,157,0,0.03)'}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#ffc485" strokeWidth="1.5">
              <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
            </svg>
            <div>
              <h4 className="text-[24px] font-semibold" style={{ fontFamily: "'EB Garamond', serif", color: '#ffc485' }}>
                {archives[3].title}
              </h4>
              <p className="text-[12px] mt-1" style={{ fontFamily: "'Space Grotesk', sans-serif", color: '#dac2ad' }}>
                {archives[3].desc}
              </p>
            </div>
            <svg className="self-end opacity-0 group-hover:opacity-100 transition-opacity duration-300" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffc485" strokeWidth="2">
              <line x1="7" y1="17" x2="17" y2="7" /><polyline points="7 7 17 7 17 17" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}
