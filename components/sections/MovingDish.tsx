// components/sections/MovingDish.tsx
"use client";

import { motion, easeOut, easeInOut } from "framer-motion";
import Image from "next/image";

const MovingDish = () => {
  // Animation variants
  const stickVariants = {
    initial: {
      opacity: 0,
      x: -100,
      rotate: -5,
    },
    animate: {
      opacity: 1,
      x: 0,
      rotate: 0,
      transition: {
        duration: 1.2,
        ease: easeOut,
      },
    },
    hover: {
      rotate: 2,
      transition: { duration: 0.3 },
    },
  };

  const plateVariants = {
    initial: {
      scale: 0.8,
      opacity: 0,
      y: 50,
    },
    animate: {
      scale: 1,
      opacity: 1,
      y: 0,
      transition: {
        duration: 1,
        ease: easeOut,
        delay: 0.3,
      },
    },
    hover: {
      scale: 1.05,
      rotate: 3,
      transition: { duration: 0.4 },
    },
  };

  const sideDishVariants = {
    initial: {
      opacity: 0,
      x: 50,
      scale: 0.8,
    },
    animate: (index: number) => ({
      opacity: 1,
      x: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        delay: index * 0.2 + 0.6,
        ease: easeOut,
      },
    }),
    hover: {
      y: -10,
      transition: { duration: 0.3 },
    },
  };

  const spoonVariants = {
    initial: {
      opacity: 0,
      y: 30,
      rotate: -15,
    },
    animate: {
      opacity: 1,
      y: 0,
      rotate: 0,
      transition: {
        duration: 1,
        delay: 1,
        ease: easeOut,
      },
    },
    hover: {
      rotate: -5,
      transition: { duration: 0.3 },
    },
  };

  const textVariants = {
    initial: { opacity: 0, y: 30 },
    animate: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        delay: 1.5,
        ease: easeOut,
      },
    },
  };

  return (
    <section className="relative py-20 px-4 md:px-8 lg:px-16 bg-gradient-to-br from-highlights/20 to-primary/10 overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-10 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-secondary/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary mb-4">
            Traditional Preparation
          </h2>
          <p className="text-xl text-foreground max-w-3xl mx-auto">
            Experience the art of authentic Chinese cuisine with our carefully
            crafted dishes
          </p>
        </motion.div>

        <div className="flex flex-col items-center justify-center w-full">
          {/* Main Content */}
          <div className="flex flex-col md:flex-row items-center justify-center w-full max-w-6xl gap-8 md:gap-16">
            {/* Left Side - Text Content */}
            <motion.div
              className="md:w-1/2 text-center md:text-left"
              variants={textVariants}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
            >
              <h3 className="text-3xl md:text-4xl font-bold text-primary mb-6">
                Masterful Craftsmanship
              </h3>
              <p className="text-lg text-foreground mb-6 leading-relaxed">
                Each dish is prepared with precision and care, using traditional
                techniques passed down through generations. Our chefs combine
                fresh ingredients with time-honored methods to create
                unforgettable flavors.
              </p>
              <div className="space-y-4">
                <div className="flex items-center justify-center md:justify-start">
                  <div className="w-3 h-3 bg-primary rounded-full mr-3"></div>
                  <span className="text-foreground">
                    Handcrafted with precision
                  </span>
                </div>
                <div className="flex items-center justify-center md:justify-start">
                  <div className="w-3 h-3 bg-primary rounded-full mr-3"></div>
                  <span className="text-foreground">
                    Fresh, locally sourced ingredients
                  </span>
                </div>
                <div className="flex items-center justify-center md:justify-start">
                  <div className="w-3 h-3 bg-primary rounded-full mr-3"></div>
                  <span className="text-foreground">
                    Traditional cooking methods
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Right Side - Visual Elements */}
            <div className="md:w-1/2 relative">
              {/* Sticks - Increased size */}
              <div className="w-full max-w-md pb-5 relative flex items-center justify-center">
                <motion.div
                  variants={stickVariants}
                  initial="initial"
                  whileInView="animate"
                  whileHover="hover"
                  viewport={{ once: true }}
                  className="absolute w-[75%] pb-[2.5%]" // Increased from 60% to 70%
                >
                  <Image
                    alt="stick1"
                    fill
                    src="/images/moving-dish/stick.png"
                    className="object-cover"
                  />
                </motion.div>
                <motion.div
                  variants={stickVariants}
                  initial="initial"
                  whileInView="animate"
                  whileHover="hover"
                  viewport={{ once: true }}
                  className="absolute w-[75%] pb-[2.5%]" // Increased from 60% to 70%
                >
                  <Image
                    alt="stick2"
                    fill
                    src="/images/moving-dish/stick.png"
                    className="object-cover -translate-y-3"
                  />
                </motion.div>
              </div>

              <div className="flex flex-row items-end justify-center">
                {/* Plate - Increased size */}
                <motion.div
                  className="relative w-56 h-56 md:w-64 md:h-64" // Increased from w-48/h-48 to w-56/h-56 and md:w-56/md:h-56 to md:w-64/md:h-64
                  variants={plateVariants}
                  initial="initial"
                  whileInView="animate"
                  whileHover="hover"
                  viewport={{ once: true }}
                >
                  <Image
                    alt="plate"
                    fill
                    src="/images/moving-dish/plate.png"
                    className="object-contain"
                  />
                </motion.div>

                {/* Side Dishes - Increased size */}
                <motion.div
                  className="flex flex-col items-center justify-center ml-6 md:ml-10" // Increased margin
                  variants={sideDishVariants}
                  initial="initial"
                  whileInView="animate"
                  viewport={{ once: true }}
                >
                  <motion.div
                    className="relative w-24 h-24 md:w-28 md:h-28 mb-5" // Increased from w-20/h-20 to w-24/h-24 and md:w-24/md:h-24 to md:w-28/md:h-28
                    variants={sideDishVariants}
                    custom={0}
                    whileHover="hover"
                  >
                    <Image
                      alt="side1"
                      fill
                      src="/images/moving-dish/side1.png"
                      className="object-contain"
                    />
                  </motion.div>
                  <motion.div
                    className="relative w-24 h-24 md:w-28 md:h-28" // Increased from w-20/h-20 to w-24/h-24 and md:w-24/md:h-24 to md:w-28/md:h-28
                    variants={sideDishVariants}
                    custom={1}
                    whileHover="hover"
                  >
                    <Image
                      alt="side2"
                      fill
                      src="/images/moving-dish/side2.png"
                      className="object-contain"
                    />
                  </motion.div>
                </motion.div>
              </div>

              {/* Spoon - Increased size */}
              <motion.div
                className="relative w-28 h-28 md:w-32 md:h-32 mx-auto mt-8 translate-y-[-30%]" // Increased from w-24/h-24 to w-28/h-28 and md:w-28/md:h-28 to md:w-32/md:h-32
                variants={spoonVariants}
                initial="initial"
                whileInView="animate"
                whileHover="hover"
                viewport={{ once: true }}
              >
                <Image
                  alt="spoon"
                  fill
                  src="/images/moving-dish/spoon.png"
                  className="object-contain"
                />
              </motion.div>
            </div>
          </div>
        </div>

        {/* Decorative Elements */}
        <motion.div
          className="absolute left-10 bottom-10 w-20 h-20 bg-primary/10 rounded-full"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.5, 0.8, 0.5],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: easeInOut,
          }}
        />
        <motion.div
          className="absolute right-20 top-20 w-16 h-16 bg-secondary/10 rounded-full"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: easeInOut,
            delay: 1,
          }}
        />
      </div>
    </section>
  );
};

export default MovingDish;
