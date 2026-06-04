import { useMemo, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'

/**
 * Glass-crystal sphere orb.
 *
 * Visual anatomy (10 stacked layers inside a circular clip):
 *  1. Translucent glass base — pale blue-white radial gradient
 *  2. Spinning conic light-wash — creates swirling light inside the glass
 *  3. Colour patch A — large, drifts upper-left  (patchDrift1)
 *  4. Colour patch B — drifts lower-right        (patchDrift2)
 *  5. Colour patch C — accent, reverse drift     (patchDrift3)
 *  6. Diagonal streak — oscillates angle         (streakLive)
 *  7. Specular highlight top-right — static bright spot
 *  8. Small secondary highlight bottom-right
 *  9. Rim vignette — darkens edges for 3-D depth
 * 10. Edge fade — dissolves sphere into background (soft boundary)
 *
 * All looping motion is CSS (compositor thread). Only blink uses Framer Motion.
 */

export const ORB_PALETTES = [
  { // 0 – Blue Teal (matches reference image)
    wash:   'rgba(90, 155, 255, 0.55)',
    patchA: 'rgba(80, 200, 170, 0.68)',
    patchB: 'rgba(60, 185, 200, 0.58)',
    patchC: 'rgba(100, 170, 255, 0.50)',
    glowA:  'rgba(100,170,255,0.52)',
    glowB:  'rgba(60,200,175,0.30)',
  },
  { // 1 – Lavender Dreamy
    wash:   'rgba(178, 140, 255, 0.55)',
    patchA: 'rgba(220, 170, 255, 0.65)',
    patchB: 'rgba(200, 140, 255, 0.55)',
    patchC: 'rgba(240, 180, 255, 0.48)',
    glowA:  'rgba(178,140,255,0.52)',
    glowB:  'rgba(220,170,255,0.30)',
  },
  { // 2 – Rose Peach
    wash:   'rgba(255, 100, 140, 0.55)',
    patchA: 'rgba(255, 160, 130, 0.65)',
    patchB: 'rgba(255, 120, 150, 0.55)',
    patchC: 'rgba(255, 180, 160, 0.48)',
    glowA:  'rgba(255,100,140,0.52)',
    glowB:  'rgba(255,160,130,0.30)',
  },
  { // 3 – Deep Violet
    wash:   'rgba(110, 50, 230, 0.58)',
    patchA: 'rgba(150, 100, 255, 0.65)',
    patchB: 'rgba(180, 130, 255, 0.55)',
    patchC: 'rgba(80, 30, 200, 0.50)',
    glowA:  'rgba(110,50,230,0.55)',
    glowB:  'rgba(150,100,255,0.30)',
  },
  { // 4 – Mint Aqua
    wash:   'rgba(40, 200, 150, 0.55)',
    patchA: 'rgba(70, 225, 210, 0.65)',
    patchB: 'rgba(90, 210, 180, 0.55)',
    patchC: 'rgba(50, 230, 190, 0.48)',
    glowA:  'rgba(40,200,150,0.52)',
    glowB:  'rgba(70,225,210,0.30)',
  },
  { // 5 – Gold Rose
    wash:   'rgba(235, 150, 10, 0.55)',
    patchA: 'rgba(245, 110, 175, 0.65)',
    patchB: 'rgba(250, 200, 60, 0.55)',
    patchC: 'rgba(255, 130, 80, 0.48)',
    glowA:  'rgba(235,150,10,0.52)',
    glowB:  'rgba(245,110,175,0.30)',
  },
  { // 6 – Coral Warm (vibe picker)
    wash:   'rgba(255, 65, 110, 0.58)',
    patchA: 'rgba(255, 120, 90, 0.70)',
    patchB: 'rgba(255, 80, 130, 0.60)',
    patchC: 'rgba(255, 160, 120, 0.50)',
    glowA:  'rgba(255,65,110,0.60)',
    glowB:  'rgba(255,120,90,0.35)',
  },
  { // 7 – Dark Green Editorial (vibe picker)
    wash:   'rgba(10, 108, 60, 0.60)',
    patchA: 'rgba(35, 150, 90, 0.70)',
    patchB: 'rgba(60, 170, 110, 0.60)',
    patchC: 'rgba(80, 190, 130, 0.50)',
    glowA:  'rgba(10,108,60,0.58)',
    glowB:  'rgba(35,150,90,0.35)',
  },
  { // 8 – Navy Moody (vibe picker)
    wash:   'rgba(8, 18, 85, 0.70)',
    patchA: 'rgba(20, 45, 140, 0.75)',
    patchB: 'rgba(45, 65, 175, 0.65)',
    patchC: 'rgba(10, 30, 110, 0.58)',
    glowA:  'rgba(8,18,85,0.62)',
    glowB:  'rgba(20,45,140,0.38)',
  },
  { // 9 – Hero (vivid purple + coral + peach — maximum drama)
    wash:   'rgba(130, 60, 245, 0.72)',
    patchA: 'rgba(255, 70, 125, 0.80)',
    patchB: 'rgba(255, 145, 95, 0.70)',
    patchC: 'rgba(175, 115, 255, 0.62)',
    glowA:  'rgba(130,60,245,0.68)',
    glowB:  'rgba(255,70,125,0.42)',
  },
  { // 10 – Indigo Lavender (reference: deep indigo → soft lavender, clean premium)
    wash:   'rgba(88,  38, 215, 0.72)',
    patchA: 'rgba(148, 98, 255, 0.82)',
    patchB: 'rgba(178,138, 255, 0.65)',
    patchC: 'rgba(102, 55, 218, 0.56)',
    glowA:  'rgba(110, 55, 235, 0.65)',
    glowB:  'rgba(165,125, 255, 0.45)',
  },
]

// ── Blinking eyes with cursor-following ──────────────────────────────────────
function BlinkingEyes({ size, containerRef }) {
  const w          = Math.max(size * 0.075, 5)
  const h          = Math.max(size * 0.18,  9)
  const gap        = Math.max(size * 0.11,  6)
  const wrapperRef = useRef(null)
  const lastMouse  = useRef({ x: 0, y: 0 })

  // Follow cursor + re-evaluate on scroll (orb may have moved in viewport)
  useEffect(() => {
    const update = () => {
      if (!containerRef?.current || !wrapperRef.current) return
      const rect  = containerRef.current.getBoundingClientRect()
      const cx    = rect.left + rect.width  / 2
      const cy    = rect.top  + rect.height / 2
      const dx    = lastMouse.current.x - cx
      const dy    = lastMouse.current.y - cy
      const dist  = Math.sqrt(dx * dx + dy * dy) || 1
      const max   = Math.max(size * 0.06, 3)
      const norm  = Math.min(dist / (size * 1.5), 1)
      const tx    = (dx / dist) * max * norm
      const ty    = (dy / dist) * max * norm
      wrapperRef.current.style.transform = `translate(${tx}px,${ty}px)`
    }

    const onMove = (e) => {
      lastMouse.current = { x: e.clientX, y: e.clientY }
      update()
    }

    window.addEventListener('mousemove', onMove,   { passive: true })
    window.addEventListener('scroll',   update,    { passive: true })
    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('scroll',   update)
    }
  }, [size, containerRef])

  const [d0, d1] = useMemo(() => {
    const b = Math.random() * 2.5
    return [b, b + 0.07]
  }, [])

  const mkT = (d) => ({
    repeat: Infinity, duration: 4,
    times: [0, 0.42, 0.50, 0.58, 1],
    ease: 'easeInOut', delay: d, repeatDelay: 1.5,
  })
  const eye = {
    width: w, height: h,
    background: 'rgba(255,255,255,0.96)',
    borderRadius: 999,
    transformOrigin: 'center',
    boxShadow: '0 2px 10px rgba(0,0,0,0.28), 0 0 0 1.5px rgba(0,0,0,0.08)',
  }

  return (
    // Outer div: JS-driven cursor translate (CSS transition smooths it)
    // Inner motion.divs: Framer Motion scaleY blink — no transform conflict
    <div ref={wrapperRef} style={{ display: 'flex', gap, alignItems: 'center', transition: 'transform 0.14s ease-out' }}>
      <motion.div style={eye} animate={{ scaleY: [1,1,0.05,1,1] }} transition={mkT(d0)} />
      <motion.div style={eye} animate={{ scaleY: [1,1,0.05,1,1] }} transition={mkT(d1)} />
    </div>
  )
}

// ── Main ─────────────────────────────────────────────────────────────────────
export default function OrbComponent({
  size          = 200,
  paletteIndex  = 0,
  hasEyes       = false,
  floatDuration = 6,
  morphDuration = 8,    // maps to orbBreath + streak timing
  shiftDuration = 7,    // maps to patch drift + spin + hue cycle
  blurAmount    = 0,
  noGlow        = false,
  opacity       = 0.95,
  className     = '',
  style         = {},
}) {
  const containerRef = useRef(null)
  const s    = typeof size === 'number' ? `${size}px` : size
  const n    = typeof size === 'number' ? size : parseInt(size)
  const p    = ORB_PALETTES[Math.abs(paletteIndex) % ORB_PALETTES.length]
  const glow = Math.max(n * 0.40, 20)

  // Precompute durations — passed as inline values so no CSS var needed
  const spinDur    = (shiftDuration * 4).toFixed(1)
  const pA_dur     = `${shiftDuration}s`
  const pB_dur     = `${(shiftDuration * 1.28).toFixed(1)}s`
  const pC_dur     = `${(shiftDuration * 0.82).toFixed(1)}s`
  const streak_dur = `${(shiftDuration * 1.1).toFixed(1)}s`
  const hue_dur    = `${(shiftDuration * 2).toFixed(1)}s`

  // ── Ambient soft blob ──────────────────────────────────────────────────────
  if (blurAmount > 0) {
    return (
      <div className={`flex-shrink-0 ${className}`} style={{
        width: s, height: s, opacity,
        borderRadius: '50%',
        background: `radial-gradient(circle at 32% 38%, ${p.patchA}, ${p.patchB} 55%, ${p.patchC} 82%)`,
        filter: `blur(${blurAmount}px)`,
        animation: `orbFloat ${floatDuration}s ease-in-out infinite`,
        willChange: 'transform',
        ...style,
      }} />
    )
  }

  // ── Glass crystal sphere ───────────────────────────────────────────────────
  return (
    <div ref={containerRef} className={`relative flex-shrink-0 ${className}`}
      style={{ width: s, height: s, opacity, ...style }}>

      {/* Float wrapper — everything floats together, never blocks clicks */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ animation: `orbFloat ${floatDuration}s ease-in-out infinite`, willChange: 'transform' }}>

        {/* Glow corona rings */}
        {!noGlow && (
          <>
            <div className="absolute rounded-full pointer-events-none" style={{
              inset: -glow,
              background: `radial-gradient(circle, ${p.glowA} 0%, ${p.glowB} 52%, transparent 72%)`,
              filter: `blur(${Math.round(glow * 1.1)}px)`,
              animation: 'glowPulse1 3.5s ease-in-out infinite',
              willChange: 'transform, opacity',
            }} />
            <div className="absolute rounded-full pointer-events-none" style={{
              inset: -Math.round(glow * 0.52),
              background: `radial-gradient(circle at 65% 58%, ${p.glowB} 0%, ${p.glowA} 45%, transparent 72%)`,
              filter: `blur(${Math.round(glow * 0.76)}px)`,
              animation: 'glowPulse2 2.75s ease-in-out infinite',
              willChange: 'transform, opacity',
            }} />
          </>
        )}

        {/* ── Sphere container — soft radial mask = hyperrealistic edge fade ── */}
        <div className="absolute inset-0" style={{
          borderRadius: '50%',
          maskImage: 'radial-gradient(circle closest-side at 50% 50%, white 76%, rgba(255,255,255,0.6) 88%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(circle closest-side at 50% 50%, white 76%, rgba(255,255,255,0.6) 88%, transparent 100%)',
          animation: `orbBreath ${morphDuration}s ease-in-out infinite, hueShift ${hue_dur} ease-in-out infinite`,
          willChange: 'transform, filter',
        }}>

          {/* 1. Glass base — translucent, reduced opacity so colour patches saturate through */}
          <div className="absolute inset-0" style={{
            background: 'radial-gradient(circle at 52% 46%, rgba(255,255,255,0.76) 0%, rgba(220,235,255,0.62) 30%, rgba(190,218,255,0.44) 62%, rgba(160,200,255,0.24) 100%)',
          }} />

          {/* 2. Spinning conic wash — swirling light inside the glass */}
          <div className="absolute inset-0" style={{
            background: `conic-gradient(from 0deg at 50% 50%, transparent 0deg, ${p.wash} 80deg, transparent 160deg, ${p.patchB} 250deg, transparent 360deg)`,
            mixBlendMode: 'multiply',
            opacity: 0.65,
            animation: `glassInnerSpin ${spinDur}s linear infinite`,
            willChange: 'transform',
          }} />

          {/* 3. Colour patch A — large, upper-left */}
          <div className="absolute rounded-full" style={{
            width: '78%', height: '78%', left: '-8%', top: '4%',
            background: `radial-gradient(circle, ${p.patchA} 0%, transparent 70%)`,
            filter: `blur(${Math.min(n * 0.07, 16)}px)`,
            animation: `patchDrift1 ${pA_dur} ease-in-out infinite`,
            willChange: 'transform',
          }} />

          {/* 4. Colour patch B — lower-right */}
          <div className="absolute rounded-full" style={{
            width: '56%', height: '56%', right: '-5%', bottom: '-5%',
            background: `radial-gradient(circle, ${p.patchB} 0%, transparent 70%)`,
            filter: `blur(${Math.min(n * 0.06, 13)}px)`,
            animation: `patchDrift2 ${pB_dur} ease-in-out infinite`,
            willChange: 'transform',
          }} />

          {/* 5. Colour patch C — accent, lower-left, reverse */}
          <div className="absolute rounded-full" style={{
            width: '48%', height: '48%', left: '2%', bottom: '-2%',
            background: `radial-gradient(circle, ${p.patchC} 0%, transparent 70%)`,
            filter: `blur(${Math.min(n * 0.055, 11)}px)`,
            animation: `patchDrift3 ${pC_dur} ease-in-out infinite`,
            willChange: 'transform',
          }} />

          {/* 6. Diagonal light streak — the glass-refraction signature */}
          <div className="absolute inset-0" style={{
            background: 'linear-gradient(128deg, transparent 26%, rgba(255,255,255,0.70) 40%, rgba(255,255,255,0.90) 50%, rgba(255,255,255,0.70) 60%, transparent 74%)',
            animation: `streakLive ${streak_dur} ease-in-out infinite`,
            willChange: 'transform, opacity',
          }} />

          {/* 7. Specular highlight — top-right bright spot */}
          <div className="absolute pointer-events-none" style={{
            width: '44%', height: '40%', right: '4%', top: '4%',
            background: 'radial-gradient(circle, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.50) 42%, transparent 70%)',
          }} />

          {/* 8. Secondary small highlight bottom-right */}
          <div className="absolute pointer-events-none" style={{
            width: '18%', height: '15%', right: '13%', bottom: '12%',
            background: 'radial-gradient(circle, rgba(255,255,255,0.65) 0%, transparent 70%)',
          }} />

          {/* 9. Rim vignette — darkens outer edge for 3-D depth */}
          <div className="absolute inset-0 pointer-events-none" style={{
            background: 'radial-gradient(circle at 50% 50%, transparent 50%, rgba(70,100,160,0.12) 72%, rgba(50,80,140,0.22) 87%, rgba(30,60,120,0.10) 100%)',
          }} />

          {/* 10. Edge fade — sphere dissolves into background, soft boundary */}
          <div className="absolute inset-0 pointer-events-none" style={{
            background: 'radial-gradient(circle, transparent 62%, rgba(248,247,255,0.30) 76%, rgba(248,247,255,0.72) 90%, rgba(248,247,255,1) 100%)',
          }} />
        </div>

        {/* Eyes — sit above the sphere, float with wrapper */}
        {hasEyes && (
          <div className="absolute inset-0 flex items-center justify-center"
            style={{ zIndex: 10, paddingTop: `${Math.round(n * 0.04)}px` }}>
            <BlinkingEyes size={n} containerRef={containerRef} />
          </div>
        )}
      </div>
    </div>
  )
}
