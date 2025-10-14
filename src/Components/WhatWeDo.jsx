// src/components/WhatWeDo.jsx
import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { FaArrowRight, FaPlay, FaPause, FaChevronLeft, FaChevronRight } from "react-icons/fa";

// Import all 6 slider images
import slider1 from "../assets/slider1.png";
import slider2 from "../assets/slider2.png";
import slider3 from "../assets/slider3.png";
import slider4 from "../assets/slider4.png";
import slider5 from "../assets/slider5.png";
import slider6 from "../assets/slider6.png";

const images = [
  { 
    src: slider1, 
    title: "Enterprise Software", 
    description: "Custom solutions that scale with your business needs",
    gradient: "from-blue-600/10 to-indigo-600/10",
    icon: "🚀"
  },
  { 
    src: slider2, 
    title: "Mobile Applications", 
    description: "Native and cross-platform mobile experiences",
    gradient: "from-emerald-500/10 to-teal-500/10",
    icon: "📱"
  },
  { 
    src: slider3, 
    title: "UI/UX Design", 
    description: "Intuitive interfaces that drive user engagement",
    gradient: "from-violet-500/10 to-purple-500/10",
    icon: "🎨"
  },
  { 
    src: slider4, 
    title: "Digital Transformation", 
    description: "Modernize your business with cutting-edge technology",
    gradient: "from-orange-500/10 to-red-500/10",
    icon: "💡"
  },
  { 
    src: slider5, 
    title: "Cloud Solutions", 
    description: "Scalable infrastructure for global reach",
    gradient: "from-cyan-500/10 to-blue-500/10",
    icon: "☁️"
  },
  { 
    src: slider6, 
    title: "Data Intelligence", 
    description: "Transform data into strategic insights",
    gradient: "from-gray-600/10 to-slate-600/10",
    icon: "📊"
  }
];

const WhatWeDo = () => {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isMobile, setIsMobile] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const timeoutRef = useRef(null);

  // Check if mobile/tablet
  useEffect(() => {
    const checkDevice = () => {
      setIsMobile(window.innerWidth < 1024);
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

  // Auto-slide control
  useEffect(() => {
    if (isMobile && isPlaying) {
      timeoutRef.current = setInterval(nextSlide, 4000);
      return () => clearInterval(timeoutRef.current);
    }
  }, [isMobile, isPlaying, current]);

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  // Handle drag/swipe end for mobile
  const handleDragEnd = (e, { offset, velocity }) => {
    if (isMobile) {
      if (offset.x > 100 || velocity.x > 500) {
        prevSlide();
      } else if (offset.x < -100 || velocity.x < -500) {
        nextSlide();
      }
    }
  };

  // Grid Card Component - Completely stable
  const GridCard = ({ image, index }) => {
    const [isHovered, setIsHovered] = useState(false);

    return (
      <motion.div
        className="group relative"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: index * 0.1 }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-gray-200/50 bg-white shadow-lg transition-all duration-300">
          
          {/* Background Container - Fixed structure */}
          <div className="absolute inset-0">
            {/* Static Gradient Overlay */}
            <div className={`absolute inset-0 bg-gradient-to-br ${image.gradient} opacity-20`} />
            
            {/* Image with stable hover */}
            <motion.div
              className="absolute inset-0"
              animate={{ scale: isHovered ? 1.05 : 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <img
                src={image.src}
                alt={image.title}
                className="w-full h-full object-cover"
              />
            </motion.div>
            
            {/* Static Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent" />
          </div>

          {/* Content - Always visible but enhanced on hover */}
          <div className="absolute inset-0 p-6 flex flex-col justify-between">
            {/* Top Badge - Always visible */}
            <div className="flex justify-between items-start">
              <div className="bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full text-sm font-semibold text-gray-700 flex items-center gap-2">
                <span>{image.icon}</span>
                {image.title}
              </div>
              <motion.div
                className="bg-white/90 backdrop-blur-sm w-8 h-8 rounded-full flex items-center justify-center"
                animate={{ 
                  opacity: isHovered ? 1 : 0.7,
                  scale: isHovered ? 1.1 : 1
                }}
                transition={{ duration: 0.3 }}
              >
                <FaArrowRight className="text-blue-600 text-sm" />
              </motion.div>
            </div>

            {/* Bottom Content - Slides up on hover */}
            <motion.div
              className="bg-white/95 backdrop-blur-sm rounded-lg p-4 border border-white/20"
              animate={{ 
                y: isHovered ? 0 : 20,
                opacity: isHovered ? 1 : 0
              }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              <p className="text-gray-700 text-sm font-medium mb-3 leading-relaxed">
                {image.description}
              </p>
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors duration-300 w-full">
                Explore Service
              </button>
            </motion.div>
          </div>

          {/* Shine Effect - Only when hovered */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none"
            initial={{ x: "-100%", opacity: 0 }}
            animate={{ 
              x: isHovered ? "100%" : "-100%",
              opacity: isHovered ? 0.3 : 0
            }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
          />
        </div>
      </motion.div>
    );
  };

  // Desktop Grid View - Completely stable
  const DesktopGrid = () => (
    <div className="hidden lg:grid grid-cols-3 gap-8 w-full max-w-7xl">
      {images.map((image, index) => (
        <GridCard key={index} image={image} index={index} />
      ))}
    </div>
  );

  // Professional Mobile Slider
  const MobileSlider = () => (
    <div className="lg:hidden relative w-full max-w-4xl mx-auto">
      <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-white shadow-2xl border border-gray-200/50">
        <motion.div
          key={current}
          className="absolute inset-0"
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.1}
          onDragEnd={handleDragEnd}
          initial={{ opacity: 0, x: direction > 0 ? 100 : -100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: direction > 0 ? -100 : 100 }}
          transition={{ type: "spring", stiffness: 400, damping: 40 }}
        >
          {/* Image with Gradient */}
          <div className="absolute inset-0">
            <div className={`absolute inset-0 bg-gradient-to-br ${images[current].gradient} opacity-30`} />
            <img
              src={images[current].src}
              alt={images[current].title}
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>

          {/* Content Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent flex flex-col justify-end p-6">
            <div className="mb-4">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-2xl">{images[current].icon}</span>
                <h3 className="text-white font-bold text-xl">
                  {images[current].title}
                </h3>
              </div>
              <p className="text-gray-200 text-base leading-relaxed">
                {images[current].description}
              </p>
            </div>
            
            <button className="bg-white text-gray-900 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300 flex items-center gap-2 w-full justify-center">
              Learn More <FaArrowRight className="text-sm" />
            </button>
          </div>
        </motion.div>

        {/* Navigation Controls */}
        <div className="absolute top-4 right-4 flex gap-2">
          <button
            onClick={togglePlay}
            className="bg-black/50 text-white p-2 rounded-lg backdrop-blur-sm hover:bg-black/70 transition-colors duration-300"
          >
            {isPlaying ? <FaPause className="text-sm" /> : <FaPlay className="text-sm" />}
          </button>
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 text-white p-3 rounded-lg backdrop-blur-sm hover:bg-black/70 transition-colors duration-300"
        >
          <FaChevronLeft />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 text-white p-3 rounded-lg backdrop-blur-sm hover:bg-black/70 transition-colors duration-300"
        >
          <FaChevronRight />
        </button>

        {/* Progress Dots */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {images.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                i === current
                  ? "bg-white scale-125"
                  : "bg-white/50 hover:bg-white/70"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="relative py-20 px-4 sm:px-6 bg-gradient-to-br from-slate-50 to-gray-100/50">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,_rgba(0,0,0,0.05)_1px,_transparent_0)] bg-[length:20px_20px]" />
      
      <div className="relative max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="inline-flex items-center gap-2 bg-blue-50 border border-blue-200 rounded-full px-4 py-2 mb-6"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
            <span className="text-blue-700 font-medium text-sm">OUR SERVICES</span>
          </motion.div>
          
          <motion.h2
            className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            Solutions That Drive
            <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Business Growth
            </span>
          </motion.h2>
          
          <motion.p
            className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            We partner with businesses to deliver innovative digital solutions that 
            accelerate growth, enhance efficiency, and create competitive advantages.
          </motion.p>
        </motion.div>

        {/* Content */}
        <DesktopGrid />
        <MobileSlider />

        {/* Professional CTA */}
        <motion.div
          className="mt-20 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200/50 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Ready to Transform Your Business?
            </h3>
            <p className="text-gray-600 mb-6">
              Let's discuss how our expertise can drive your digital transformation journey.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-300 flex items-center gap-2">
                Start Project <FaArrowRight className="text-sm" />
              </button>
              <button className="border border-gray-300 text-gray-700 px-8 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors duration-300">
                View Case Studies
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default WhatWeDo;