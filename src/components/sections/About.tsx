"use client";

import { motion } from "framer-motion";
import { Code2, Database, Terminal, Laptop, Layout } from "lucide-react";

const spring = { type: "spring" as const, stiffness: 100, damping: 20 };

const achievements = [
  { value: "20+", label: "Projects Built" },
  { value: "15+", label: "Tech Stack" },
  { value: "1+", label: "Internships" },
];

const skillCategories = [
  {
    title: "Frontend",
    icon: <Layout className="w-5 h-5 text-black dark:text-white" />,
    skills: ["React.js", "Next.js", "JavaScript", "HTML5", "CSS3", "Tailwind CSS"],
  },
  {
    title: "Backend & DB",
    icon: <Database className="w-5 h-5 text-black dark:text-white" />,
    skills: ["Node.js", "Express.js", "MongoDB", "Python", "Java"],
  },
  {
    title: "Tools & Other",
    icon: <Terminal className="w-5 h-5 text-black dark:text-white" />,
    skills: ["Git", "GitHub", "Postman", "VS Code", "Vercel"],
  },
];

export default function About() {
  return (
    <section className="w-full py-24 px-6 sm:px-12 relative" id="about">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-black dark:text-white mb-4">
            About Me.
          </h2>
          <div className="h-1 w-12 bg-black dark:bg-white rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Bio Bento Box */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={spring}
            className="lg:col-span-2 bg-white dark:bg-[#0A0A0A] border border-black/10 dark:border-white/10 rounded-3xl p-8 flex flex-col justify-between"
          >
            <div>
              <h3 className="text-xl font-semibold text-black dark:text-white mb-4 flex items-center gap-2">
                <Code2 className="w-5 h-5" /> Who I Am
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                I am a passionate Full-Stack Developer with a deep love for creating beautiful, scalable, and highly performant web applications. With a strong foundation in modern JavaScript frameworks and backend architectures, I bridge the gap between design and robust functionality.
              </p>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed mt-4">
                Beyond coding, I&apos;m constantly exploring new technologies, contributing to open-source, and finding ways to optimize digital experiences.
              </p>
            </div>
            
            <div className="grid grid-cols-3 gap-4 mt-8 pt-8 border-t border-black/5 dark:border-white/5">
              {achievements.map((item, idx) => (
                <div key={idx} className="flex flex-col">
                  <span className="text-3xl font-bold text-black dark:text-white">{item.value}</span>
                  <span className="text-xs text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mt-1">{item.label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Skills Bento Box */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ ...spring, delay: 0.1 }}
            className="lg:col-span-1 bg-white dark:bg-[#0A0A0A] border border-black/10 dark:border-white/10 rounded-3xl p-8"
          >
            <h3 className="text-xl font-semibold text-black dark:text-white mb-6 flex items-center gap-2">
              <Laptop className="w-5 h-5" /> Tech Stack
            </h3>
            
            <div className="flex flex-col gap-6">
              {skillCategories.map((category, idx) => (
                <div key={idx}>
                  <div className="flex items-center gap-2 mb-3">
                    {category.icon}
                    <span className="text-sm font-medium text-black dark:text-white">{category.title}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, i) => (
                      <span key={i} className="text-xs px-2.5 py-1 bg-black/5 dark:bg-white/5 text-zinc-700 dark:text-zinc-300 rounded-lg border border-black/5 dark:border-white/5">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
