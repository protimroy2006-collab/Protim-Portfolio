import Link from "next/link";
import { Mail } from "lucide-react";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="w-full bg-background border-t border-black/5 dark:border-white/5 py-12 px-6 sm:px-12 mt-20">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex flex-col items-center md:items-start">
          <Link href="/" className="text-2xl font-heading font-bold text-black dark:text-white mb-2">
            PROTIM<span className="text-accent-blue">.</span>
          </Link>
          <p className="text-sm text-text-secondary text-center md:text-left max-w-sm">
            Protim Chandra Roy
            <br />
            Full-Stack Developer | Java Developer | Python Developer
            <br />
            Founder of DEVELOPP STUDIO
          </p>
        </div>

        <div className="flex flex-col items-center md:items-end gap-4">
          <div className="flex gap-4">
            <Link href="https://github.com/protimroy2006-collab" target="_blank" className="p-2 bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 rounded-full transition-colors text-text-secondary hover:text-black dark:hover:text-white">
              <FaGithub size={20} />
            </Link>
            <Link href="https://www.linkedin.com/in/protim-chandra-roy-6b8a1931a/" target="_blank" className="p-2 bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 rounded-full transition-colors text-text-secondary hover:text-black dark:hover:text-white">
              <FaLinkedin size={20} />
            </Link>
            <a href="mailto:protimroy2006@gmail.com" className="p-2 bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 rounded-full transition-colors text-text-secondary hover:text-black dark:hover:text-white">
              <Mail size={20} />
            </a>
          </div>
          <p className="text-sm text-text-secondary font-medium tracking-widest text-center md:text-right">
            CODE &bull; CREATE &bull; EVOLVE
          </p>
          <p className="text-xs text-text-secondary/60">
            &copy; {new Date().getFullYear()} Protim Chandra Roy. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
