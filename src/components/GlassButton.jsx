import { motion } from 'framer-motion'

/**
 * GlassButton — frosted-glass pill button with shimmer on hover.
 * variant="dark"  → deep navy glass (default, for primary CTAs)
 * variant="light" → white-frost glass (for secondary nav items)
 */
export default function GlassButton({
  children,
  onClick,
  variant = 'dark',
  className = '',
  style = {},
  ...props
}) {
  const isDark = variant === 'dark'

  const baseStyle = isDark
    ? {
        background: 'linear-gradient(135deg, rgba(13,13,43,0.88) 0%, rgba(28,18,65,0.82) 100%)',
        border: '1px solid rgba(255,255,255,0.18)',
        boxShadow: '0 4px 24px rgba(13,13,43,0.28), inset 0 1px 0 rgba(255,255,255,0.14)',
        color: 'white',
      }
    : {
        background: 'rgba(255,255,255,0.45)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        border: '1px solid rgba(255,255,255,0.70)',
        boxShadow: '0 2px 16px rgba(0,0,0,0.06), inset 0 1px 0 rgba(255,255,255,0.80)',
        color: '#0D0D2B',
      }

  return (
    <motion.button
      onClick={onClick}
      className={`relative rounded-full font-semibold overflow-hidden cursor-pointer btn-shimmer ${className}`}
      style={{
        fontFamily: 'Sora, sans-serif',
        backdropFilter: isDark ? 'blur(12px)' : 'blur(16px)',
        WebkitBackdropFilter: isDark ? 'blur(12px)' : 'blur(16px)',
        ...baseStyle,
        ...style,
      }}
      whileHover={{ scale: 1.05, boxShadow: isDark
        ? '0 8px 32px rgba(13,13,43,0.40), inset 0 1px 0 rgba(255,255,255,0.22)'
        : '0 6px 24px rgba(0,0,0,0.10), inset 0 1px 0 rgba(255,255,255,0.90)',
      }}
      whileTap={{ scale: 0.96 }}
      transition={{ duration: 0.18, ease: 'easeOut' }}
      {...props}
    >
      <span className="relative z-10">{children}</span>
    </motion.button>
  )
}
