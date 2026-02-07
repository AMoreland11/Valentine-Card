'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'

export default function Sparkle({ x, y, id }) {
  const [particles] = useState(() =>
    Array.from({ length: 8 }, (_, i) => ({
      id: i,
      angle: (i * 360) / 8,
      distance: 30 + Math.random() * 20,
    }))
  )

  return (
    <div
      className="fixed pointer-events-none z-50"
      style={{ left: x, top: y }}
    >
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          initial={{ scale: 0, opacity: 1 }}
          animate={{
            scale: [0, 1, 0],
            opacity: [1, 1, 0],
            x: Math.cos((particle.angle * Math.PI) / 180) * particle.distance,
            y: Math.sin((particle.angle * Math.PI) / 180) * particle.distance,
          }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="absolute w-2 h-2 bg-yellow-300 rounded-full"
          style={{
            boxShadow: '0 0 10px rgba(255, 215, 0, 0.8)',
          }}
        />
      ))}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: [0, 1.5, 0] }}
        transition={{ duration: 0.6 }}
        className="absolute text-2xl"
        style={{ transform: 'translate(-50%, -50%)' }}
      >
        💜
      </motion.div>
    </div>
  )
}

export function SparkleContainer() {
  const [sparkles, setSparkles] = useState([])

  useEffect(() => {
    const handleClick = (e) => {
      const newSparkle = {
        id: Date.now(),
        x: e.clientX,
        y: e.clientY,
      }
      setSparkles((prev) => [...prev, newSparkle])

      setTimeout(() => {
        setSparkles((prev) => prev.filter((s) => s.id !== newSparkle.id))
      }, 600)
    }

    window.addEventListener('click', handleClick)
    return () => window.removeEventListener('click', handleClick)
  }, [])

  return (
    <AnimatePresence>
      {sparkles.map((sparkle) => (
        <Sparkle key={sparkle.id} x={sparkle.x} y={sparkle.y} id={sparkle.id} />
      ))}
    </AnimatePresence>
  )
}
