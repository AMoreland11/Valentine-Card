'use client'

import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'

export default function HeartButton({ onClick }) {
  return (
    <div className="flex flex-col items-center gap-8 ">
      <motion.button
        onClick={onClick}
        className="relative group "
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute inset-0 bg-red-300 rounded-full blur-xl opacity-50"
        />
        
        <motion.div
          className="relative bg-linear-to-br from-red-400 to-pink-500 p-8 rounded-full shadow-2xl cursor-pointer"
          whileHover={{
            boxShadow: '0 20px 60px rgba(239, 68, 68, 0.5)',
          }}
        >
          <Heart
            className="w-24 h-24 text-white fill-white"
            strokeWidth={2}
          />
        </motion.div>
      </motion.button>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="text-red-600 font-semibold text-xl whitespace-nowrap"
      >
        Click me! 💝
      </motion.p>
    </div>
  )
}
