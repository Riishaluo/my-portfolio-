"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, Sparkles, FolderGit2 } from "lucide-react";

interface Project {
  id: string;
  title: string;
  category: "Full Stack" | "Backend" | "SaaS";
  description: string;
  stack: string[];
  github: string;
  illustration: React.ReactNode;
}

const projectsData: Project[] = [
  {
    id: "skill-verse",
    title: "Skill Verse — Skill Sharing Platform",
    category: "Full Stack",
    description: "A MERN networking platform enabling users to share skills, post feeds, schedule premium tutoring events, and process payments. Features custom profiles, real-time feedback, follow mechanics, and a comprehensive admin control hub.",
    stack: ["MongoDB", "Express.js", "React", "Node.js", "Tailwind CSS", "JWT"],
    github: "https://github.com/Riishaluo",
    illustration: (
      <svg className="w-full h-full text-indigo-400/20" viewBox="0 0 400 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="400" height="200" rx="12" fill="#0c0c14" />
        <circle cx="200" cy="100" r="50" stroke="#6366f1" strokeWidth="2" strokeDasharray="5 5" />
        <circle cx="100" cy="60" r="30" fill="rgba(99, 102, 241, 0.15)" stroke="#6366f1" strokeWidth="1" />
        <circle cx="300" cy="60" r="30" fill="rgba(16, 185, 129, 0.1)" stroke="#10b981" strokeWidth="1" />
        <circle cx="200" cy="150" r="25" fill="rgba(168, 85, 247, 0.1)" stroke="#a855f7" strokeWidth="1" />
        <path d="M120 75 L160 90" stroke="#6366f1" strokeWidth="1.5" />
        <path d="M280 75 L240 90" stroke="#10b981" strokeWidth="1.5" />
        <path d="M200 125 L200 100" stroke="#a855f7" strokeWidth="1.5" />
        <text x="200" y="104" fill="#ffffff" fontSize="12" fontWeight="bold" textAnchor="middle">SKILL</text>
        <text x="200" y="154" fill="#a855f7" fontSize="8" fontWeight="bold" textAnchor="middle">PAYMENTS</text>
        <text x="100" y="64" fill="#6366f1" fontSize="9" fontWeight="bold" textAnchor="middle">USER A</text>
        <text x="300" y="64" fill="#10b981" fontSize="9" fontWeight="bold" textAnchor="middle">USER B</text>
      </svg>
    ),
  },
  {
    id: "mrwatches",
    title: "MRWATCHES — E-commerce Platform",
    category: "Backend",
    description: "An end-to-end commerce dashboard with checkout flows, cart management, active couponing models, and razorpay payment integration. Supported by server-side EJS rendering and custom order tracking controllers.",
    stack: ["Node.js", "Express.js", "MongoDB", "EJS", "Session Auth", "Razorpay"],
    github: "https://github.com/Riishaluo",
    illustration: (
      <svg className="w-full h-full text-purple-400/20" viewBox="0 0 400 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="400" height="200" rx="12" fill="#100b1a" />
        <circle cx="200" cy="100" r="45" fill="none" stroke="#a855f7" strokeWidth="2" />
        <line x1="200" y1="100" x2="200" y2="70" stroke="#a855f7" strokeWidth="2" strokeLinecap="round" />
        <line x1="200" y1="100" x2="230" y2="100" stroke="#10b981" strokeWidth="2" strokeLinecap="round" />
        <rect x="50" y="40" width="80" height="12" rx="4" fill="rgba(255,255,255,0.05)" />
        <rect x="50" y="60" width="60" height="8" rx="3" fill="rgba(255,255,255,0.03)" />
        <rect x="270" y="130" width="80" height="30" rx="6" fill="rgba(168, 85, 247, 0.1)" stroke="#a855f7" strokeWidth="1" />
        <text x="310" y="149" fill="#a855f7" fontSize="9" fontWeight="bold" textAnchor="middle">BUY NOW</text>
        <circle cx="310" cy="50" r="15" fill="rgba(16, 185, 129, 0.15)" />
        <text x="310" y="53" fill="#10b981" fontSize="10" fontWeight="bold" textAnchor="middle">$</text>
      </svg>
    ),
  },
  {
    id: "dine-flow",
    title: "Dine-Flow — Restaurant SaaS",
    category: "SaaS",
    description: "A collaborative restaurant management platform equipped with granular multi-role dashboards (admin, chef, waiter), real-time order tracking modules, premium monthly subscriptions, and deep analytic report pipelines.",
    stack: ["React", "TypeScript", "Redux", "Node.js", "MongoDB", "Stripe"],
    github: "https://github.com/Riishaluo",
    illustration: (
      <svg className="w-full h-full text-emerald-400/20" viewBox="0 0 400 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="400" height="200" rx="12" fill="#08140f" />
        <rect x="40" y="40" width="140" height="120" rx="8" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.05)" />
        <rect x="220" y="40" width="140" height="120" rx="8" fill="rgba(16, 185, 129, 0.05)" stroke="#10b981" strokeWidth="1" />
        <circle cx="70" cy="70" r="12" fill="rgba(99,102,241,0.2)" />
        <rect x="95" y="62" width="60" height="6" rx="2" fill="rgba(255,255,255,0.05)" />
        <rect x="95" y="72" width="40" height="4" rx="2" fill="rgba(255,255,255,0.03)" />
        <circle cx="250" cy="70" r="12" fill="rgba(16,185,129,0.2)" />
        <rect x="275" y="62" width="60" height="6" rx="2" fill="rgba(255,255,255,0.05)" />
        <rect x="275" y="72" width="40" height="4" rx="2" fill="rgba(255,255,255,0.03)" />
        <line x1="180" y1="100" x2="220" y2="100" stroke="#10b981" strokeWidth="1.5" strokeDasharray="3 3" />
        <polygon points="215,96 223,100 215,104" fill="#10b981" />
        <text x="110" y="130" fill="rgba(255,255,255,0.3)" fontSize="8" fontWeight="medium" textAnchor="middle">KITCHEN PENDING</text>
        <text x="290" y="130" fill="#10b981" fontSize="8" fontWeight="bold" textAnchor="middle">DELIVERED STATUS</text>
      </svg>
    ),
  },
];

type FilterType = "All" | "Full Stack" | "Backend" | "SaaS";

export default function Projects() {
  const [filter, setFilter] = useState<FilterType>("All");

  const filteredProjects = projectsData.filter(
    (project) => filter === "All" || project.category === filter
  );

  const categories: FilterType[] = ["All", "Full Stack", "Backend", "SaaS"];

  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-16">
          <div className="flex flex-col">
            <div className="flex items-center gap-2 mb-2 text-xs font-semibold uppercase tracking-widest text-indigo-400">
              <FolderGit2 className="w-4 h-4" />
              <span>03 · Software Engineering</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Recent Projects</h2>
            <div className="h-1 w-12 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full mt-3" />
          </div>

          {/* Tag Category Filters */}
          <div className="flex flex-wrap items-center gap-2 bg-[#0d0d12]/60 p-1.5 rounded-xl border border-white/5 backdrop-blur-md">
            {categories.map((cat) => {
              const isActive = filter === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`text-xs font-semibold px-4 py-2 rounded-lg transition-all ${
                    isActive
                      ? "text-white bg-indigo-500 shadow-md shadow-indigo-500/10"
                      : "text-zinc-400 hover:text-zinc-200 hover:bg-white/5"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={project.id}
                className="glass-card rounded-2xl overflow-hidden flex flex-col h-full group"
              >
                {/* Visual Cover (Illustrations) */}
                <div className="relative aspect-[2/1] overflow-hidden border-b border-white/5 p-1 bg-[#0a0a0f] flex items-center justify-center group-hover:scale-[1.02] transition-transform duration-300">
                  {project.illustration}
                  <div className="absolute top-3 right-3 glass px-2 py-1 rounded-md text-[10px] font-bold text-white border border-white/10 uppercase tracking-widest flex items-center gap-1 shadow-md">
                    <Sparkles className="w-2.5 h-2.5 text-indigo-400" />
                    {project.category}
                  </div>
                </div>

                {/* Project Details */}
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-lg font-bold text-white mb-2.5 group-hover:text-indigo-400 transition-colors">
                    {project.title}
                  </h3>
                  
                  <p className="text-zinc-400 text-xs sm:text-sm font-light leading-relaxed mb-6 flex-grow">
                    {project.description}
                  </p>

                  {/* Tech stack badge list */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 text-[10px] font-semibold text-zinc-400 bg-white/5 border border-white/5 rounded-md"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Links footer */}
                  <div className="flex items-center gap-4 border-t border-white/5 pt-4 mt-auto">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-400 hover:text-white transition-colors group-hover:text-indigo-400"
                    >
                      <Github className="w-4 h-4" />
                      View Repository Code
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
