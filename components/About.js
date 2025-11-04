"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { Quote } from "lucide-react";

export default function About() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".about-image", {
        x: -100,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
      });

      gsap.from(".about-content", {
        x: 100,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-32 bg-gradient-to-br from-[#0E1E2A] via-[#1a2f3f] to-[#0E1E2A]"
    >
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#F5B301] to-transparent"></div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="about-image">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-[#F5B301] to-[#C62828] opacity-30 blur-2xl"></div>
              <div className="relative bg-[#1a2f3f] p-2 border-2 border-[#F5B301]">
                <img
                  src="https://images.pexels.com/photos/5668882/pexels-photo-5668882.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Achim Naidu"
                  className="w-full h-[600px] object-cover grayscale hover:grayscale-0 transition-all duration-500"
                />
              </div>
            </div>
          </div>

          <div className="about-content space-y-8">
            <div>
              <h2 className="text-5xl md:text-6xl font-black tracking-tight mb-4">
                ABOUT
                <span className="text-[#F5B301]"> ACHIM NAIDU</span>
              </h2>
              <div className="w-24 h-1 bg-[#C62828]"></div>
            </div>

            <div className="space-y-6 text-lg leading-relaxed text-[#9EA4AE]">
              <p className="font-medium">
                Achim Naidu is a dynamic leader and Member of Parliament
                representing the vibrant city of Visakhapatnam. With an
                unwavering commitment to public service, he has dedicated his
                career to transforming lives and building sustainable
                infrastructure.
              </p>

              <p>
                His vision encompasses comprehensive development across
                education, healthcare, infrastructure, and environmental
                conservation. Through innovative policies and grassroots
                engagement, he continues to champion the rights and aspirations
                of every citizen.
              </p>

              <p className="font-semibold text-white">
                Key Achievements: Enhanced urban infrastructure, expanded
                healthcare facilities, promoted digital literacy, and advocated
                for environmental sustainability.
              </p>
            </div>

            <div className="relative bg-[#1a2f3f] p-8 border-l-4 border-[#F5B301]">
              <Quote className="absolute top-4 left-4 text-[#F5B301] opacity-20" size={48} />
              <p className="text-2xl font-bold text-white italic relative z-10">
                "Progress is not a privilege — it's a right for every citizen."
              </p>
              <p className="text-sm text-[#9EA4AE] mt-4 font-semibold">
                — ACHIM NAIDU
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
