'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'

export default function Grass({ delay = 0 }) {
  const [shouldRender, setShouldRender] = useState(false)
  const [grassBlades] = useState(() => 
    Array.from({ length: 80 }, (_, i) => ({
      id: i,
      height: Math.random() * 50 + 60,
      rotation: Math.random() * 20 - 10,
      animationDuration: 2 + Math.random() * 3,
      animationDelay: Math.random() * 2,
      width: Math.random() * 2 + 1,
      opacity: 0.6 + Math.random() * 0.4,
    }))
  )

  // Lazy load - only render after delay
  useEffect(() => {
    const timer = setTimeout(() => {
      setShouldRender(true)
    }, delay * 1000)

    return () => clearTimeout(timer)
  }, [delay])

  if (!shouldRender) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 h-40 overflow-hidden pointer-events-none">
      {/* Layered Grass Background */}
      <div className="absolute bottom-0 w-full h-full">
        {/* Dark layer */}
        <motion.div
          initial={{ scaleY: 0, opacity: 0 }}
          animate={{ scaleY: 1, opacity: 1 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="absolute bottom-0 w-full h-32 bg-linear-to-t from-green-800 via-green-700 to-green-600 origin-bottom"
        />
        
        {/* Mid layer */}
        <motion.div
          initial={{ scaleY: 0, opacity: 0 }}
          animate={{ scaleY: 1, opacity: 0.8 }}
          transition={{ duration: 1, delay: 0.15, ease: 'easeOut' }}
          className="absolute bottom-0 w-full h-28 bg-linear-to-t from-green-700 via-green-600 to-transparent origin-bottom"
        />
        
        {/* Light layer */}
        <motion.div
          initial={{ scaleY: 0, opacity: 0 }}
          animate={{ scaleY: 1, opacity: 0.6 }}
          transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
          className="absolute bottom-0 w-full h-24 bg-linear-to-t from-green-600 via-green-500 to-transparent origin-bottom"
        />
      </div>

      {/* Individual Grass Blades */}
      <div className="absolute bottom-0 w-full h-full">
        {grassBlades.map((blade, index) => (
          <motion.div
            key={blade.id}
            initial={{ scaleY: 0, opacity: 0 }}
            animate={{ scaleY: 1, opacity: blade.opacity }}
            transition={{
              duration: 0.8,
              delay: 0.4 + (index * 0.005), // Stagger the grass blades
              ease: 'easeOut',
            }}
            className="absolute bottom-0 origin-bottom"
            style={{
              left: `${(index / grassBlades.length) * 100}%`,
              height: `${blade.height}px`,
              width: `${blade.width}px`,
              transform: `rotate(${blade.rotation}deg)`,
            }}
          >
            <motion.div
              animate={{
                rotate: [0, blade.rotation > 0 ? 5 : -5, 0],
              }}
              transition={{
                duration: blade.animationDuration,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: blade.animationDelay + 1, // Start swaying after growing
              }}
              className="w-full h-full bg-linear-to-t from-green-700 via-green-500 to-green-400 rounded-t-full shadow-sm"
              style={{
                filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.1))',
              }}
            />
          </motion.div>
        ))}
      </div>

      {/* Grass Tips Highlights */}
      <div className="absolute bottom-0 w-full h-full pointer-events-none">
        {grassBlades.filter((_, i) => i % 3 === 0).map((blade, index) => (
          <motion.div
            key={`highlight-${blade.id}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.3, 0.6, 0.3] }}
            transition={{
              duration: 3,
              repeat: Infinity,
              delay: blade.animationDelay + 1.5,
            }}
            className="absolute bottom-0"
            style={{
              left: `${(index * 3 / grassBlades.length) * 100}%`,
              height: `${blade.height * 0.3}px`,
              width: '2px',
              background: 'linear-gradient(to top, transparent, rgba(255,255,255,0.4))',
              transform: `translateY(-${blade.height * 0.7}px)`,
            }}
          />
        ))}
      </div>
    </div>
  )
}
