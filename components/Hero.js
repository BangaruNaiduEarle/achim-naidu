"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ArrowRight, Eye } from "lucide-react";
import banner from "../banner.webp";

export default function Hero() {
  const heroRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(imageRef.current, {
        y: -50,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative h-screen flex items-center justify-center overflow-hidden"
    >
      <div
        ref={imageRef}
        className="absolute inset-0 bg-gradient-to-br from-[#0E1E2A] via-[#1a2f3f] to-[#0E1E2A]"
      >
        <div className="absolute inset-0 bg-[url('../banner.webp')] bg-cover bg-no-repeat bg-center opacity-20"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#0E1E2A] via-transparent to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-8"
        >
          <motion.div variants={itemVariants} className="space-y-2">
            <h1 className="text-6xl md:text-8xl font-black leading-none tracking-tighter">
              BUILDING THE <span className="text-[#F5B301]">FUTURE</span>
            </h1>
            <h1 className="text-6xl md:text-8xl font-black leading-none tracking-tighter">
              OF <span className="text-[#C62828]">VISAKHAPATNAM</span>
            </h1>
          </motion.div>

          <motion.p
            variants={itemVariants}
            className="text-xl md:text-2xl font-medium text-[#9EA4AE] tracking-wide"
          >
            Empowering People · Inspiring Change
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-[#F5B301] text-[#0E1E2A] font-bold text-lg rounded-none flex items-center gap-2 shadow-lg hover:shadow-[#F5B301]/50 transition-shadow"
            >
              EXPLORE VISION
              <Eye size={20} />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-transparent border-2 border-white text-white font-bold text-lg rounded-none flex items-center gap-2 hover:bg-white hover:text-[#0E1E2A] transition-colors"
            >
              VIEW DEVELOPMENT
              <ArrowRight size={20} />
            </motion.button>
          </motion.div>
        </motion.div>
      </div>

      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2">
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-6 h-10 border-2 border-[#F5B301] rounded-full flex items-start justify-center p-2"
        >
          <div className="w-1 h-2 bg-[#F5B301] rounded-full"></div>
        </motion.div>
      </div>
    </section>
  );
}
