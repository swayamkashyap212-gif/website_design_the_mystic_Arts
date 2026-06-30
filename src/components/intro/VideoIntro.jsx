import { useRef, useState, useCallback, useEffect } from 'react'

export default function VideoIntro({ onComplete }) {
  const videoRef = useRef(null)
  const [ending, setEnding] = useState(false)

  useEffect(() => {
    if (videoRef.current) videoRef.current.playbackRate = 2.0
  }, [])

  const finish = useCallback(() => {
    if (ending) return
    setEnding(true)
    setTimeout(() => onComplete(), 800)
  }, [onComplete, ending])

  return (
    <div className={`fixed inset-0 z-[100] bg-black transition-opacity duration-700 ${ending ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay muted playsInline
        onEnded={finish}
        onError={() => finish()}
      >
        <source src="/intro.mp4" type="video/mp4" />
      </video>

      <button
        onClick={(e) => { e.stopPropagation(); finish() }}
        className="absolute bottom-8 right-8 z-[110] px-5 py-2 rounded-full text-[10px] uppercase tracking-[0.25em] transition-all duration-500 hover:bg-white/10"
        style={{ fontFamily: "'Space Grotesk'", color: 'rgba(255,255,255,0.3)', border: '1px solid rgba(255,255,255,0.1)', backdropFilter: 'blur(8px)', background: 'rgba(0,0,0,0.3)' }}>
        Skip
      </button>
    </div>
  )
}
