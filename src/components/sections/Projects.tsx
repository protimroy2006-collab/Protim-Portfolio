"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import Link from "next/link";

const spring = { type: "spring" as const, stiffness: 100, damping: 20 };

const projects = [
  {
    title: "Chatjisu",
    description: "An AI-powered conversational assistant designed for highly responsive, human-like interactions.",
    tech: ["React", "Next.js", "Tailwind CSS"],
    live: "https://chatjisu.vercel.app",
    github: "#",
    image: "/chatjisu.jpg"
  },
  {
    title: "Developpgames",
    description: "A dynamic web platform showcasing interactive game development resources and tools.",
    tech: ["JavaScript", "React", "Tailwind CSS"],
    live: "https://developgames.vercel.app/",
    github: "#",
    image: "/developgames.jpg"
  },
  {
    title: "EcoTrack",
    description: "Sustainability dashboard with real-time analytics. Built for performance and minimal latency.",
    tech: ["Next.js", "TypeScript", "Tailwind", "PostgreSQL"],
    live: "#",
    github: "#",
    image: "/project1.jpg"
  }
];

export default function Projects() {
  return (
    <section className="w-full py-24 px-6 sm:px-12 relative" id="projects">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={spring}
              className="text-3xl md:text-5xl font-bold text-black dark:text-white mb-4"
            >
              Selected Work
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ ...spring, delay: 0.1 }}
              className="text-zinc-600 dark:text-zinc-400 max-w-xl"
            >
              A collection of systems and interfaces I&apos;ve built to solve complex problems.
            </motion.p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              onClick={() => {
                if (project.live && project.live !== "#") {
                  window.open(project.live, "_blank", "noopener,noreferrer");
                }
              }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -8, scale: 1.02 }}
              viewport={{ once: true }}
              transition={{ ...spring, delay: idx * 0.1 }}
              className="group glass-card overflow-hidden flex flex-col bento-hover cursor-pointer shadow-sm hover:shadow-xl dark:hover:shadow-white/5 transition-all duration-300"
            >
              <div className="relative aspect-video bg-zinc-100 dark:bg-[#111] overflow-hidden border-b border-black/10 dark:border-[#ffffff10]">
                {/* Fallback pattern if no image */}
                <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(128,128,128,0.2) 1px, transparent 1px)', backgroundSize: '16px 16px' }} />
                <div className="absolute inset-0 flex items-center justify-center text-zinc-500 dark:text-zinc-700 font-mono text-sm group-hover:scale-105 transition-transform duration-500">
                  {`// ${project.title.toLowerCase().replace(" ", "_")}`}
                </div>
              </div>
              
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold text-black dark:text-white group-hover:text-zinc-600 dark:group-hover:text-zinc-300 transition-colors">{project.title}</h3>
                  <div className="flex gap-3">
                    <Link href={project.github} onClick={(e) => e.stopPropagation()} className="text-zinc-500 hover:text-black dark:hover:text-white transition-colors">
                      <FaGithub size={18} />
                    </Link>
                    <Link href={project.live} onClick={(e) => e.stopPropagation()} className="text-zinc-500 hover:text-black dark:hover:text-white transition-colors">
                      <ArrowUpRight size={20} />
                    </Link>
                  </div>
                </div>
                <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed mb-6 flex-1">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t, i) => (
                    <span key={i} className="text-xs font-mono text-zinc-600 dark:text-zinc-500 px-2 py-1 bg-zinc-100 dark:bg-[#111] rounded border border-black/5 dark:border-white/5">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
