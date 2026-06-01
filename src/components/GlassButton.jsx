import { motion } from 'framer-motion'
import { useState, useRef } from 'react'

const magneticHover = {
  rest: {
    scale: 1,
    x: 0,
    y: 0,
    transition: { duration: 0.3, ease: 'easeOut' }
  },
  hover: {
    scale: 1.05,
    transition: { duration: 0.3, ease: 'easeOut' }
  }
}

export default function GlassButton({ children, onClick, className = "", ...props }) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const buttonRef = useRef()

  const handleMouseMove = (e) => {
    if (!buttonRef.current) return

    const rect = buttonRef.current.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2

    const deltaX = (e.clientX - centerX) * 0.1
    const deltaY = (e.clientY - centerY) * 0.1

    setMousePosition({ x: deltaX, y: deltaY })
  }

  const handleMouseLeave = () => {
    setMousePosition({ x: 0, y: 0 })
  }

  return (
    <motion.button
      ref={buttonRef}
      className={`bg-primary text-white font-semibold rounded-full transition-all duration-200 hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-opacity-50 ${className}`}
      onClick={onClick}
      variants={magneticHover}
      initial="rest"
      whileHover="hover"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{
        x: mousePosition.x,
        y: mousePosition.y,
        transition: { type: "spring", stiffness: 150, damping: 15 }
      }}
      {...props}
    >
      {children}
    </motion.button>
  )
}
