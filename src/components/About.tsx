"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import { Layers, Zap, Code2, Cpu, Globe2, Coffee, GraduationCap, Users2 } from "lucide-react";

interface PhilosophyCard {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const philosophies: PhilosophyCard[] = [
  {
    icon: <Layers className="w-6 h-6 text-indigo-400" />,
    title: "Clean Architecture",
    description: "Structuring applications for absolute maintainability, separating concerns, and creating highly reusable component trees.",
  },
  {
    icon: <Zap className="w-6 h-6 text-emerald-400" />,
    title: "Performance First",
    description: "Minimizing bundle sizes, optimizing databases/SQL, and employing caching to deliver extremely fast, responsive load times.",
  },
  {
    icon: <Code2 className="w-6 h-6 text-purple-400" />,
    title: "REST API Design",
    description: "Building robust, secure, and predictable API endpoints with middleware validation and clear documentation.",
  },
  {
    icon: <Cpu className="w-6 h-6 text-cyan-400" />,
    title: "State Management",
    description: "Managing complex global frontend application flows seamlessly with state engines like Redux Toolkit and Zustand.",
  },
];

export default function About() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const cardVariants: Variants = {
    hidden: { y: 25, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 80, damping: 12 },
    },
  };

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      {/* Decorative backdrop glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Title */}
        <div className="flex flex-col mb-16">
          <div className="flex items-center gap-2 mb-2 text-xs font-semibold uppercase tracking-widest text-indigo-400">
            <GraduationCap className="w-4 h-4" />
            <span>01 · Biography</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">About Me</h2>
          <div className="h-1 w-12 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full mt-3" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Detailed Paragraphs */}
          <div className="lg:col-span-6 flex flex-col gap-6 text-zinc-300 font-light leading-relaxed text-base sm:text-lg">
            <p>
              I am a passionate Full Stack and Frontend Developer dedicated to building high-quality, high-performance web products. With extensive experience in the MERN stack and Next.js, my focus lies in crafting clean architectural layouts and secure APIs.
            </p>
            <p>
              My professional journey includes building full-featured ERP dashboards, single-window corporate admin modules, and responsive e-commerce setups. I enjoy writing clean, typed TypeScript code and designing optimized relational queries.
            </p>
            <p>
              Whether structuring robust route hierarchies in Next.js or optimizing express backends with Node, I strive to align software solutions with delightful, seamless user experiences.
            </p>

            {/* Quick Stat Blocks */}
            <div className="grid grid-cols-2 gap-4 mt-4">
              <div className="glass-card rounded-xl p-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-400">
                  <Globe2 className="w-5 h-5" />
                </div>
                <div className="flex flex-col">
                  <span className="text-white font-bold text-sm">Calicut</span>
                  <span className="text-zinc-500 text-xs">Kerala, India</span>
                </div>
              </div>

              <div className="glass-card rounded-xl p-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                  <Coffee className="w-5 h-5" />
                </div>
                <div className="flex flex-col">
                  <span className="text-white font-bold text-sm">Active</span>
                  <span className="text-zinc-500 text-xs">For Collaborations</span>
                </div>
              </div>
            </div>
          </div>

          {/* Philosophy / Value Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {philosophies.map((val, idx) => (
              <motion.div
                key={idx}
                variants={cardVariants}
                className="glass-card rounded-2xl p-6 flex flex-col items-start text-left"
              >
                <div className="p-3 bg-white/5 rounded-xl border border-white/5 mb-4 shadow-inner">
                  {val.icon}
                </div>
                <h3 className="text-base font-bold text-white mb-2">{val.title}</h3>
                <p className="text-sm text-zinc-400 leading-relaxed font-light">{val.description}</p>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
