"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = ["Home", "About", "Development", "Media", "Contact"];

  const scrollToSection = (item) => {
    const sectionId = item.toLowerCase();
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setMobileOpen(false);
    }
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#0E1E2A]/90 backdrop-blur-lg shadow-lg py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="text-2xl font-black tracking-tight">
          <span className="text-white">ACHIM</span>
          <span className="text-[#F5B301]"> NAIDU</span>
        </div>

        <ul className="hidden md:flex items-center gap-8">
          {menuItems.map((item, index) => (
            <li key={index}>
              <button
                onClick={() => scrollToSection(item)}
                className="relative text-sm font-semibold tracking-wide text-white hover:text-[#F5B301] transition-colors group"
              >
                {item.toUpperCase()}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#F5B301] group-hover:w-full transition-all duration-300"></span>
              </button>
            </li>
          ))}
        </ul>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden text-white"
        >
          {mobileOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-[#0E1E2A] border-t border-[#F5B301]/20 overflow-hidden"
          >
            <ul className="px-6 py-4 space-y-4">
              {menuItems.map((item, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(item)}
                    className="block text-lg font-semibold text-white hover:text-[#F5B301] transition-colors w-full text-left"
                  >
                    {item.toUpperCase()}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
