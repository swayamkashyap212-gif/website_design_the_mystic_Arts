import { useState, useEffect } from 'react'

export default function Navigation() {
  const [v, setV] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setV(true), 300)
    const onS = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onS, { passive: true })
    return () => { clearTimeout(t); window.removeEventListener('scroll', onS) }
  }, [])

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-700 ${v ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'}`}
      style={{
        background: scrolled ? 'rgba(10,10,10,0.9)' : 'rgba(10,10,10,0.1)',
        backdropFilter: scrolled ? 'blur(20px)' : 'blur(8px)',
        borderBottom: scrolled ? '1px solid rgba(84,68,51,0.2)' : '1px solid transparent',
      }}
    >
      <div className="flex justify-between items-center px-6 md:px-12 py-5 max-w-[1400px] mx-auto">
        <h1 className="text-[28px] md:text-[32px] font-semibold text-glow cursor-pointer"
          style={{ fontFamily: "'EB Garamond', serif", color: '#ffc485' }}>
          Sanctum Sanctorum
        </h1>

        <nav className="hidden md:flex items-center gap-10">
          {['Grimoire', 'Conduits', 'Rituals'].map((l) => (
            <a key={l} href="#"
              className="text-[13px] font-medium tracking-[0.06em] uppercase transition-all duration-300 hover:text-[#ffc485] relative group"
              style={{ fontFamily: "'Space Grotesk', sans-serif", color: '#dac2ad' }}>
              {l}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#ffc485] group-hover:w-full transition-all duration-300" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <button className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
            style={{ border: '1px solid rgba(162,141,121,0.2)', color: '#ffc485' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
          </button>
          <div className="w-10 h-10 rounded-full overflow-hidden card-hover"
            style={{ border: '1px solid rgba(162,141,121,0.3)' }}>
            <img className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBUUrs8GfudyvYKrX1bK7hqZsy9LbfhbIgsToy3wXyccY20Bh1nNgkCRlI8E6O4amKXX-fYMEGpBj2bTHqFthzMA1huQKCTsM3qo7GcWqvyxf-BEqkkJSD25jKFSW8_Hxk19vQ5TiJa73ufd8Hl23C-F5jxmD1xOGOY1t2fuZu-k7oZji-eoxLXhHsv90V4-gX3Ks7E7rDdDV2ZF03UJM-tt5azXOdmGaDkvsun-ppM3XVLeUbICfmZBuscrwYKofpbuv8w1WF1tyI"
              alt="Mage" />
          </div>
        </div>
      </div>
    </header>
  )
}
