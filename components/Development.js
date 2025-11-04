"use client";

import { motion } from "framer-motion";
import {
  Building2,
  GraduationCap,
  Heart,
  Leaf,
  Lightbulb,
  Users,
} from "lucide-react";

export default function Development() {
  const projects = [
    {
      icon: Building2,
      category: "Infrastructure",
      title: "Urban Development Projects",
      description: "Modern roads, bridges, and public transport systems.",
      image:
        "https://images.pexels.com/photos/380768/pexels-photo-380768.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      icon: GraduationCap,
      category: "Education",
      title: "Digital Learning Centers",
      description: "State-of-the-art educational facilities for all.",
      image:
        "https://images.pexels.com/photos/159844/cellular-education-classroom-159844.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      icon: Heart,
      category: "Health",
      title: "Healthcare Expansion",
      description: "New hospitals and medical facilities across the region.",
      image:
        "https://images.pexels.com/photos/668300/pexels-photo-668300.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      icon: Leaf,
      category: "Environment",
      title: "Green Initiatives",
      description: "Sustainable practices and environmental conservation.",
      image:
        "https://images.pexels.com/photos/1072824/pexels-photo-1072824.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      icon: Lightbulb,
      category: "Innovation",
      title: "Technology Hubs",
      description: "Creating opportunities through digital infrastructure.",
      image:
        "https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      icon: Users,
      category: "Community",
      title: "Social Welfare Programs",
      description: "Empowering communities through inclusive development.",
      image:
        "https://images.pexels.com/photos/1157557/pexels-photo-1157557.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
  ];

  return (
    <section id="development" className="relative py-32 bg-[#FDFCF9]">
      <div className="absolute inset-0 opacity-5 bg-[url('https://images.pexels.com/photos/1252890/pexels-photo-1252890.jpeg?auto=compress&cs=tinysrgb&w=1920')] bg-cover bg-center bg-fixed"></div>

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Section Heading */}
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-black text-[#0E1E2A] tracking-tight mb-4"
          >
            DEVELOPMENT <span className="text-[#C62828]">INITIATIVES</span>
          </motion.h2>

          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 120 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="h-1 bg-[#F5B301] mx-auto"
          ></motion.div>
        </div>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <div
                key={index}
                className="group relative bg-white overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500"
              >
                {/* Image */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0E1E2A] via-transparent to-transparent opacity-80"></div>

                  <div className="absolute top-4 right-4 bg-[#F5B301] p-3">
                    <Icon className="text-[#0E1E2A]" size={24} />
                  </div>

                  <div className="absolute bottom-4 left-4">
                    <span className="px-3 py-1 bg-[#C62828] text-black text-xs font-bold tracking-wider">
                      {project.category.toUpperCase()}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-3">
                  <h3 className="text-2xl font-black text-[#0E1E2A] group-hover:text-[#C62828] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-[#9EA4AE] leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="absolute bottom-0 left-0 w-0 h-1 bg-[#F5B301] group-hover:w-full transition-all duration-500"></div>
              </div>
            );
          })}
        </div>

        {/* Button */}
        <div className="text-center mt-16">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-10 py-4 bg-[#F5B301] text-[#0E1E2A] font-black text-lg tracking-wide hover:bg-[#C62828] hover:text-white transition-colors shadow-lg"
          >
            VIEW ALL PROJECTS
          </motion.button>
        </div>
      </div>
    </section>
  );
}
