// components/sections/Hero.tsx
"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState, useRef, useEffect, useCallback } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const images = ["hero.png", "hero2.png", "hero2.png", "hero2.png"];

const Hero = () => {
  const [angle, setAngle] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const animationTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const autoScrollTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Clear timeouts on component unmount
  useEffect(() => {
    return () => {
      if (animationTimeoutRef.current) {
        clearTimeout(animationTimeoutRef.current);
      }
      if (autoScrollTimeoutRef.current) {
        clearTimeout(autoScrollTimeoutRef.current);
      }
    };
  }, []);

  // Get radius based on screen size
  const getRadius = () => {
    if (typeof window === "undefined") return 200;

    const width = window.innerWidth;
    if (width >= 1280) return 300; // xl screens
    if (width >= 1024) return 280; // lg screens
    if (width >= 768) return 200; // md screens
    return 160; // mobile screens
  };

  // Reset auto-scroll timer
  const resetAutoScroll = () => {
    if (autoScrollTimeoutRef.current) {
      clearTimeout(autoScrollTimeoutRef.current);
      clearInterval(autoScrollTimeoutRef.current);
    }

    // Restart auto-scroll after a delay
    autoScrollTimeoutRef.current = setTimeout(() => {
      const autoScroll = () => {
        if (!isAnimating) {
          rotatePlates("next");
        }
      };
      autoScrollTimeoutRef.current = setInterval(autoScroll, 4000);
    }, 10000); // Wait 10 seconds after user interaction
  };

  // Move plates by 90 degrees with animation control
  const rotatePlates = useCallback(
    (direction: "next" | "prev") => {
      if (isAnimating) return;

      setIsAnimating(true);
      setAngle((prev) => (direction === "next" ? prev - 90 : prev + 90) % 360);

      // Allow animation to complete before allowing another interaction
      if (animationTimeoutRef.current) {
        clearTimeout(animationTimeoutRef.current);
      }
      animationTimeoutRef.current = setTimeout(() => {
        setIsAnimating(false);
      }, 500);
    },
    [isAnimating]
  );

  const nextSlide = () => {
    rotatePlates("next");
    resetAutoScroll();
  };

  const prevSlide = () => {
    rotatePlates("prev");
    resetAutoScroll();
  };

  // Calculate position on circle circumference for each plate
  const calculatePosition = (plateIndex: number) => {
    const radius = getRadius();
    // Each plate is 90 degrees apart (360/4 = 90)
    const plateAngle = (angle + plateIndex * 90) % 360;
    const rad = (plateAngle * Math.PI) / 180; // Convert to radians
    const x = radius * Math.cos(rad);
    const y = radius * Math.sin(rad);

    // Calculate scale based on position (left side should be larger)
    // The left side is around 180 degrees
    const angleDiff = Math.abs((plateAngle - 180 + 360) % 360);
    const scale = angleDiff < 45 ? 1.5 : 0.9;

    // Calculate z-index based on position
    const zIndex = angleDiff < 45 ? 30 : 20;

    return { x, y, scale, zIndex };
  };

  // Auto-scroll functionality
  useEffect(() => {
    const autoScroll = () => {
      if (!isAnimating) {
        rotatePlates("next");
      }
    };

    // Set up auto-scroll interval (every 4 seconds)
    autoScrollTimeoutRef.current = setTimeout(() => {
      autoScroll();
      // Restart the auto-scroll timer
      if (autoScrollTimeoutRef.current) {
        clearTimeout(autoScrollTimeoutRef.current);
      }
      autoScrollTimeoutRef.current = setInterval(autoScroll, 3000);
    }, 3000);

    return () => {
      if (autoScrollTimeoutRef.current) {
        clearTimeout(autoScrollTimeoutRef.current);
      }
    };
  }, [isAnimating, rotatePlates]);

  return (
    <section className="min-h-screen flex flex-col md:flex-row items-center justify-between overflow-hidden">
      {/* Text Content */}
      <div className="md:w-1/2 space-y-6 text-center md:text-left px-4 md:px-8 lg:px-16 py-12">
        <motion.h1
          className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Authentic Chinese Cuisine
        </motion.h1>
        <motion.p
          className="text-lg md:text-xl text-foreground"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          Experience the rich flavors and traditions of China with our carefully
          crafted dishes made from the finest ingredients.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <button className="bg-primary hover:bg-secondary text-white font-bold py-3 px-6 rounded-full transition-colors duration-300">
            View Menu
          </button>
        </motion.div>
      </div>

      {/* Circular Spinner with 4 Plates */}
      <div className="md:w-1/2 relative h-96 md:h-[600px] flex items-center justify-center mt-10 md:mt-0 overflow-visible translate-x-[50%]">
        {/* Animated Gradient Background */}
        <motion.div
          className="absolute w-full h-full top-0 left-0 scale-[1.5] rounded-full"
          animate={{
            background: [
              "radial-gradient(circle, var(--primary) 0%, var(--secondary) 50%, transparent 70%)",
            ],
            rotate: [0, 180, 360],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{
            opacity: 0.3,
            filter: "blur(20px)",
          }}
        />

        {/* Additional pulsing layer */}
        <motion.div
          className="absolute w-full h-full top-0 left-0 scale-[1.8] rounded-full"
          animate={{
            opacity: [0.1, 0.2, 0.1],
            scale: [1.8, 2, 1.8],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{
            background:
              "radial-gradient(circle, var(--highlights) 0%, transparent 70%)",
          }}
        />

        <div className="relative w-96 h-96 md:w-[500px] md:h-[500px]">
          {/* Circle path (visual guide) - Only show the right half */}
          <div className="absolute inset-0 flex items-center justify-center -z-10 overflow-hidden">
            <div
              className="w-80 h-80 md:w-96 md:h-96 rounded-full border-2 border-dashed border-highlights opacity-30 
              translate-x-1/2"
            ></div>
          </div>

          {/* Four Plates with equal spacing */}
          {[0, 1, 2, 3].map((plateIndex) => {
            const position = calculatePosition(plateIndex);

            return (
              <motion.div
                key={plateIndex}
                className="absolute w-64 h-64  md:w-64 md:h-64 lg:w-96 lg:h-96"
                animate={{
                  x: position.x,
                  y: position.y,
                  scale: position.scale,
                }}
                transition={{
                  type: "spring",
                  stiffness: 100,
                  damping: 15,
                }}
                style={{
                  left: "50%",
                  top: "50%",
                  translateX: "-50%",
                  translateY: "-50%",
                  zIndex: position.zIndex,
                }}
              >
                <Image
                  src={`/images/${images[plateIndex]}`}
                  alt="Chinese cuisine"
                  fill
                  className="object-contain drop-shadow-lg hover:scale-[1.1] origin-center duration-200"
                />
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Navigation buttons */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-4">
        <button
          className={`p-3 rounded-full text-white transition-colors ${
            isAnimating
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-primary hover:bg-secondary"
          }`}
          onClick={prevSlide}
          disabled={isAnimating}
          aria-label="Previous dish"
        >
          <FaChevronLeft size={20} />
        </button>
        <button
          className={`p-3 rounded-full text-white transition-colors ${
            isAnimating
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-primary hover:bg-secondary"
          }`}
          onClick={nextSlide}
          disabled={isAnimating}
          aria-label="Next dish"
        >
          <FaChevronRight size={20} />
        </button>
      </div>
    </section>
  );
};

export default Hero;
