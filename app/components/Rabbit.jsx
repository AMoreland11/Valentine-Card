'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import dynamic from 'next/dynamic'

const Lottie = dynamic(() => import('lottie-react'), { ssr: false })

export default function Rabbit({ position, delay = 0, size = 'md' }) {
  const [animationData, setAnimationData] = useState(null)
  const [shouldRender, setShouldRender] = useState(false)

  const sizeClasses = {
    sm: 'w-16 h-16 md:w-20 md:h-20',
    md: 'w-24 h-24 md:w-28 md:h-28',
    lg: 'w-28 h-28 md:w-36 md:h-36',
  }

  // Lazy load - only render after delay
  useEffect(() => {
    const timer = setTimeout(() => {
      setShouldRender(true)
    }, delay * 1000)

    return () => clearTimeout(timer)
  }, [delay])

  useEffect(() => {
    if (!shouldRender) return

    fetch('/bunny.json')
      .then(response => response.json())
      .then(data => setAnimationData(data))
      .catch(error => console.error('Error loading bunny animation:', error))
  }, [shouldRender])

  if (!shouldRender) return null

  return (
    <div className={`fixed bottom-24 ${position} pointer-events-none z-30`}>
      {/* Pop-in animation wrapper - only animates once */}
      <motion.div
        initial={{ opacity: 0, scale: 0.5, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ 
          delay: 0.2, 
          duration: 0.6,
          type: 'spring',
          bounce: 0.5,
        }}
      >
        {/* Gentle bounce animation wrapper - loops forever */}
        <motion.div
          animate={{
            y: [0, -8, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 0.8,
          }}
          className={`relative ${sizeClasses[size]}`}
        >
          {/* Shadow */}
          <motion.div
            animate={{
              scale: [1, 0.9, 1],
              opacity: [0.3, 0.2, 0.3],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 0.8,
            }}
            className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-16 h-4 bg-black/20 rounded-full blur-sm"
          />

          {/* Lottie Bunny Animation */}
          {animationData ? (
            <Lottie
              animationData={animationData}
              loop={true}
              className="w-full h-full drop-shadow-lg"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-4xl">
              🐰
            </div>
          )}
        </motion.div>
      </motion.div>
    </div>
  )
}
