'use client'

import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Volume2, VolumeX, Volume1 } from 'lucide-react'

export default function MusicPlayer({ delay = 1, defaultVolume = 0.2 }) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [shouldShow, setShouldShow] = useState(false)
  
  // Initialize volume from localStorage or use default
  const [volume, setVolume] = useState(() => {
    if (typeof window !== 'undefined') {
      const savedVolume = localStorage.getItem('valentine-music-volume')
      return savedVolume ? parseFloat(savedVolume) : defaultVolume
    }
    return defaultVolume
  })
  
  const audioRef = useRef(null)

  // Show music player after delay
  useEffect(() => {
    const timer = setTimeout(() => {
      setShouldShow(true)
    }, delay * 1000)

    return () => clearTimeout(timer)
  }, [delay])

  // Set volume on audio element and save to localStorage
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume
    }
    // Save to localStorage whenever volume changes
    if (typeof window !== 'undefined') {
      localStorage.setItem('valentine-music-volume', volume.toString())
    }
  }, [volume])

  // Auto-play
  useEffect(() => {
    if (shouldShow && audioRef.current) {
      // Set volume 
      audioRef.current.volume = volume
      
      // Small delay for audio
      const playTimer = setTimeout(() => {
        audioRef.current.play()
          .then(() => {
            setIsPlaying(true)
            console.log('Music started playing at', Math.round(volume * 100) + '% volume')
          })
          .catch(err => {
            console.log('Auto-play prevented:', err)
            const handleInteraction = () => {
              if (audioRef.current) {
                audioRef.current.play()
                  .then(() => setIsPlaying(true))
                  .catch(e => console.log('Play failed:', e))
              }
            }
            document.addEventListener('click', handleInteraction, { once: true })
          })
      }, 200)

      return () => clearTimeout(playTimer)
    }
  }, [shouldShow, volume])

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause()
        setIsPlaying(false)
      } else {
        audioRef.current.play()
          .then(() => setIsPlaying(true))
          .catch(err => console.log('Play failed:', err))
      }
    }
  }

  const handleVolumeChange = (e) => {
    const newVolume = parseFloat(e.target.value)
    setVolume(newVolume)
  }

  const getVolumeIcon = () => {
    if (volume === 0) return <VolumeX className="w-5 h-5 md:w-6 md:h-6 text-white" />
    if (volume < 0.5) return <Volume1 className="w-5 h-5 md:w-6 md:h-6 text-white" />
    return <Volume2 className="w-5 h-5 md:w-6 md:h-6 text-white" />
  }

  if (!shouldShow) return null

  return (
    <>
      {/* Audio */}
      <audio 
        ref={audioRef} 
        loop 
        preload="auto"
      >
        <source src="/music.mp3" type="audio/mpeg" />
      </audio>

      <div className="fixed top-8 right-8 z-40 flex flex-col items-end gap-2">
        {/* Volume Slider */}
        {isPlaying && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="bg-white/95 backdrop-blur-sm px-4 py-3 rounded-full shadow-2xl flex items-center gap-3"
          >
            <span className="text-xs font-semibold text-purple-600 whitespace-nowrap min-w-8.75">
              {Math.round(volume * 100)}%
            </span>
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={volume}
              onChange={handleVolumeChange}
              className="w-20 md:w-24 h-2 rounded-lg appearance-none cursor-pointer slider"
              style={{
                background: `linear-gradient(to right, #a855f7 0%, #a855f7 ${volume * 100}%, #e9d5ff ${volume * 100}%, #e9d5ff 100%)`
              }}
            />
          </motion.div>
        )}

        {/* Play/Pause Button */}
        <motion.button
          initial={{ scale: 0, x: 100 }}
          animate={{ scale: 1, x: 0 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={toggleMusic}
          className="bg-linear-to-br from-purple-400 to-pink-500 p-3 md:p-4 rounded-full shadow-2xl relative mr-14 cursor-pointer"
        >
          <motion.div
            animate={isPlaying ? { rotate: 360 } : {}}
            transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          >
            {getVolumeIcon()}
          </motion.div>

          {/* Pulse effect when playing */}
          {isPlaying && (
            <motion.div
              animate={{
                scale: [1, 1.4, 1],
                opacity: [0.5, 0, 0.5],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: 'easeOut',
              }}
              className="absolute inset-0 bg-purple-400 rounded-full -z-10"
            />
          )}
        </motion.button>

        {/* Now Playing Indicator */}
        
      </div>

      {/* Custom slider styles */}
      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          width: 14px;
          height: 14px;
          border-radius: 50%;
          background: #a855f7;
          cursor: pointer;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
          transition: all 0.2s;
        }

        .slider::-moz-range-thumb {
          width: 14px;
          height: 14px;
          border-radius: 50%;
          background: #a855f7;
          cursor: pointer;
          border: none;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
          transition: all 0.2s;
        }

        .slider::-webkit-slider-thumb:hover {
          background: #9333ea;
          transform: scale(1.2);
        }

        .slider::-moz-range-thumb:hover {
          background: #9333ea;
          transform: scale(1.2);
        }

        .slider::-webkit-slider-thumb:active {
          transform: scale(1.3);
        }

        .slider::-moz-range-thumb:active {
          transform: scale(1.3);
        }
      `}</style>
    </>
  )
}
