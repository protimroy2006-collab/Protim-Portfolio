"use client";

import { motion } from "framer-motion";
import { ArrowRight, Terminal } from "lucide-react";
import Link from "next/link";

const spring = { type: "spring" as const, stiffness: 100, damping: 20 };

export default function Hero() {
  return (
    <section className="relative w-full min-h-screen flex items-center justify-center pt-20 overflow-hidden" id="home">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[400px] bg-black/[0.03] dark:bg-white/[0.03] rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-12 flex flex-col items-center text-center z-10 w-full">
        
        {/* Availability Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex items-center gap-3 px-4 py-1.5 rounded-full bg-zinc-100 dark:bg-[#111] border border-black/10 dark:border-white/10 mb-8 cursor-pointer shadow-sm hover:shadow-md transition-shadow"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
          </span>
          <span className="text-xs font-mono text-zinc-600 dark:text-zinc-400 uppercase tracking-wider">Available for work</span>
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...spring, delay: 0.1 }}
          className="text-5xl sm:text-7xl md:text-[80px] font-bold tracking-tight text-black dark:text-white mb-6 leading-none"
        >
          Software <br className="sm:hidden" />
          <span className="text-zinc-500">Engineer.</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...spring, delay: 0.2 }}
          className="max-w-2xl text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed mb-10"
        >
          I am <span className="font-semibold text-black dark:text-white">Protim Chandra Roy</span>. I build scalable web systems, clean interfaces, and intelligent backends. BTech CSE student and Software Development Intern at AZMTH LABS PVT LTD.
        </motion.p>

        {/* Code Snippet / Terminal Faux Window */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ y: -5, boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)" }}
          transition={{ ...spring, delay: 0.3 }}
          className="w-full max-w-2xl text-left bg-white dark:bg-[#0A0A0A] border border-black/10 dark:border-[#ffffff10] rounded-xl overflow-hidden mb-12 shadow-2xl transition-all duration-300"
        >
          <div className="flex items-center gap-2 px-4 py-3 border-b border-black/10 dark:border-[#ffffff10] bg-zinc-100 dark:bg-[#111]">
            <div className="w-3 h-3 rounded-full bg-zinc-700"></div>
            <div className="w-3 h-3 rounded-full bg-zinc-700"></div>
            <div className="w-3 h-3 rounded-full bg-zinc-700"></div>
            <div className="ml-2 flex items-center gap-2 text-xs font-mono text-zinc-500">
              <Terminal size={14} /> terminal
            </div>
          </div>
          <div className="p-4 sm:p-6 font-mono text-sm leading-relaxed overflow-x-auto">
            <div className="flex gap-4">
              <span className="text-zinc-400 dark:text-zinc-600 select-none">1</span>
              <span className="text-zinc-600 dark:text-zinc-400">const developer = {"{"}</span>
            </div>
            <div className="flex gap-4">
              <span className="text-zinc-400 dark:text-zinc-600 select-none">2</span>
              <span className="text-black dark:text-white pl-4">name: <span className="text-green-600 dark:text-green-400">&quot;Protim Chandra Roy&quot;</span>,</span>
            </div>
            <div className="flex gap-4">
              <span className="text-zinc-400 dark:text-zinc-600 select-none">3</span>
              <span className="text-black dark:text-white pl-4">skills: [<span className="text-green-600 dark:text-green-400">&quot;React&quot;</span>, <span className="text-green-600 dark:text-green-400">&quot;Next.js&quot;</span>, <span className="text-green-600 dark:text-green-400">&quot;Python&quot;</span>, <span className="text-green-600 dark:text-green-400">&quot;Java&quot;</span>],</span>
            </div>
            <div className="flex gap-4">
              <span className="text-zinc-400 dark:text-zinc-600 select-none">4</span>
              <span className="text-black dark:text-white pl-4">status: <span className="text-blue-600 dark:text-blue-400">&quot;Building the future.&quot;</span></span>
            </div>
            <div className="flex gap-4">
              <span className="text-zinc-400 dark:text-zinc-600 select-none">5</span>
              <span className="text-zinc-600 dark:text-zinc-400">{"}"};</span>
            </div>
          </div>
        </motion.div>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...spring, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center gap-4"
        >
          <Link
            href="#projects"
            className="group flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-3 rounded-lg bg-black dark:bg-white text-white dark:text-black font-medium hover:bg-zinc-800 dark:hover:bg-zinc-200 hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
          >
            View Work <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
          <a
            href="/resume.pdf"
            download
            className="group flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-3 rounded-lg bg-transparent border border-zinc-300 dark:border-zinc-700 text-black dark:text-white font-medium hover:bg-black/5 dark:hover:bg-white/5 hover:-translate-y-1 hover:shadow-md transition-all duration-300"
          >
            Download Resume
          </a>
          <Link
            href="#contact"
            className="group flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-3 rounded-lg bg-transparent border border-zinc-300 dark:border-zinc-700 text-black dark:text-white font-medium hover:bg-black/5 dark:hover:bg-white/5 hover:-translate-y-1 hover:shadow-md transition-all duration-300"
          >
            Contact Me
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
