'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import Image from 'next/image'

export default function ImageCarousel() {
  // Replace these with your actual image paths
  const images = [
    '/images/selfie14.jpg',
    '/images/selfie13.jpg',
    '/images/selfie12.jpg',
    '/images/selfie11.jpg',
    '/images/selfie10.jpg',
    '/images/selfie9.jpg',
    '/images/selfie8.jpg',
    '/images/selfie7.jpg',
    '/images/selfie6.jpg',
    '/images/selfie5.jpg',
    '/images/selfie4.jpg',
    '/images/selfie3.jpg',
    '/images/selfie2.jpg',
    '/images/selfie1.jpg',
    '/images/millie.jpg',
    '/images/little italy.jpg',
  ]

  const [currentIndex, setCurrentIndex] = useState(0)

  const nextImage = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % images.length)
  }, [images.length])

  const prevImage = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length)
  }, [images.length])

  // Auto-advance every 4 seconds
  useEffect(() => {
    const timer = setInterval(nextImage, 4000)
    return () => clearInterval(timer)
  }, [nextImage])

  return (
    <div className="relative w-75 h-100 md:w-100 md:h-125 bg-white rounded-2xl shadow-2xl overflow-hidden border-8 border-white">
      {/* Image Container */}
      <div className="relative w-full h-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0 w-full h-full"
          >
           
            <Image
              width={540}
              height={280}
              src={images[currentIndex]}
              alt={`Memory ${currentIndex + 1}`}
              className="w-full h-full object-cover"
            />
          </motion.div>
        </AnimatePresence>

        {/* Navigation Buttons */}
        <button
          onClick={prevImage}
          className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-lg transition-all z-10 cursor-pointer"
          aria-label="Previous image"
        >
          <ChevronLeft className="w-6 h-6 text-red-500" />
        </button>

        <button
          onClick={nextImage}
          className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-lg transition-all z-10 cursor-pointer"
          aria-label="Next image"
        >
          <ChevronRight className="w-6 h-6 text-red-500" />
        </button>

        {/* Dots Indicator */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                index === currentIndex
                  ? 'bg-red-500 w-6'
                  : 'bg-white/60 hover:bg-white'
              }`}
              aria-label={`Go to image ${index + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Decorative Hearts */}
      <motion.div
        animate={{
          y: [0, -10, 0],
          rotate: [0, 5, 0],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute -top-4 -right-4 text-4xl"
      >
        ❤️
      </motion.div>

      <motion.div
        animate={{
          y: [0, -10, 0],
          rotate: [0, -5, 0],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 0.5,
        }}
        className="absolute -bottom-4 -left-4 text-4xl"
      >
        💕
      </motion.div>
    </div>
  )
}
