"use client";

import { Heart } from "lucide-react";

export default function Footer() {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const quickLinks = [
    { name: "Home", id: "home" },
    { name: "About", id: "about" },
    { name: "Development", id: "development" },
    { name: "Media", id: "media" },
    { name: "Contact", id: "contact" },
  ];

  return (
    <footer className="relative bg-[#0E1E2A] text-white py-16">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#F5B301] to-transparent"></div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div className="space-y-4">
            <div className="text-3xl font-black tracking-tight">
              <span className="text-white">ACHIM</span>
              <span className="text-[#F5B301]"> NAIDU</span>
            </div>
            <p className="text-[#9EA4AE] leading-relaxed">
              Member of Parliament, Visakhapatnam. Committed to building a
              better future through sustainable development and inclusive
              governance.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-black mb-6 text-[#F5B301] tracking-wide">
              QUICK LINKS
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(link.id)}
                    className="text-[#9EA4AE] hover:text-[#F5B301] transition-colors font-medium hover:translate-x-2 inline-block transition-transform"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-black mb-6 text-[#F5B301] tracking-wide">
              CONTACT
            </h3>
            <div className="space-y-3 text-[#9EA4AE]">
              <p className="leading-relaxed">
                MP Office, Parliament House
                <br />
                Visakhapatnam, AP 530001
              </p>
              <p>Phone: +91 1234 567 890</p>
              <p>Email: contact@achimnaidu.in</p>
            </div>
          </div>
        </div>

        <div className="border-t border-[#F5B301]/20 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-[#9EA4AE] text-sm text-center md:text-left">
              © 2025 Achim Naidu MP Visakhapatnam. All rights reserved.
            </p>
            <p className="text-[#9EA4AE] text-sm flex items-center gap-2">
              Designed with <Heart className="text-[#C62828]" size={16} fill="#C62828" /> by{" "}
              <span className="text-[#F5B301] font-bold">Virat</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
