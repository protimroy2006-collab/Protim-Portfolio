"use client";

import { motion } from "framer-motion";
import { Send, Briefcase } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import Link from "next/link";

const spring = { type: "spring" as const, stiffness: 100, damping: 20 };

export default function Contact() {
  return (
    <section className="w-full py-24 px-6 sm:px-12 relative" id="contact">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16">
        
        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={spring}
          className="flex-1"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-black dark:text-white mb-6">
            Let&apos;s <span className="text-zinc-500">Connect.</span>
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400 text-lg leading-relaxed mb-10 max-w-md">
            I&apos;m currently looking for new opportunities, whether it&apos;s an internship, a freelance project, or a full-time role. My inbox is always open. Whether you have a question or just want to say hi, I&apos;ll try my best to get back to you!
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="mailto:protimroy2006@gmail.com"
              className="flex items-center justify-center gap-3 w-full sm:w-fit px-6 py-3 rounded-lg bg-black dark:bg-white text-white dark:text-black font-medium hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors"
            >
              <Briefcase size={18} /> Hire Me
            </a>
            <Link
              href="https://github.com/protimroy2006-collab"
              target="_blank"
              className="flex items-center justify-center gap-3 w-full sm:w-fit px-6 py-3 rounded-lg bg-transparent border border-zinc-300 dark:border-zinc-700 text-black dark:text-white font-medium hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
            >
              <FaGithub size={18} /> Connect on GitHub
            </Link>
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ ...spring, delay: 0.1 }}
          className="flex-1 w-full max-w-xl glass-card p-8"
        >
          <form action="https://formsubmit.co/protimroy2006@gmail.com" method="POST" className="flex flex-col gap-6">
            {/* Anti-spam honey pot */}
            <input type="text" name="_honey" style={{ display: "none" }} />
            {/* Disable Captcha */}
            <input type="hidden" name="_captcha" value="false" />
            {/* Success Page removed temporarily to debug FormSubmit */}

            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="text-sm font-mono text-zinc-500 uppercase tracking-wider">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                required
                className="w-full bg-zinc-100 dark:bg-[#111] border border-black/10 dark:border-[#ffffff10] rounded-lg px-4 py-3 text-black dark:text-white focus:outline-none focus:border-zinc-400 transition-colors"
                placeholder="John Doe"
              />
            </div>
            
            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="text-sm font-mono text-zinc-500 uppercase tracking-wider">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                required
                className="w-full bg-zinc-100 dark:bg-[#111] border border-black/10 dark:border-[#ffffff10] rounded-lg px-4 py-3 text-black dark:text-white focus:outline-none focus:border-zinc-400 transition-colors"
                placeholder="john@example.com"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="message" className="text-sm font-mono text-zinc-500 uppercase tracking-wider">Message</label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                className="w-full bg-zinc-100 dark:bg-[#111] border border-black/10 dark:border-[#ffffff10] rounded-lg px-4 py-3 text-black dark:text-white focus:outline-none focus:border-zinc-400 transition-colors resize-none"
                placeholder="Hello Protim, I&apos;d like to discuss..."
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 px-6 py-4 rounded-lg bg-black dark:bg-white text-white dark:text-black font-medium hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors mt-2"
            >
              <Send size={18} /> Send Message
            </button>
          </form>
        </motion.div>

      </div>
    </section>
  );
}
