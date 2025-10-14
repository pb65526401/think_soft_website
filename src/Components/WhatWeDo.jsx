// src/components/WhatWeDo.jsx
import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Import all 6 slider images
import slider1 from "../assets/slider1.png";
import slider2 from "../assets/slider2.png";
import slider3 from "../assets/slider3.png";
import slider4 from "../assets/slider4.png";
import slider5 from "../assets/slider5.png";
import slider6 from "../assets/slider6.png";

const images = [
  { src: slider1, title: "Web Development" },
  { src: slider2, title: "Mobile Apps" },
  { src: slider3, title: "UI/UX Design" },
  { src: slider4, title: "Digital Marketing" },
  { src: slider5, title: "Cloud Solutions" },
  { src: slider6, title: "Data Analytics" }
];

const WhatWeDo = () => {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isMobile, setIsMobile] = useState(false);
  const timeoutRef = useRef(null);

  // Check if mobile/tablet
  useEffect(() => {
    const checkDevice = () => {
      setIsMobile(window.innerWidth < 1024); // lg breakpoint
    };

    checkDevice();
    window.addEventListener('resize', checkDevice);
    return () => window.removeEventListener('resize', checkDevice);
  }, []);

  const nextSlide = () => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % images.length);
  };

  const prevSlide = () => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + images.length) % images.length);
  };

  // Auto-slide every 4 seconds for mobile
  useEffect(() => {
    if (isMobile) {
      timeoutRef.current = setInterval(nextSlide, 3000);
      return () => clearInterval(timeoutRef.current);
    }
  }, [isMobile]);

  // Handle drag/swipe end for mobile
  const handleDragEnd = (e, { offset, velocity }) => {
    if (isMobile) {
      if (offset.x > 100 || velocity.x > 500) {
        clearInterval(timeoutRef.current);
        prevSlide();
      } else if (offset.x < -100 || velocity.x < -500) {
        clearInterval(timeoutRef.current);
        nextSlide();
      }
    }
  };

  // Desktop Grid View
  const DesktopGrid = () => (
    <div className="hidden lg:grid grid-cols-4 gap-6 w-full max-w-7xl">
      {images.map((image, index) => (
        <motion.a
          key={index}
          href={image.link}
          target="_blank"
          rel="noopener noreferrer"
          className="block group"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1, duration: 0.6 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg bg-gradient-to-br from-gray-100 to-gray-200">
            <motion.img
              src={image.src}
              alt={image.title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
            
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-end">
              <div className="w-full p-4 bg-gradient-to-t from-black/80 to-transparent">
                <h3 className="text-white font-semibold text-lg">
                  {image.title}
                </h3>
                <p className="text-gray-300 text-sm mt-1">
                  Learn more →
                </p>
              </div>
            </div>

            <motion.div
              className="absolute top-0 left-[-75%] w-[50%] h-full bg-gradient-to-r from-transparent via-white/40 to-transparent pointer-events-none"
              initial={{ left: "-75%" }}
              whileHover={{
                left: "125%",
                transition: { duration: 0.8, ease: "easeInOut" }
              }}
            />
          </div>
        </motion.a>
      ))}
    </div>
  );

  // Mobile Slider View
  const MobileSlider = () => (
    <div className="lg:hidden relative w-full max-w-5xl aspect-[16/9] rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={current}
          className="absolute w-full h-full"
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.5}
          onDragEnd={handleDragEnd}
          initial={{ opacity: 0, x: direction > 0 ? 150 : -150, scale: 1.1 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: direction > 0 ? -150 : 150, scale: 0.95 }}
          transition={{
            duration: 0.8,
            ease: [0.43, 0.13, 0.23, 0.96],
          }}
        >
          <a
            href={images[current].link}
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full h-full"
          >
            <motion.img
              src={images[current].src}
              alt={images[current].title}
              className="absolute w-full h-full object-contain cursor-grab active:cursor-grabbing"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.5 }}
            />
          </a>

          {/* Overlay with title */}
          <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
            <h3 className="text-white font-semibold text-xl mb-2">
              {images[current].title}
            </h3>
            <p className="text-gray-300">Tap to learn more →</p>
          </div>

          {/* Shining reflection effect */}
          <motion.div
            className="absolute top-0 left-[-75%] w-[50%] h-full bg-gradient-to-r from-transparent via-white/60 to-transparent pointer-events-none"
            animate={{
              left: ["-75%", "125%"],
            }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              repeatDelay: 4,
              ease: "easeInOut",
            }}
          />
        </motion.div>
      </AnimatePresence>

      {/* Navigation Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {images.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              i === current
                ? "bg-blue-600 scale-125 shadow-md"
                : "bg-gray-300 hover:bg-gray-400"
            }`}
          />
        ))}
      </div>

      {/* Background floating glow */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-tr from-blue-100/10 via-transparent to-pink-100/10"
        animate={{
          opacity: [0.3, 0.6, 0.3],
          scale: [1, 1.05, 1],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </div>
  );

  return (
    <div className="flex flex-col items-center justify-center py-10 px-4 sm:px-10 bg-white overflow-hidden">
      {/* Section Heading */}
      <motion.h2
        className="text-3xl sm:text-4xl font-extrabold text-gray-800 mb-4"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        What We Do
      </motion.h2>

      <motion.p
        className="font-medium text-center text-gray-600 max-w-2xl mb-10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.6 }}
      >
        We deliver digital impact to disrupt every element of your business process.
      </motion.p>

      {/* Conditional Rendering based on device */}
      <DesktopGrid />
      <MobileSlider />

      {/* Call to Action */}
      <motion.div
        className="mt-12 text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.6 }}
      >
        <p className="text-gray-600 mb-4">
          Explore our services to transform your business
        </p>
        <motion.a
          href="https://example.com/contact"
          className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-300"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Get In Touch
        </motion.a>
      </motion.div>
    </div>
  );
};

export default WhatWeDo;