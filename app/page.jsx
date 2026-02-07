"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import HeartButton from "./components/HeartButton";
import ImageCarousel from "./components/ImageCarousel";
import Grass from "./components/Grass";
import Flower from "./components/Flower";
import Rabbit from "./components/Rabbit";
import FloatingHearts from "./components/FloatingHearts";
import { SparkleContainer } from "./components/Sparkle";
import LoveLetter from "./components/LoveLetter";
import MusicPlayer from "./components/MusicPlayer";
import Confetti from "./components/Confetti";

export default function ValentineCard() {
  const [showContent, setShowContent] = useState(false);

  const handleHeartClick = () => {
    if (showContent) return; // Prevent multiple clicks
    setShowContent(true);
  };

  return (
    <main className="min-h-screen h-screen w-full overflow-x-hidden overflow-y-auto bg-linear-to-b from-pink-100 via-red-50 to-pink-200 relative">
      {!showContent ? (
        <div className="absolute inset-0 flex items-center justify-center z-50 ">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, type: "spring" }}
          >
            <HeartButton onClick={handleHeartClick} />
          </motion.div>
        </div>
      ) : (
        <div className="w-full min-h-screen relative">
          {/* Sparkles on Click */}
          <SparkleContainer />

          {/* Confetti Burst */}
          <Confetti delay={0.2} />

          {/* Music Player */}
          <MusicPlayer delay={0.5} defaultVolume={0.1} />

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="w-full min-h-screen flex flex-col items-center justify-center relative pb-48 pt-20"
          >
            <motion.h1
              initial={{ y: -50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="text-4xl md:text-6xl font-bold text-red-600 mb-8 text-center px-4 drop-shadow-lg"
            >
              Happy Valentine&apos;s Day! 💕
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 1 }}
              className="text-xl md:text-2xl text-red-500 font-semibold text-center px-4 mb-8 drop-shadow"
            >
              I am yours. No refunds. Sorryyyyy ❤️
            </motion.p>

            {/* Image Carousel */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="z-20 mb-16"
            >
              <ImageCarousel />
            </motion.div>

            {/* Grass*/}
            <Grass delay={0.8} />

            {/* Bunnies */}
            <Rabbit position="left-[5%]" delay={2.2} size="sm" />
            <Rabbit position="left-[22%]" delay={2.4} size="md" />
            <Rabbit position="left-[42%]" delay={2.6} size="sm" />
            <Rabbit position="left-[48%]" delay={2.8} size="lg" />
            <Rabbit position="right-[42%]" delay={3.0} size="md" />
            <Rabbit position="right-[22%]" delay={3.2} size="sm" />
            <Rabbit position="right-[5%]" delay={3.4} size="md" />

            {/* Flowers */}
            <Flower position="left-[8%]" delay={4.2} flowerType={1} size="md" />
            <Flower
              position="left-[18%]"
              delay={4.45}
              flowerType={2}
              size="lg"
            />
            <Flower
              position="left-[28%]"
              delay={4.7}
              flowerType={3}
              size="sm"
            />
            <Flower
              position="left-[38%]"
              delay={4.95}
              flowerType={4}
              size="md"
            />
            <Flower
              position="right-[38%]"
              delay={5.2}
              flowerType={5}
              size="lg"
            />
            <Flower
              position="right-[28%]"
              delay={5.45}
              flowerType={1}
              size="sm"
            />
            <Flower
              position="right-[18%]"
              delay={5.7}
              flowerType={2}
              size="md"
            />
            <Flower
              position="right-[8%]"
              delay={5.95}
              flowerType={3}
              size="lg"
            />
          </motion.div>

          {/* Floating Hearts */}
          <FloatingHearts delay={7} />

          {/* Love Letter Button */}
          <LoveLetter className='cursor-pointer'delay={8} />
        </div>
      )}
    </main>
  );
}
