'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'

export default function Confetti({ delay = 0 }) {
  const [shouldRender, setShouldRender] = useState(false)
  const [hasPlayed, setHasPlayed] = useState(false)

  const [confetti] = useState(() =>
    Array.from({ length: 18 }, (_, i) => ({ 
      id: i,
      x: 20 + Math.random() * 60, 
      rotation: Math.random() * 360,
      delay: Math.random() * 0.2,
      duration: 2 + Math.random() * 1,
      color: ['#ef4444', '#ec4899', '#a855f7', '#fbbf24'][
        Math.floor(Math.random() * 4)
      ],
    }))
  )

  useEffect(() => {
    if (hasPlayed) return 

    const timer = setTimeout(() => {
      setShouldRender(true)
      setHasPlayed(true)
      
      const cleanupTimer = setTimeout(() => {
        setShouldRender(false)
      }, 4000)
      
      return () => clearTimeout(cleanupTimer)
    }, delay * 1000)

    return () => clearTimeout(timer)
  }, [delay, hasPlayed])

  if (!shouldRender) return null

  return (
    <div className="fixed inset-0 pointer-events-none z-30 overflow-hidden">
      {confetti.map((piece) => (
        <motion.div
          key={piece.id}
          initial={{ 
            y: -20, 
            x: `${piece.x}vw`, 
            rotate: 0, 
            opacity: 1,
            scale: 1,
          }}
          animate={{
            y: '110vh',
            rotate: piece.rotation * 3,
            opacity: [1, 1, 0.5, 0],
            scale: [1, 1, 0.8, 0.5],
          }}
          transition={{
            duration: piece.duration,
            delay: piece.delay,
            ease: 'linear',
          }}
          style={{
            position: 'absolute',
            width: '8px',
            height: '8px',
            backgroundColor: piece.color,
            borderRadius: '2px',
          }}
        />
      ))}
    </div>
  )
}
