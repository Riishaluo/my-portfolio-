"use client";

import React from "react";
import { Github, Linkedin, ArrowUp } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-white/5 bg-[#09090b]/80 backdrop-blur-md relative z-10 py-12">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Branding & Logo */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left gap-2">
          <a
            href="#"
            className="text-lg font-bold tracking-tight text-white hover:text-indigo-400 transition-colors"
          >
            Rishal<span className="text-indigo-500">.kp</span>
          </a>
          <p className="text-zinc-500 text-xs font-light">
            MERN developer building fast, scalable web products.
          </p>
        </div>

        {/* Links & Socials */}
        <div className="flex flex-col items-center md:items-end gap-4">
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/Riishaluo"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full border border-white/5 bg-white/3 flex items-center justify-center text-zinc-400 hover:text-white hover:border-zinc-300 transition-colors"
              aria-label="GitHub Profile"
            >
              <Github className="w-4.5 h-4.5" />
            </a>
            
            <a
              href="https://linkedin.com/in/muhammed-rishal-kp"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full border border-white/5 bg-white/3 flex items-center justify-center text-zinc-400 hover:text-white hover:border-zinc-300 transition-colors"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-4.5 h-4.5" />
            </a>
          </div>

          <p className="text-zinc-600 text-[11px] font-medium tracking-wide">
            &copy; {currentYear} Muhammed Rishal KP — Designed &amp; built with care.
          </p>
        </div>

      </div>

      {/* Floating Scroll To Top Button */}
      <div className="absolute right-6 -top-5 md:right-12">
        <a
          href="#"
          onClick={handleScrollToTop}
          className="w-10 h-10 rounded-full bg-indigo-500 text-white flex items-center justify-center shadow-lg shadow-indigo-500/20 hover:bg-indigo-600 hover:-translate-y-0.5 active:scale-95 transition-all"
          aria-label="Scroll to top"
        >
          <ArrowUp className="w-5 h-5" />
        </a>
      </div>
    </footer>
  );
}
