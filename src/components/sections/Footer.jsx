export default function Footer() {
  return (
    <footer className="relative w-full pt-16 pb-10 px-6 md:px-12"
      style={{ background: '#0e0e0e', borderTop: '1px solid rgba(84,68,51,0.08)' }}>
      <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
        <div className="text-[28px] font-semibold mb-6 text-glow"
          style={{ fontFamily: "'EB Garamond', serif", color: '#ffc485' }}>
          Sanctum Sanctorum
        </div>

        <div className="flex flex-wrap justify-center gap-8 mb-8">
          {['The Void', 'Ethical Sorcery', 'Privacy Scroll', 'Contact'].map((l) => (
            <a key={l} href="#"
              className="text-[12px] font-medium uppercase tracking-[0.1em] transition-all duration-300 hover:text-[#ffc485] hover:tracking-[0.15em]"
              style={{ fontFamily: "'Space Grotesk', sans-serif", color: '#dac2ad' }}>
              {l}
            </a>
          ))}
        </div>

        <div className="w-32 h-[1px] mb-6" style={{ background: 'linear-gradient(90deg, transparent, rgba(255,215,0,0.2), transparent)' }} />

        <p className="text-[12px]" style={{ fontFamily: "'Space Grotesk', sans-serif", color: 'rgba(247,198,156,0.5)' }}>
          © 2024 Sanctum Sanctorum. All runes reserved.
        </p>
      </div>
    </footer>
  )
}
