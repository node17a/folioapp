import { useRef, useEffect, useCallback } from 'react'

// ── Pastel iridescent blob palette ────────────────────────────────────────────
// Soft soap-bubble colours: lavender, rose pink, sky blue, warm yellow, periwinkle
const BLOB_DEFS = [
  { hx: 0.30, hy: 0.42, r: 0.60, c: [188, 172, 255, 0.72] }, // lavender  (large, left)
  { hx: 0.62, hy: 0.54, r: 0.50, c: [255, 188, 215, 0.66] }, // rose pink (right-centre)
  { hx: 0.46, hy: 0.27, r: 0.44, c: [172, 228, 255, 0.60] }, // sky blue  (top)
  { hx: 0.52, hy: 0.52, r: 0.36, c: [255, 244, 185, 0.50] }, // warm gold (warm centre)
  { hx: 0.74, hy: 0.30, r: 0.30, c: [215, 198, 255, 0.62] }, // soft violet (upper-right)
  { hx: 0.22, hy: 0.66, r: 0.26, c: [162, 204, 255, 0.56] }, // periwinkle (lower-left)
]

export default function HeroOrbCanvas({ size = 440 }) {
  const canvasRef = useRef(null)
  const mouse     = useRef({ nx: 0.5, ny: 0.5, inside: false })
  const blobs     = useRef(
    BLOB_DEFS.map(b => ({ ...b, x: b.hx, y: b.hy, vx: 0, vy: 0 }))
  )
  const rafRef = useRef(null)

  // ── Retina canvas setup ───────────────────────────────────────────────────
  useEffect(() => {
    const c = canvasRef.current
    if (!c) return
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    c.width  = Math.round(size * dpr)
    c.height = Math.round(size * dpr)
    c.style.width  = `${size}px`
    c.style.height = `${size}px`
    c._dpr = dpr
  }, [size])

  // ── Main render loop ──────────────────────────────────────────────────────
  const draw = useCallback((time) => {
    const c = canvasRef.current
    if (!c) return
    const ctx = c.getContext('2d')
    const dpr = c._dpr || 1
    const s = size, cx = s / 2, cy = s / 2, r = s / 2
    const t = time * 0.001

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.clearRect(0, 0, s, s)

    // ── Physics ───────────────────────────────────────────────────────────────
    const { nx: mx, ny: my, inside } = mouse.current

    for (let i = 0; i < blobs.current.length; i++) {
      const b = blobs.current[i]

      // Dynamic home — blobs gently orbit rather than staying fixed
      const driftR = 0.08 + i * 0.012
      const driftS = 0.055 + i * 0.008
      const dynHx = BLOB_DEFS[i].hx + Math.sin(t * driftS + i * 1.18) * driftR
      const dynHy = BLOB_DEFS[i].hy + Math.cos(t * (driftS * 0.78) + i * 0.94) * driftR

      // Spring toward dynamic home (creates the swirling float)
      b.vx += (dynHx - b.x) * 0.016
      b.vy += (dynHy - b.y) * 0.016

      // Cursor repulsion — disperses naturally from touch point
      if (inside) {
        const ddx = b.x - mx
        const ddy = b.y - my
        const dist = Math.sqrt(ddx * ddx + ddy * ddy) + 0.13
        const force = 0.00026 / (dist * dist)
        b.vx += (ddx / dist) * force
        b.vy += (ddy / dist) * force
      }

      // Inter-blob gentle spreading (organic, not clumping)
      for (let j = 0; j < blobs.current.length; j++) {
        if (j === i) continue
        const o = blobs.current[j]
        const ddx = b.x - o.x, ddy = b.y - o.y
        const d = Math.sqrt(ddx * ddx + ddy * ddy)
        if (d < 0.46 && d > 0.001) {
          b.vx += (ddx / d) * 0.00022 / (d * d)
          b.vy += (ddy / d) * 0.00022 / (d * d)
        }
      }

      b.vx *= 0.92
      b.vy *= 0.92
      b.x  += b.vx
      b.y  += b.vy
    }

    // ── Render ─────────────────────────────────────────────────────────────────
    ctx.save()
    ctx.beginPath()
    ctx.arc(cx, cy, r - 1, 0, Math.PI * 2)
    ctx.clip()

    // 1. Pearl-white base — the light foundation of the soap bubble
    const base = ctx.createRadialGradient(cx * 0.78, cy * 0.72, 0, cx, cy, r)
    base.addColorStop(0.00, 'rgba(255, 254, 255, 1.00)')
    base.addColorStop(0.38, 'rgba(246, 242, 255, 0.98)')
    base.addColorStop(0.72, 'rgba(234, 228, 255, 0.96)')
    base.addColorStop(1.00, 'rgba(218, 210, 255, 0.94)')
    ctx.fillStyle = base
    ctx.fillRect(0, 0, s, s)

    // 2. Pastel colour blobs — multiply keeps them soft and light on the white base
    ctx.globalCompositeOperation = 'multiply'
    for (const b of blobs.current) {
      const bx = b.x * s, by = b.y * s, br = b.r * s
      const [rr, gg, bb, aa] = b.c
      const g = ctx.createRadialGradient(bx, by, 0, bx, by, br)
      g.addColorStop(0.00, `rgba(${rr},${gg},${bb},${aa.toFixed(2)})`)
      g.addColorStop(0.44, `rgba(${rr},${gg},${bb},${(aa * 0.44).toFixed(2)})`)
      g.addColorStop(1.00, `rgba(${rr},${gg},${bb},0)`)
      ctx.fillStyle = g
      ctx.fillRect(0, 0, s, s)
    }

    // 3. Rotating diagonal wash A — slow clockwise swirl
    ctx.save()
    ctx.translate(cx, cy)
    ctx.rotate(t * 0.09)
    ctx.translate(-cx, -cy)
    const washA = ctx.createLinearGradient(0, 0, s, s)
    washA.addColorStop(0,   'rgba(205,188,255,0.22)')
    washA.addColorStop(0.5, 'rgba(255,215,230,0.08)')
    washA.addColorStop(1,   'rgba(188,222,255,0.20)')
    ctx.fillStyle = washA
    ctx.fillRect(0, 0, s, s)
    ctx.restore()

    // 4. Rotating diagonal wash B — slow counter-clockwise swirl (creates iridescence)
    ctx.save()
    ctx.translate(cx, cy)
    ctx.rotate(-t * 0.055 + 1.2)
    ctx.translate(-cx, -cy)
    const washB = ctx.createLinearGradient(0, s, s, 0)
    washB.addColorStop(0,   'rgba(255,205,220,0.18)')
    washB.addColorStop(0.5, 'rgba(205,242,255,0.07)')
    washB.addColorStop(1,   'rgba(218,205,255,0.17)')
    ctx.fillStyle = washB
    ctx.fillRect(0, 0, s, s)
    ctx.restore()

    ctx.globalCompositeOperation = 'source-over'

    // 5. Iridescent rim — lavender/blue ring at sphere edge (thin-film look)
    const rimA = ctx.createRadialGradient(cx, cy, r * 0.66, cx, cy, r)
    rimA.addColorStop(0.00, 'transparent')
    rimA.addColorStop(0.55, 'rgba(185,170,255,0.14)')
    rimA.addColorStop(0.82, 'rgba(172,158,250,0.38)')
    rimA.addColorStop(1.00, 'rgba(160,148,240,0.22)')
    ctx.fillStyle = rimA
    ctx.fillRect(0, 0, s, s)

    // 6. Iridescent rim — blue shift on opposite side (thin-film colour variation)
    const rimB = ctx.createRadialGradient(cx * 1.38, cy * 0.62, r * 0.72, cx, cy, r)
    rimB.addColorStop(0.00, 'transparent')
    rimB.addColorStop(0.60, 'rgba(168,212,255,0.12)')
    rimB.addColorStop(0.85, 'rgba(155,200,255,0.30)')
    rimB.addColorStop(1.00, 'transparent')
    ctx.fillStyle = rimB
    ctx.fillRect(0, 0, s, s)

    // 7. Rim pink shift (bottom)
    const rimC = ctx.createRadialGradient(cx * 0.68, cy * 1.36, r * 0.74, cx, cy, r)
    rimC.addColorStop(0.00, 'transparent')
    rimC.addColorStop(0.62, 'rgba(255,185,210,0.10)')
    rimC.addColorStop(0.86, 'rgba(255,175,200,0.28)')
    rimC.addColorStop(1.00, 'transparent')
    ctx.fillStyle = rimC
    ctx.fillRect(0, 0, s, s)

    // 8. Subtle depth vignette at edge (very gentle — soap bubbles are mostly uniform)
    const vignette = ctx.createRadialGradient(cx, cy, r * 0.58, cx, cy, r)
    vignette.addColorStop(0.00, 'transparent')
    vignette.addColorStop(0.82, 'rgba(100, 80, 175, 0.05)')
    vignette.addColorStop(1.00, 'rgba( 80, 60, 155, 0.18)')
    ctx.fillStyle = vignette
    ctx.fillRect(0, 0, s, s)

    // 9. Primary specular highlight — bright, sharp (glass surface)
    const sp1x = cx + r * 0.20, sp1y = cy - r * 0.28
    const sp1 = ctx.createRadialGradient(sp1x, sp1y, 0, sp1x, sp1y, r * 0.36)
    sp1.addColorStop(0.00, 'rgba(255,255,255,0.98)')
    sp1.addColorStop(0.06, 'rgba(255,255,255,0.92)')
    sp1.addColorStop(0.20, 'rgba(255,255,255,0.52)')
    sp1.addColorStop(0.48, 'rgba(255,255,255,0.10)')
    sp1.addColorStop(1.00, 'transparent')
    ctx.fillStyle = sp1
    ctx.fillRect(0, 0, s, s)

    // 10. Tiny glint dot — the crisp surface ping of glass
    const dotX = cx + r * 0.13, dotY = cy - r * 0.38
    const dot = ctx.createRadialGradient(dotX, dotY, 0, dotX, dotY, r * 0.038)
    dot.addColorStop(0.00, 'rgba(255,255,255,1.0)')
    dot.addColorStop(0.60, 'rgba(255,255,255,0.7)')
    dot.addColorStop(1.00, 'transparent')
    ctx.fillStyle = dot
    ctx.fillRect(0, 0, s, s)

    // 11. Soft secondary reflection — lower-left, slightly tinted purple-white
    const sp2x = cx - r * 0.32, sp2y = cy + r * 0.34
    const sp2 = ctx.createRadialGradient(sp2x, sp2y, 0, sp2x, sp2y, r * 0.17)
    sp2.addColorStop(0.00, 'rgba(232,224,255,0.62)')
    sp2.addColorStop(1.00, 'transparent')
    ctx.fillStyle = sp2
    ctx.fillRect(0, 0, s, s)

    ctx.restore() // end circle clip

    // 12. Edge soft dissolve into page background
    const edge = ctx.createRadialGradient(cx, cy, r * 0.80, cx, cy, r)
    edge.addColorStop(0.00, 'transparent')
    edge.addColorStop(0.62, 'rgba(248,246,255,0.40)')
    edge.addColorStop(1.00, 'rgba(248,246,255,1.00)')
    ctx.fillStyle = edge
    ctx.beginPath()
    ctx.arc(cx, cy, r, 0, Math.PI * 2)
    ctx.fill()

    rafRef.current = requestAnimationFrame(draw)
  }, [size])

  useEffect(() => {
    rafRef.current = requestAnimationFrame(draw)
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current) }
  }, [draw])

  // ── Mouse ─────────────────────────────────────────────────────────────────
  const handleMouseMove = useCallback((e) => {
    const c = canvasRef.current
    if (!c) return
    const rect = c.getBoundingClientRect()
    const nx = (e.clientX - rect.left) / size
    const ny = (e.clientY - rect.top)  / size
    const dx = nx - 0.5, dy = ny - 0.5
    mouse.current = { nx, ny, inside: dx * dx + dy * dy <= 0.25 }
  }, [size])

  const handleMouseLeave = useCallback(() => {
    mouse.current = { nx: 0.5, ny: 0.5, inside: false }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ display: 'block', cursor: 'pointer' }}
    />
  )
}
