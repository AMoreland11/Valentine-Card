"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { X, Heart } from "lucide-react";

export default function LoveLetter({ delay = 7 }) {
  const [isOpen, setIsOpen] = useState(false);
  const [shouldShow, setShouldShow] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShouldShow(true);
    }, delay * 1000);

    return () => clearTimeout(timer);
  }, [delay]);

  if (!shouldShow) return null;

  return (
    <>
      {/* Floating Letter Button */}
      <motion.div className="fixed bottom-8 right-8 z-40">
        {/* Pulse Rings */}
        <motion.div
          animate={{
            scale: [1, 1.6, 1],
            opacity: [0.6, 0, 0.6],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeOut",
          }}
          className="absolute inset-0 bg-red-400 rounded-full blur-sm pointer-events-none"
          style={{ width: "64px", height: "64px" }}
        />

        <motion.div
          animate={{
            scale: [1, 1.4, 1],
            opacity: [0.4, 0, 0.4],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeOut",
            delay: 0.3,
          }}
          className="absolute inset-0 bg-pink-400 rounded-full blur-sm pointer-events-none"
          style={{ width: "64px", height: "64px" }}
        />

        {/* Button */}
        <motion.button
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsOpen(true)}
          className="relative bg-linear-to-br from-red-400 to-pink-500 p-4 rounded-full shadow-2xl cursor-pointer"
          style={{ width: "64px", height: "64px" }}
        >
          <motion.div
            animate={{
              rotate: [0, -15, 15, -15, 15, 0],
              y: [0, -3, 0],
            }}
            transition={{
              duration: 0.8,
              repeat: Infinity,
              repeatDelay: 2,
              ease: "easeInOut",
            }}
            className="relative z-10 flex items-center justify-center"
          >
            <Heart className="w-8 h-8 text-white fill-white drop-shadow-lg" />
          </motion.div>
        </motion.button>
      </motion.div>

      {/* Modal Portal */}
      {isOpen && (
        <div className="fixed inset-0 z-100 flex items-center justify-center p-4">
          {/* Backdrop - Single solid layer */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            onClick={() => setIsOpen(false)}
            className="absolute inset-0 bg-black/70"
            style={{
              WebkitBackfaceVisibility: "hidden",
              backfaceVisibility: "hidden",
            }}
          />

          {/* Letter Card */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="relative bg-linear-to-br from-pink-50 to-red-50 rounded-2xl shadow-2xl max-w-lg w-full p-8 border-4 border-red-200 z-10"
            style={{
              WebkitBackfaceVisibility: "hidden",
              backfaceVisibility: "hidden",
              transform: "translateZ(0)",
            }}
          >
            {/* Close Button */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute -top-4 -right-4 p-3 bg-red-500 hover:bg-red-600 active:bg-red-700 rounded-full transition-colors shadow-xl z-20"
              aria-label="Close"
            >
              <X className="w-7 h-7 text-white cursor-pointer" strokeWidth={3} />
            </button>

            {/* Letter Content */}
            <div className="text-center">
              <div className="text-6xl mb-4">💌</div>

              <h2 className="text-3xl font-bold text-red-600 mb-4">
                To My Love
              </h2>

              <div className="text-gray-700 space-y-4 text-left">
                <p className="leading-relaxed">
                  Happy Valentine&apos;s day my love. I am terrible at getting
                  gifts but I still wanted to show you how much you mean to me.
                  I created this little website and I hope you love it. You mean
                  the world to me and I appreciate everything about you. I love
                  you and Millie. I look forward to many more Valentine&apos;s
                  day to celebrate and spend time with you.
                </p>
                <p className="leading-relaxed">
                  I just want to say, thank you for being my partner, my best
                  friend, and my everything. I&apos;m so lucky to experience
                  every laugh, every adventure, and every quiet moment with you.
                </p>
                <p className="leading-relaxed font-semibold text-red-600">
                  I love you so so so so so much. Mwah.
                </p>
              </div>

              <div className="mt-6 text-right text-gray-600 italic">
                Forever yours,
                <br />
                <span className="text-red-500 font-semibold">
                  Aaron 
                </span>
              </div>
            </div>

            {/* Decorative Hearts */}
            <div className="absolute -top-2 -left-2 text-2xl select-none">
              ❤️
            </div>
            <div className="absolute -top-2 -right-2 text-2xl select-none">
              💕
            </div>
            <div className="absolute -bottom-2 -left-2 text-2xl select-none">
              💖
            </div>
            <div className="absolute -bottom-2 -right-2 text-2xl select-none">
              💗
            </div>
          </motion.div>
        </div>
      )}
    </>
  );
}
