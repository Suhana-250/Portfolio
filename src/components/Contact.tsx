"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Phone } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import Link from "next/link";

export default function Contact() {
  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_120%,rgba(120,119,198,0.2),rgba(255,255,255,0))]"></div>
      
      <div className="container px-4 md:px-6 mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto space-y-6 mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold font-outfit">Let's Connect</h2>
          <p className="text-gray-400 text-lg">
            I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
          </p>
          <a
            href="mailto:suhanabansal0@gmail.com"
            className="inline-flex h-12 items-center justify-center rounded-md bg-white px-8 text-sm font-medium text-black shadow transition-colors hover:bg-gray-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gray-950 mt-4"
          >
            Say Hello
          </a>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <motion.a
            href="mailto:suhanabansal0@gmail.com"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="glass p-6 rounded-xl flex flex-col items-center text-center hover:bg-white/5 transition-colors"
          >
            <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-400 mb-4">
              <Mail className="h-6 w-6" />
            </div>
            <h3 className="font-semibold text-white mb-2">Email</h3>
            <p className="text-gray-400 text-sm">suhanabansal0@gmail.com</p>
          </motion.a>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="glass p-6 rounded-xl flex flex-col items-center text-center hover:bg-white/5 transition-colors"
          >
            <div className="w-12 h-12 rounded-full bg-pink-500/20 flex items-center justify-center text-pink-400 mb-4">
              <Phone className="h-6 w-6" />
            </div>
            <h3 className="font-semibold text-white mb-2">Phone</h3>
            <p className="text-gray-400 text-sm">+91 9897974355</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="glass p-6 rounded-xl flex flex-col items-center text-center hover:bg-white/5 transition-colors"
          >
            <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 mb-4">
              <MapPin className="h-6 w-6" />
            </div>
            <h3 className="font-semibold text-white mb-2">Location</h3>
            <p className="text-gray-400 text-sm">India</p>
          </motion.div>
        </div>

        <div className="mt-24 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Suhana Bansal. All rights reserved.
          </p>
          <div className="flex gap-4">
            <Link href="https://github.com/Suhana-250" target="_blank" className="text-gray-500 hover:text-white transition-colors">
              <FaGithub className="h-5 w-5" />
            </Link>
            <Link href="https://www.linkedin.com/in/suhana-bansal-608519257/" target="_blank" className="text-gray-500 hover:text-white transition-colors">
              <FaLinkedin className="h-5 w-5" />
            </Link>
            <Link href="https://leetcode.com/u/suhanabansal4/" target="_blank" className="text-gray-500 hover:text-white transition-colors text-sm font-bold flex items-center h-5">
              LC
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
