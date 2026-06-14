"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import { ArrowRight, Mail, Terminal, FileCode, Play, Sparkles, MapPin } from "lucide-react";

export default function Hero() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15,
      },
    },
  };

  const editorCode = `// Clean Architecture Controller
import { Controller, Post, Body } from '@nestjs/common';
import { ProjectService } from './project.service';

@Controller('projects')
export class ProjectController {
  constructor(private service: ProjectService) {}

  @Post('deploy')
  async ship(@Body() dto: DeployDto) {
    return this.service.deployToCloud(dto);
  }
}`;

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center z-10">
        
        {/* Text / Intro Column */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7 flex flex-col items-start text-left"
        >
          {/* Availability Badge */}

          {/* Name */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white mb-4 leading-none"
          >
            Muhammed Rishal <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-emerald-400">KP</span>
          </motion.h1>

          {/* Title */}
          <motion.h2
            variants={itemVariants}
            className="text-xl sm:text-2xl font-semibold text-zinc-300 mb-6"
          >
            MERN Developer building <span className="text-indigo-400 font-bold">fast, scalable</span> web products.
          </motion.h2>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="text-base sm:text-lg text-zinc-400 max-w-xl mb-8 leading-relaxed font-light"
          >
            I design and ship full-stack applications with Next.js, React, TypeScript and Node — focused on clean architecture, REST API design, and performance optimization.
          </motion.p>

          {/* Location details */}
          <motion.div
            variants={itemVariants}
            className="flex items-center gap-2 text-zinc-500 text-sm mb-8 font-medium"
          >
            <MapPin className="w-4 h-4 text-indigo-400/80" />
            <span>Calicut, Kerala, India</span>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto"
          >
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2 text-sm font-bold px-6 py-3.5 rounded-xl bg-gradient-to-r from-indigo-500 via-indigo-600 to-purple-600 text-white hover:from-indigo-600 hover:to-purple-700 shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/35 hover:-translate-y-0.5 active:scale-98 transition-all duration-300 group"
            >
              View Work
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 text-sm font-semibold px-6 py-3.5 rounded-xl border border-white/10 text-zinc-300 bg-white/5 hover:bg-white/10 hover:text-white hover:border-white/20 active:scale-98 transition-all"
            >
              <Mail className="w-4 h-4" />
              Contact Me
            </a>
          </motion.div>
        </motion.div>

        {/* Visual Mockup Editor Column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, x: 20 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.6, type: "spring", stiffness: 80 }}
          className="lg:col-span-5 w-full relative hidden sm:block"
        >
          {/* Decorative glowing gradient backdrops */}
          <div className="absolute -top-12 -left-12 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-12 -right-12 w-64 h-64 bg-emerald-500/800 bg-emerald-500/5 rounded-full blur-3xl" />

          {/* Glassmorphic Editor Card */}
          <div className="relative glass-card rounded-2xl overflow-hidden border border-white/10 shadow-2xl flex flex-col font-mono text-xs">
            {/* Editor Top Bar */}
            <div className="flex items-center justify-between px-4 py-3 bg-[#0d0d12]/90 border-b border-white/5">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-rose-500/70" />
                <span className="w-3 h-3 rounded-full bg-amber-500/70" />
                <span className="w-3 h-3 rounded-full bg-emerald-500/70" />
              </div>
              <div className="flex items-center gap-2 text-zinc-500 text-[10px]">
                <FileCode className="w-3.5 h-3.5 text-indigo-400" />
                <span>project.controller.ts</span>
              </div>
              <div className="w-12"></div>
            </div>

            {/* Editor Content Area */}
            <div className="p-5 overflow-x-auto bg-[#0a0a0f]/80 text-zinc-300 leading-relaxed max-h-[300px]">
              <pre className="font-mono text-zinc-400">
                {editorCode.split("\n").map((line, idx) => {
                  // Basic syntax coloring
                  let styledLine = line
                    .replace(/(@Controller|@Post|@Body|constructor|async)/g, '<span class="text-indigo-400">$1</span>')
                    .replace(/(import|from|export|class|private)/g, '<span class="text-purple-400">$1</span>')
                    .replace(/(ProjectService|ProjectController|DeployDto)/g, '<span class="text-emerald-400">$1</span>')
                    .replace(/(\/\/.+)/g, '<span class="text-zinc-600 italic">$1</span>')
                    .replace(/('projects'|'deploy'|'\.\/project\.service'|'@nestjs\/common')/g, '<span class="text-amber-300">$1</span>');

                  return (
                    <div key={idx} className="flex gap-4">
                      <span className="w-4 text-zinc-600 text-right select-none text-[10px]">{idx + 1}</span>
                      <span dangerouslySetInnerHTML={{ __html: styledLine || "&nbsp;" }} />
                    </div>
                  );
                })}
              </pre>
            </div>

            {/* Command Line Terminal Drawer */}
            <div className="border-t border-white/5 bg-[#09090d]">
              <div className="flex items-center gap-2 px-4 py-2 bg-[#060609] border-b border-white/5 text-[10px] text-zinc-500 font-bold">
                <Terminal className="w-3.5 h-3.5 text-emerald-400" />
                <span>TERMINAL</span>
                <span className="ml-auto flex items-center gap-1.5 text-emerald-500">
                  <Play className="w-2.5 h-2.5 fill-current" /> RUNNING
                </span>
              </div>
              <div className="p-4 text-zinc-400 text-[11px] leading-6">
                <div className="flex gap-2">
                  <span className="text-indigo-400 font-bold">~</span>
                  <span>npm run deploy</span>
                </div>
                <div className="text-zinc-500 font-light ml-3">
                  <div>&gt; my-portfolio@0.1.0 deploy</div>
                  <div>&gt; next build && pm2 reload all</div>
                </div>
                <div className="text-emerald-400 font-medium ml-3 mt-1 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                  <span>✓ Optimized bundle generated. Production build deployed successfully!</span>
                </div>
              </div>
            </div>
          </div>

          {/* Code Floating Icon badges */}
          <div className="absolute -bottom-6 -left-6 glass border border-white/10 rounded-xl p-3 shadow-lg flex items-center gap-3 animate-float">
            <div className="w-10 h-10 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 font-bold text-lg">
              M
            </div>
            <div className="flex flex-col">
              <span className="text-white font-bold text-xs">MERN Stack</span>
              <span className="text-zinc-500 text-[10px]">Scalable Architecture</span>
            </div>
          </div>
          
          <div className="absolute -top-6 -right-6 glass border border-white/10 rounded-xl p-3 shadow-lg flex items-center gap-3 animate-float [animation-delay:2s]">
            <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 font-bold text-lg">
              N
            </div>
            <div className="flex flex-col">
              <span className="text-white font-bold text-xs">Next.js 15+</span>
              <span className="text-zinc-500 text-[10px]">App Router & React 19</span>
            </div>
          </div>
        </motion.div>
        
      </div>
    </section>
  );
}
