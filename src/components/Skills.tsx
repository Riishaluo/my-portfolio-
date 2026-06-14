"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import { Code, Server, Database, Cloud, Sparkles, Terminal } from "lucide-react";

interface SkillItem {
  name: string;
  level: "Expert" | "Advanced" | "Intermediate";
  pct: number; // For rendering visual meter
}

interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  skills: SkillItem[];
}

const skillCategories: SkillCategory[] = [
  {
    title: "Frontend Development",
    icon: <Code className="w-5 h-5 text-indigo-400" />,
    skills: [
      { name: "React / Next.js", level: "Expert", pct: 95 },
      { name: "TypeScript", level: "Advanced", pct: 90 },
      { name: "JavaScript (ES6+)", level: "Expert", pct: 95 },
      { name: "Tailwind CSS", level: "Expert", pct: 95 },
      { name: "HTML5 & CSS3", level: "Expert", pct: 95 },
    ],
  },
  {
    title: "Backend & Systems",
    icon: <Server className="w-5 h-5 text-purple-400" />,
    skills: [
      { name: "Node.js", level: "Advanced", pct: 90 },
      { name: "Express.js", level: "Advanced", pct: 90 },
      { name: "REST API Design", level: "Expert", pct: 95 },
      { name: "JWT / Session Auth", level: "Advanced", pct: 88 },
    ],
  },
  {
    title: "Databases & State",
    icon: <Database className="w-5 h-5 text-emerald-400" />,
    skills: [
      { name: "MongoDB", level: "Advanced", pct: 88 },
      { name: "SQL (MySQL)", level: "Advanced", pct: 85 },
      { name: "Zustand", level: "Expert", pct: 92 },
      { name: "Redux / Toolkit", level: "Advanced", pct: 88 },
    ],
  },
  {
    title: "Cloud & Dev Tools",
    icon: <Cloud className="w-5 h-5 text-cyan-400" />,
    skills: [
      { name: "Git & GitHub", level: "Expert", pct: 95 },
      { name: "AWS", level: "Intermediate", pct: 70 },
      { name: "Azure", level: "Intermediate", pct: 68 },
      { name: "Cloudinary", level: "Advanced", pct: 85 },
    ],
  },
];

export default function Skills() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12 },
    },
  };

  const cardVariants: Variants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 90, damping: 14 },
    },
  };

  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col mb-16">
          <div className="flex items-center gap-2 mb-2 text-xs font-semibold uppercase tracking-widest text-indigo-400">
            <Terminal className="w-4 h-4" />
            <span>04 · Tools & Competencies</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Technical Skills</h2>
          <div className="h-1 w-12 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full mt-3" />
        </div>

        {/* Skill Card Categories Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {skillCategories.map((cat, catIdx) => (
            <motion.div
              key={catIdx}
              variants={cardVariants}
              className="glass-card rounded-2xl p-6 sm:p-8"
            >
              {/* Category Header */}
              <div className="flex items-center gap-3.5 border-b border-white/5 pb-4 mb-6">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center border border-white/5 shadow-inner">
                  {cat.icon}
                </div>
                <h3 className="text-lg font-bold text-white tracking-wide">{cat.title}</h3>
                <span className="ml-auto flex items-center gap-1 text-[10px] text-zinc-500 font-bold uppercase tracking-wider">
                  <Sparkles className="w-3 h-3 text-indigo-400" />
                  Stack Verified
                </span>
              </div>

              {/* Skills List */}
              <div className="flex flex-col gap-5">
                {cat.skills.map((skill, sIdx) => (
                  <div key={sIdx} className="flex flex-col gap-2 group">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-semibold text-zinc-300 group-hover:text-white transition-colors">
                        {skill.name}
                      </span>
                      <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md ${
                        skill.level === "Expert" 
                          ? "text-emerald-400 bg-emerald-500/5 border border-emerald-500/10" 
                          : skill.level === "Advanced"
                          ? "text-indigo-400 bg-indigo-500/5 border border-indigo-500/10"
                          : "text-amber-400 bg-amber-500/5 border border-amber-500/10"
                      }`}>
                        {skill.level}
                      </span>
                    </div>

                    {/* Progress slider bar */}
                    <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.pct}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className={`h-full rounded-full ${
                          catIdx === 0
                            ? "bg-gradient-to-r from-indigo-500 to-indigo-400"
                            : catIdx === 1
                            ? "bg-gradient-to-r from-purple-500 to-purple-400"
                            : catIdx === 2
                            ? "bg-gradient-to-r from-emerald-500 to-emerald-400"
                            : "bg-gradient-to-r from-cyan-500 to-cyan-400"
                        }`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
