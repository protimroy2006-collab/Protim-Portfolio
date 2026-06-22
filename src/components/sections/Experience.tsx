"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Briefcase, GraduationCap, Award, Calendar } from "lucide-react";

const spring = { type: "spring" as const, stiffness: 100, damping: 20 };

const experienceData = [
  {
    title: "Software Development Intern",
    organization: "AZMTH LABS PVT LTD",
    period: "Present",
    description: "Building scalable web applications, optimizing frontend performance, and ensuring seamless backend communication.",
  }
];

const educationData = [
  {
    title: "B.Tech in Computer Science and Engineering",
    organization: "JIS University",
    period: "Class of 2029",
    description: "Currently pursuing my Bachelor's degree with a focus on core computer science concepts and modern software development.",
  }
];

const certificationData = [
  {
    title: "MERN Stack Web Dev",
    organization: "TuteDude",
    period: "2023",
    description: "Comprehensive training in building full-stack web applications using MongoDB, Express, React, and Node.js.",
  },
  {
    title: "Internship Certificate in AI/ML",
    organization: "EduSkill AICTE by GDG",
    period: "2024",
    description: "Hands-on experience with Google AI/ML tools and real-world project integration.",
  },
  {
    title: "Python, Java & DSA",
    organization: "TuteDude",
    period: "2023",
    description: "Deep dive into Data Structures and Algorithms using Java and Python.",
  }
];

export default function Experience() {
  const [activeTab, setActiveTab] = useState<"experience" | "education" | "certifications">("experience");

  const getActiveData = () => {
    switch (activeTab) {
      case "experience": return experienceData;
      case "education": return educationData;
      case "certifications": return certificationData;
    }
  };

  return (
    <section className="w-full py-24 px-6 sm:px-12 relative" id="experience">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-black dark:text-white mb-4">
            Background.
          </h2>
          <div className="h-1 w-12 bg-black dark:bg-white rounded-full mx-auto"></div>
        </motion.div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {[
            { id: "experience", label: "Experience", icon: <Briefcase className="w-4 h-4" /> },
            { id: "education", label: "Education", icon: <GraduationCap className="w-4 h-4" /> },
            { id: "certifications", label: "Certifications", icon: <Award className="w-4 h-4" /> },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? "bg-black dark:bg-white text-white dark:text-black"
                  : "bg-white dark:bg-[#0A0A0A] border border-black/10 dark:border-white/10 text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white hover:border-black/20 dark:hover:border-white/20"
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="relative min-h-[400px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="flex flex-col gap-6"
            >
              {getActiveData().map((item, idx) => (
                <div 
                  key={idx}
                  className="bg-white dark:bg-[#0A0A0A] border border-black/10 dark:border-white/10 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row gap-6 items-start hover:border-black/20 dark:hover:border-white/20 transition-colors"
                >
                  <div className="flex-shrink-0 bg-black/5 dark:bg-white/5 p-4 rounded-xl">
                    {activeTab === "experience" && <Briefcase className="w-6 h-6 text-black dark:text-white" />}
                    {activeTab === "education" && <GraduationCap className="w-6 h-6 text-black dark:text-white" />}
                    {activeTab === "certifications" && <Award className="w-6 h-6 text-black dark:text-white" />}
                  </div>
                  
                  <div className="flex-grow">
                    <h3 className="text-xl font-bold text-black dark:text-white mb-1">{item.title}</h3>
                    <div className="text-zinc-600 dark:text-zinc-400 font-medium mb-4">{item.organization}</div>
                    <p className="text-zinc-600 dark:text-zinc-500 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex-shrink-0 flex items-center gap-2 text-zinc-600 dark:text-zinc-500 text-sm font-mono bg-black/5 dark:bg-white/5 px-3 py-1.5 rounded-lg">
                    <Calendar className="w-4 h-4" />
                    {item.period}
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
