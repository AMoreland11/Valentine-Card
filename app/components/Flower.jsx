'use client'

import { motion } from 'framer-motion'
import { useState, useEffect, useRef } from 'react'
import dynamic from 'next/dynamic'

const Lottie = dynamic(() => import('lottie-react'), { ssr: false })

export default function Flower({ position, delay = 0, flowerType = 1, size = 'md' }) {
  const [animationData, setAnimationData] = useState(null)
  const [shouldRender, setShouldRender] = useState(false)
  const lottieRef = useRef(null)

  const sizeClasses = {
    sm: 'w-20 h-20 md:w-24 md:h-24',
    md: 'w-28 h-28 md:w-36 md:h-36',
    lg: 'w-36 h-36 md:w-44 md:h-44',
  }

  //lazing loading to help render
  useEffect(() => {
    const timer = setTimeout(() => {
      setShouldRender(true)
    }, delay * 1000)

    return () => clearTimeout(timer)
  }, [delay])

  useEffect(() => {
    if (!shouldRender) return

    fetch(`/flowers/flower${flowerType}.json`)
      .then(response => response.json())
      .then(data => setAnimationData(data))
      .catch(error => {
        console.error('Error loading flower animation:', error)
        if (flowerType !== 1) {
          fetch('/flowers/flower1.json')
            .then(response => response.json())
            .then(data => setAnimationData(data))
        }
      })
  }, [flowerType, shouldRender])

  // stops animation loop
  const handleAnimationComplete = () => {
    if (lottieRef.current) {
      lottieRef.current.goToAndStop(lottieRef.current.getDuration(true) - 1, true)
    }
  }

  if (!shouldRender) return null

  return (
    <div className={`fixed bottom-24 ${position} pointer-events-none z-20`}>
      {/* Grow animation wrapper - only animates once */}
      <motion.div
        initial={{ scale: 0, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{
          duration: 1,
          delay: 0.2,
          ease: 'easeOut',
          type: 'spring',
          bounce: 0.4,
        }}
      >
        {/* Sway animation wrapper - loops forever */}
        <motion.div
          animate={{
            y: [0, -8, 0],
            rotate: [0, 2, 0, -2, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 1.2,
          }}
          className={`${sizeClasses[size]} drop-shadow-lg`}
        >
          {/* Lottie Flower Animation */}
          {animationData ? (
            <Lottie
              lottieRef={lottieRef}
              animationData={animationData}
              loop={false}
              autoplay={true}
              onComplete={handleAnimationComplete}
              className="w-full h-full"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-4xl">
              🌸
            </div>
          )}
        </motion.div>
      </motion.div>
    </div>
  )
}
