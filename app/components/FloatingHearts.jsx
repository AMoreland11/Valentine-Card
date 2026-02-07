'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'

export default function FloatingHearts({ delay = 0 }) {
  const [shouldRender, setShouldRender] = useState(false)
  const [hearts] = useState(() =>
    Array.from({ length: 15 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 5,
      duration: 8 + Math.random() * 4,
      size: 20 + Math.random() * 20,
      emoji: ['❤️', '💕', '💖', '💗', '💓', '💝'][Math.floor(Math.random() * 6)],
    }))
  )

  useEffect(() => {
    const timer = setTimeout(() => {
      setShouldRender(true)
    }, delay * 1000)

    return () => clearTimeout(timer)
  }, [delay])

  if (!shouldRender) return null

  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          initial={{ y: '100vh', opacity: 0 }}
          animate={{
            y: '-20vh',
            opacity: [0, 1, 1, 0],
            x: [0, 30, -30, 0],
          }}
          transition={{
            duration: heart.duration,
            delay: heart.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute"
          style={{
            left: `${heart.left}%`,
            fontSize: `${heart.size}px`,
          }}
        >
          {heart.emoji}
        </motion.div>
      ))}
    </div>
  )
}
