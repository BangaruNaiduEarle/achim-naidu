"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Send, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    setFormData({ name: "", email: "", message: "" });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="relative py-32 bg-[#FDFCF9]">
      <div className="absolute inset-0 opacity-5 bg-[url('https://images.pexels.com/photos/7534555/pexels-photo-7534555.jpeg?auto=compress&cs=tinysrgb&w=1920')] bg-cover bg-center bg-fixed"></div>

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-black text-[#0E1E2A] tracking-tight mb-4"
          >
            LET'S BUILD THE <span className="text-[#C62828]">FUTURE</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-[#9EA4AE] font-medium"
          >
            Together
          </motion.p>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 120 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="h-1 bg-[#F5B301] mx-auto mt-4"
          ></motion.div>
        </div>

        <div className="grid md:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="bg-white p-8 shadow-lg border-l-4 border-[#F5B301]">
              <h3 className="text-3xl font-black text-[#0E1E2A] mb-6">
                GET IN TOUCH
              </h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-[#0E1E2A] mb-2 tracking-wide">
                    YOUR NAME
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-[#FDFCF9] border-2 border-[#9EA4AE]/20 focus:border-[#F5B301] outline-none transition-colors text-[#0E1E2A] font-medium"
                    placeholder="Enter your name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-[#0E1E2A] mb-2 tracking-wide">
                    YOUR EMAIL
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-[#FDFCF9] border-2 border-[#9EA4AE]/20 focus:border-[#F5B301] outline-none transition-colors text-[#0E1E2A] font-medium"
                    placeholder="Enter your email"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-[#0E1E2A] mb-2 tracking-wide">
                    YOUR MESSAGE
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 bg-[#FDFCF9] border-2 border-[#9EA4AE]/20 focus:border-[#F5B301] outline-none transition-colors text-[#0E1E2A] font-medium resize-none"
                    placeholder="Enter your message"
                  ></textarea>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full px-8 py-4 bg-[#C62828] text-white font-black text-lg tracking-wide hover:bg-[#F5B301] hover:text-[#0E1E2A] transition-colors flex items-center justify-center gap-2"
                >
                  SEND MESSAGE
                  <Send size={20} />
                </motion.button>
              </form>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="bg-white p-8 shadow-lg border-l-4 border-[#C62828]">
              <h3 className="text-3xl font-black text-[#0E1E2A] mb-6">
                CONTACT INFO
              </h3>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-[#F5B301] p-3 flex-shrink-0">
                    <MapPin className="text-[#0E1E2A]" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#0E1E2A] mb-1">
                      OFFICE ADDRESS
                    </h4>
                    <p className="text-[#9EA4AE] leading-relaxed">
                      MP Office, Parliament House
                      <br />
                      Visakhapatnam, Andhra Pradesh
                      <br />
                      India - 530001
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-[#F5B301] p-3 flex-shrink-0">
                    <Phone className="text-[#0E1E2A]" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#0E1E2A] mb-1">PHONE</h4>
                    <p className="text-[#9EA4AE]">+91 1234 567 890</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-[#F5B301] p-3 flex-shrink-0">
                    <Mail className="text-[#0E1E2A]" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#0E1E2A] mb-1">EMAIL</h4>
                    <p className="text-[#9EA4AE]">contact@achimnaidu.in</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t-2 border-[#9EA4AE]/20">
                <h4 className="font-bold text-[#0E1E2A] mb-4 tracking-wide">
                  CONNECT WITH US
                </h4>
                <div className="flex gap-3">
                  {[
                    { icon: Facebook, color: "hover:bg-blue-600" },
                    { icon: Twitter, color: "hover:bg-sky-500" },
                    { icon: Instagram, color: "hover:bg-pink-600" },
                    { icon: Linkedin, color: "hover:bg-blue-700" },
                  ].map((social, index) => {
                    const Icon = social.icon;
                    return (
                      <motion.button
                        key={index}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className={`p-3 bg-[#0E1E2A] text-white ${social.color} transition-colors`}
                      >
                        <Icon size={20} />
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="bg-white p-4 shadow-lg h-80">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d243647.25176871577!2d83.17932654999999!3d17.738447!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a39431389e6973f%3A0x92d9c20395498468!2sVisakhapatnam%2C%20Andhra%20Pradesh!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                className="grayscale"
              ></iframe>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
