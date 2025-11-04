"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { Newspaper, Video, Calendar, ArrowUpRight } from "lucide-react";

export default function Media() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".media-card", {
        y: 60,
        opacity: 0,
        duration: 1,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const mediaItems = [
    {
      type: "Press",
      icon: Newspaper,
      title: "Major Infrastructure Announcement",
      date: "March 15, 2025",
      image:
        "https://images.pexels.com/photos/518543/pexels-photo-518543.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      type: "Video",
      icon: Video,
      title: "Town Hall Meeting Highlights",
      date: "March 10, 2025",
      image:
        "https://images.pexels.com/photos/3184357/pexels-photo-3184357.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      type: "Event",
      icon: Calendar,
      title: "Education Summit 2025",
      date: "March 5, 2025",
      image:
        "https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      type: "Press",
      icon: Newspaper,
      title: "Healthcare Initiative Launch",
      date: "February 28, 2025",
      image:
        "https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      type: "Video",
      icon: Video,
      title: "Environmental Campaign Drive",
      date: "February 20, 2025",
      image:
        "https://images.pexels.com/photos/1108572/pexels-photo-1108572.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      type: "Event",
      icon: Calendar,
      title: "Digital India Workshop",
      date: "February 15, 2025",
      image:
        "https://images.pexels.com/photos/3184296/pexels-photo-3184296.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
  ];

  return (
    <section
      id="media"
      ref={sectionRef}
      className="relative py-32 bg-gradient-to-br from-[#0E1E2A] via-[#1a2f3f] to-[#0E1E2A]"
    >
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#C62828] to-transparent"></div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl md:text-7xl font-black text-white tracking-tight mb-4">
              IN THE <span className="text-[#F5B301]">MEDIA</span>
            </h2>
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: 120 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="h-1 bg-[#C62828] mx-auto"
            ></motion.div>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {mediaItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="media-card group relative bg-[#1a2f3f] overflow-hidden cursor-pointer"
              >
                <div className="relative h-72 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0E1E2A] via-[#0E1E2A]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                  <div className="absolute top-4 left-4 flex items-center gap-2 bg-[#F5B301] px-3 py-1">
                    <Icon size={16} className="text-[#0E1E2A]" />
                    <span className="text-xs font-bold text-[#0E1E2A] tracking-wider">
                      {item.type.toUpperCase()}
                    </span>
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <h3 className="text-2xl font-black text-white mb-2 leading-tight">
                      {item.title}
                    </h3>
                    <p className="text-[#F5B301] text-sm font-semibold">
                      {item.date}
                    </p>
                  </div>

                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="bg-white p-2">
                      <ArrowUpRight className="text-[#0E1E2A]" size={20} />
                    </div>
                  </div>
                </div>

                <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-[#F5B301] to-[#C62828] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-16">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-10 py-4 bg-transparent border-2 border-[#F5B301] text-[#F5B301] font-black text-lg tracking-wide hover:bg-[#F5B301] hover:text-[#0E1E2A] transition-colors"
          >
            VIEW ALL MEDIA
          </motion.button>
        </div>
      </div>
    </section>
  );
}
