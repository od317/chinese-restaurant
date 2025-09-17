// components/layout/Footer.tsx
"use client";

import { motion, easeOut } from "framer-motion";
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock, FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: easeOut
      }
    }
  };

  return (
    <footer className="bg-gradient-to-b from-foreground/95 to-foreground text-background relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 -left-20 w-40 h-40 bg-primary/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-secondary/10 rounded-full blur-3xl"></div>
        
        {/* Chinese pattern overlay */}
        <div className="absolute inset-0 opacity-[0.03] bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgdmlld0JveD0iMCAwIDYwIDYwIj48cGF0aCBkPSJNMCAwSDYwVjYwSDBWMFoiIGZpbGw9Im5vbmUiLz48cGF0aCBkPSJNMzAgMTVMMzAgNDVNMTUgMzBMNDUgMzBNMjIgMjJMMzggMzhNMzggMjJMMjIgMzgiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLXdpZHRoPSIyIi8+PC9zdmc+')]"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 lg:px-16 py-16">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Brand Column */}
          <motion.div className="lg:col-span-1" variants={itemVariants}>
            <motion.h3 
              className="text-3xl font-bold text-primary mb-4"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              龍門餐廳
            </motion.h3>
            <p className="text-background/80 mb-6 leading-relaxed">
              Experience authentic Chinese cuisine with generations of tradition. 
              Where every dish tells a story of flavor and heritage.
            </p>
            
            {/* Social Media */}
            <div className="flex space-x-4">
              {[
                { icon: FaFacebookF, color: "hover:text-blue-500" },
                { icon: FaInstagram, color: "hover:text-pink-500" },
                { icon: FaTwitter, color: "hover:text-blue-400" },
                { icon: FaYoutube, color: "hover:text-red-500" }
              ].map((SocialIcon, index) => (
                <motion.a
                  key={index}
                  href="#"
                  className="w-10 h-10 bg-background/10 rounded-full flex items-center justify-center transition-all duration-300 hover:bg-primary backdrop-blur-sm"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <SocialIcon.icon className="w-4 h-4" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div variants={itemVariants}>
            <h4 className="text-xl font-semibold mb-6 text-primary">Contact Info</h4>
            <div className="space-y-4">
              {[
                { icon: FaMapMarkerAlt, text: "123 Dragon Street, Chinatown", detail: "New York, NY 10013" },
                { icon: FaPhone, text: "+1 (555) 123-4567", detail: "Reservations" },
                { icon: FaEnvelope, text: "hello@dragonrestaurant.com", detail: "We reply within 24h" },
                { icon: FaClock, text: "Open Today", detail: "11:00 AM - 10:00 PM" }
              ].map((item, index) => (
                <motion.div 
                  key={index} 
                  className="flex items-start space-x-3 group"
                  whileHover={{ x: 5 }}
                >
                  <div className="w-6 h-6 bg-primary/20 rounded-full flex items-center justify-center mt-1 group-hover:bg-primary transition-colors duration-300">
                    <item.icon className="w-3 h-3 text-primary group-hover:text-background" />
                  </div>
                  <div>
                    <p className="font-medium">{item.text}</p>
                    <p className="text-background/60 text-sm">{item.detail}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={itemVariants}>
            <h4 className="text-xl font-semibold mb-6 text-primary">Quick Links</h4>
            <div className="grid grid-cols-2 gap-4">
              {[
                "About Us", "Our Menu", "Reservations", "Gallery",
                "Testimonials", "Events", "Careers", "Contact"
              ].map((link, index) => (
                <motion.a
                  key={index}
                  href="#"
                  className="text-background/80 hover:text-primary transition-colors duration-300 py-2 group"
                  whileHover={{ x: 5 }}
                >
                  <span className="relative">
                    {link}
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
                  </span>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Newsletter */}
          <motion.div variants={itemVariants}>
            <h4 className="text-xl font-semibold mb-6 text-primary">Stay Updated</h4>
            <p className="text-background/80 mb-4">
              Subscribe to get special offers and event invitations
            </p>
            
            <motion.form 
              className="space-y-4"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <div className="relative">
                <input
                  type="email"
                  placeholder="Your email address"
                  className="w-full bg-background/10 backdrop-blur-sm border border-background/20 rounded-lg px-4 py-3 text-background placeholder-background/60 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300"
                />
              </div>
              
              <motion.button
                type="submit"
                className="w-full bg-primary text-background font-semibold py-3 px-6 rounded-lg transition-all duration-300 hover:bg-secondary transform hover:scale-105 active:scale-95"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Subscribe Now
              </motion.button>
            </motion.form>

            {/* Payment Methods */}
            <div className="mt-6 pt-6 border-t border-background/20">
              <p className="text-background/60 text-sm mb-3">We Accept</p>
              <div className="flex space-x-2">
                {["Visa", "MasterCard", "PayPal", "Apple Pay"].map((method, index) => (
                  <div
                    key={index}
                    className="bg-background/10 backdrop-blur-sm px-3 py-1 rounded text-xs text-background/70 border border-background/20"
                  >
                    {method}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Bottom Bar */}
        <motion.div
          className="border-t border-background/20 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <div className="text-background/60 text-sm">
            © {currentYear} Dragon Chinese Restaurant. All rights reserved.
          </div>
          
          <div className="flex space-x-6 mt-4 md:mt-0">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((item, index) => (
              <a
                key={index}
                href="#"
                className="text-background/60 hover:text-primary text-sm transition-colors duration-300"
              >
                {item}
              </a>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Floating decorative elements */}
      <div className="absolute bottom-4 right-4 opacity-10">
        <div className="text-6xl">🥢</div>
      </div>
      <div className="absolute top-4 left-4 opacity-10">
        <div className="text-4xl">🍜</div>
      </div>
    </footer>
  );
}