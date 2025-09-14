// components/sections/FeaturedDishes.tsx
"use client";

import { motion, easeOut, easeInOut } from "framer-motion";
import Image from "next/image";

const FeaturedDishes = () => {
  const dishes = [
    {
      id: 1,
      name: "Peking Duck",
      description:
        "Crispy duck served with thin pancakes, spring onions, and hoisin sauce",
      price: "$28.99",
      image: "/images/hero.png",
    },
    {
      id: 2,
      name: "Kung Pao Chicken",
      description:
        "Spicy stir-fried chicken with peanuts, vegetables, and chili peppers",
      price: "$16.99",
      image: "/images/hero.png",
    },
    {
      id: 3,
      name: "Dim Sum Platter",
      description: "Assorted steamed and fried dumplings with various fillings",
      price: "$22.99",
      image: "/images/hero.png",
    },
    {
      id: 4,
      name: "Sweet and Sour Pork",
      description: "Crispy pork tossed in our signature sweet and sour sauce",
      price: "$18.99",
      image: "/images/hero.png",
    },
    {
      id: 5,
      name: "Mapo Tofu",
      description: "Soft tofu in spicy chili and bean sauce with minced meat",
      price: "$15.99",
      image: "/images/hero.png",
    },
    {
      id: 6,
      name: "Dragon Roll",
      description: "Special sushi roll with eel, avocado, and cucumber",
      price: "$24.99",
      image: "/images/hero.png",
    },
  ];

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: easeOut,
      },
    },
  };

  const imageVariants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: easeOut,
      },
    },
    hover: {
      scale: 1.01,
      transition: {
        duration: 0.3,
        ease: easeInOut,
      },
    },
  };

  const contentVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: easeOut,
      },
    },
  };

  return (
    <section
      id="featured-dishes"
      className="py-20 px-4 md:px-8 lg:px-16 bg-background overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.h2
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary mb-4"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Signature Delights
          </motion.h2>
          <motion.p
            className="text-xl text-foreground max-w-3xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            Discover our most beloved dishes, crafted with passion and
            traditional techniques
          </motion.p>
        </motion.div>

        {/* Dishes Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {dishes.map((dish) => (
            <motion.div
              key={dish.id}
              className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500"
              variants={itemVariants}
              whileHover={{ y: -10 }}
            >
              {/* Image Container */}
              <motion.div
                className="relative h-64 overflow-hidden"
                variants={imageVariants}
                whileHover="hover"
              >
                <Image
                  src={dish.image}
                  alt={dish.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Price Badge */}
                <motion.div
                  className="absolute top-4 right-4 bg-primary text-white px-4 py-2 rounded-full font-bold"
                  initial={{ scale: 0, rotate: -180 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  viewport={{ once: true }}
                >
                  {dish.price}
                </motion.div>
              </motion.div>

              {/* Content */}
              <motion.div className="p-6" variants={contentVariants}>
                <h3 className="text-2xl font-bold text-primary mb-3 group-hover:text-secondary transition-colors duration-300">
                  {dish.name}
                </h3>
                <p className="text-foreground text-lg leading-relaxed mb-4">
                  {dish.description}
                </p>

                {/* Order Button */}
                <motion.button
                  className="w-full bg-primary text-white py-3 px-6 rounded-full font-semibold hover:bg-secondary transition-colors duration-300 transform hover:scale-105"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Add to Order
                </motion.button>
              </motion.div>

              {/* Decorative Elements */}
              <div className="absolute top-0 left-0 w-2 h-full bg-primary opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute bottom-0 right-0 w-full h-1 bg-gradient-to-r from-primary to-secondary transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
            </motion.div>
          ))}
        </motion.div>

        {/* View More Button */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
        >
          <motion.button
            className="bg-primary text-white px-12 py-4 rounded-full text-lg font-semibold hover:bg-secondary transition-colors duration-300 relative overflow-hidden group"
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="relative z-10">View Full Menu</span>
            <div className="absolute inset-0 bg-secondary transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedDishes;
