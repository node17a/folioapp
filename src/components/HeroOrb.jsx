import { useRef, useEffect, useCallback } from 'react'

const KEYFRAMES = `
@keyframes hFloat {
  0%,100% { transform: translateY(0px)   scale(1);     }
  50%      { transform: translateY(-22px) scale(1.015); }
}
@keyframes hBlob1 {
  0%,100% { transform: translate(0%,0%)   scale(1);    }
  30%      { transform: translate(10%,8%) scale(1.14); }
  65%      { transform: translate(-8%,-6%) scale(0.90); }
}
@keyframes hBlob2 {
  0%,100% { transform: translate(0%,0%)    scale(1);    }
  38%      { transform: translate(-10%,9%) scale(1.16); }
  70%      { transform: translate(9%,-8%)  scale(0.88); }
}
@keyframes hBlob3 {
  0%,100% { transform: translate(0%,0%)   scale(1);    }
  33%      { transform: translate(7%,-11%) scale(1.12); }
  66%      { transform: translate(-7%,9%)  scale(0.91); }
}
@keyframes hBlob4 {
  0%,100% { transform: translate(0%,0%)    scale(1);    }
  44%      { transform: translate(-9%,-6%) scale(1.13); }
  76%      { transform: translate(8%,7%)   scale(0.90); }
}
@keyframes hBlob5 {
  0%,100% { transform: translate(0%,0%)   scale(1);    }
  40%      { transform: translate(6%,10%) scale(1.10); }
  72%      { transform: translate(-6%,-7%) scale(0.93); }
}
@keyframes hStreak1 {
  from { transform: rotate(25deg); }
  to   { transform: rotate(385deg); }
}
@keyframes hStreak2 {
  from { transform: rotate(-40deg); }
  to   { transform: rotate(-400deg); }
}
@keyframes hueShift {
  from { filter: hue-rotate(0deg); }
  to   { filter: hue-rotate(360deg); }
}
@keyframes hPulse {
  0%,100% { opacity: 0.55; transform: scale(1);    }
  50%      { opacity: 0.90; transform: scale(1.14); }
}
`

const L  = { position: 'absolute', inset: 0, borderRadius: '50%' }
const SI = { position: 'absolute', left: '-50%', top: '-50%', width: '200%', height: '200%' }

export default function HeroOrb({ size = 440 }) {
  const specRef = useRef(null)

  useEffect(() => {
    const id = 'hero-orb-kf'
    if (document.getElementById(id)) return
    const el = Object.assign(document.createElement('style'), { id, textContent: KEYFRAMES })
    document.head.appendChild(el)
  }, [])

  const handleMouseMove = useCallback((e) => {
    if (!specRef.current) return
    const rect = e.currentTarget.getBoundingClientRect()
    const nx = (e.clientX - rect.left) / size
    const ny = (e.clientY - rect.top)  / size
    const px = (0.52 + (nx - 0.5) * 0.26) * 100
    const py = (0.36 + (ny - 0.5) * 0.20) * 100
    specRef.current.style.background =
      `radial-gradient(circle at ${px}% ${py}%, rgba(255,255,255,.97) 0%, rgba(255,255,255,.52) 15%, rgba(255,255,255,.08) 34%, rgba(255,255,255,0) 52%)`
  }, [size])

  const handleMouseLeave = useCallback(() => {
    if (!specRef.current) return
    specRef.current.style.background =
      `radial-gradient(circle at 54% 36%, rgba(255,255,255,.97) 0%, rgba(255,255,255,.52) 15%, rgba(255,255,255,.08) 34%, rgba(255,255,255,0) 52%)`
  }, [])

  return (
    <div style={{ width: size, height: size, position: 'relative', cursor: 'pointer' }}
      onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave}>

      {/* Ambient glow ring — pulses independently outside the orb */}
      <div style={{
        position: 'absolute', inset: '-18%', borderRadius: '50%', pointerEvents: 'none',
        background: 'radial-gradient(circle, rgba(210,180,255,.40) 0%, rgba(180,220,255,.22) 45%, rgba(255,195,230,0) 72%)',
        filter: 'blur(22px)',
        animation: 'hPulse 3.2s ease-in-out infinite',
      }} />

      {/* Orb sphere — floats continuously */}
      <div style={{
        position: 'absolute', inset: 0,
        borderRadius: '50%', overflow: 'hidden',
        animation: 'hFloat 4.2s ease-in-out infinite',
        willChange: 'transform',
      }}>

        {/* 1. Pearl-white base */}
        <div style={{ ...L, background: 'radial-gradient(circle at 42% 38%, #ffffff 0%, #faf8ff 20%, #f1ecff 48%, #e6dfff 76%, #d9d0ff 100%)' }} />

        {/* 2–6. Colour blobs — all wrapped in hueShift so every hue cycles */}
        <div style={{ ...L, animation: 'hueShift 9s linear infinite' }}>

          {/* Rose / bubblegum — upper-left */}
          <div style={{ ...L, mixBlendMode: 'multiply', animation: 'hBlob1 6s ease-in-out infinite' }}>
            <div style={{ position: 'absolute', width: '85%', height: '85%', left: '-10%', top: '-8%', borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(255,155,205,.92) 0%, rgba(255,145,195,.58) 38%, rgba(255,140,188,.14) 68%, rgba(255,140,188,0) 100%)' }} />
          </div>

          {/* Mint / sage — lower-right */}
          <div style={{ ...L, mixBlendMode: 'multiply', animation: 'hBlob2 7.5s ease-in-out infinite' }}>
            <div style={{ position: 'absolute', width: '80%', height: '80%', right: '-10%', bottom: '-8%', borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(140,230,190,.90) 0%, rgba(132,225,184,.55) 40%, rgba(128,222,180,.13) 68%, rgba(128,222,180,0) 100%)' }} />
          </div>

          {/* Sky blue / periwinkle — upper-right */}
          <div style={{ ...L, mixBlendMode: 'multiply', animation: 'hBlob3 6.8s ease-in-out infinite' }}>
            <div style={{ position: 'absolute', width: '74%', height: '74%', right: '-7%', top: '-5%', borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(155,200,255,.88) 0%, rgba(148,196,255,.52) 40%, rgba(144,192,255,.13) 68%, rgba(144,192,255,0) 100%)' }} />
          </div>

          {/* Peach / apricot — lower-left */}
          <div style={{ ...L, mixBlendMode: 'multiply', animation: 'hBlob4 8.2s ease-in-out infinite' }}>
            <div style={{ position: 'absolute', width: '70%', height: '70%', left: '-5%', bottom: '-5%', borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(255,200,160,.86) 0%, rgba(255,194,153,.50) 40%, rgba(255,190,150,.12) 68%, rgba(255,190,150,0) 100%)' }} />
          </div>

          {/* Lilac / violet — centre-left */}
          <div style={{ ...L, mixBlendMode: 'multiply', animation: 'hBlob5 9s ease-in-out infinite' }}>
            <div style={{ position: 'absolute', width: '60%', height: '60%', left: '10%', top: '22%', borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(200,170,255,.84) 0%, rgba(194,162,252,.48) 42%, rgba(190,158,250,.11) 68%, rgba(190,158,250,0) 100%)' }} />
          </div>

        </div>

        {/* 7. Diagonal streak A — clockwise 16s */}
        <div style={{ ...L, animation: 'hStreak1 16s linear infinite', willChange: 'transform' }}>
          <div style={{ ...SI, background: 'linear-gradient(90deg,rgba(255,255,255,0) 0%,rgba(255,255,255,0) 24%,rgba(255,248,255,.22) 36%,rgba(255,255,255,.82) 46%,rgba(248,255,255,.20) 56%,rgba(255,255,255,0) 66%,rgba(255,255,255,0) 100%)' }} />
        </div>

        {/* 8. Diagonal streak B — counter-clockwise 24s */}
        <div style={{ ...L, animation: 'hStreak2 24s linear infinite', willChange: 'transform' }}>
          <div style={{ ...SI, background: 'linear-gradient(90deg,rgba(255,255,255,0) 0%,rgba(255,255,255,0) 26%,rgba(255,242,255,.17) 38%,rgba(255,255,255,.66) 48%,rgba(242,255,255,.15) 58%,rgba(255,255,255,0) 70%,rgba(255,255,255,0) 100%)' }} />
        </div>

        {/* 9. Central luminance */}
        <div style={{ ...L, background: 'radial-gradient(circle at 44% 40%, rgba(255,255,255,.95) 0%, rgba(255,255,255,.70) 12%, rgba(252,248,255,.34) 28%, rgba(245,240,255,.10) 50%, rgba(240,235,255,0) 68%)' }} />

        {/* 10. Rim — soft lavender */}
        <div style={{ ...L, background: 'radial-gradient(circle at 50% 50%, rgba(180,160,255,0) 54%, rgba(178,152,255,.30) 75%, rgba(162,138,242,.46) 88%, rgba(148,128,230,.24) 100%)' }} />

        {/* 11. Specular highlight — mouse-reactive */}
        <div ref={specRef} style={{ ...L, background: 'radial-gradient(circle at 54% 36%, rgba(255,255,255,.97) 0%, rgba(255,255,255,.52) 15%, rgba(255,255,255,.08) 34%, rgba(255,255,255,0) 52%)' }} />

        {/* 12. Crisp glint */}
        <div style={{ position: 'absolute', width: '8%', height: '8%', left: '55%', top: '13%', borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,255,255,1) 0%, rgba(255,255,255,.55) 45%, rgba(255,255,255,0) 100%)' }} />

        {/* 13. Edge dissolve */}
        <div style={{ ...L, background: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0) 60%, rgba(248,246,255,.50) 80%, rgba(248,246,255,1) 100%)', pointerEvents: 'none' }} />

      </div>
    </div>
  )
}
