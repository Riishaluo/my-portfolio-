"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Briefcase, Calendar, MapPin, ChevronRight, Layers } from "lucide-react";

interface SubProject {
  title: string;
  technologies: string[];
  points: string[];
}

interface Job {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  subProjects: SubProject[];
}

const jobData: Job[] = [
  {
    id: "glidix",
    role: "Full Stack / Frontend Developer",
    company: "Glidix Technologies",
    period: "Present · Kerala, India",
    location: "Kerala, India",
    subProjects: [
      {
        title: "ANATOMI — ERP System",
        technologies: ["Next.js", "TypeScript", "Zustand", "REST APIs"],
        points: [
          "Built highly responsive ERP dashboards with Next.js and TypeScript, increasing user workflow efficiency by 25%.",
          "Integrated robust REST APIs and managed complex client global state using Zustand store patterns.",
          "Implemented secure JWT-based authentication flows and client/server-side protected routing.",
          "Designed and documented modular, highly reusable component structures following atomic principles.",
        ],
      },
      {
        title: "WebTies — Single Window Business Platform",
        technologies: ["Next.js", "TypeScript", "MySQL", "Zustand"],
        points: [
          "Developed end-to-end full-stack features using Next.js App Router API configurations.",
          "Designed optimized MySQL relational database schemas and queries for admin monitoring dashboards.",
          "Built highly interactive admin panels, dynamic content modules, and visual reporting charts.",
          "Managed secure communication layers using clean RESTful service integration patterns.",
        ],
      },
    ],
  },
  {
    id: "bridgeon",
    role: "Full Stack Developer — Intern",
    company: "Bridgeon Solutions",
    period: "Remote",
    location: "Remote",
    subProjects: [
      {
        title: "MERN Projects & Internal Tools",
        technologies: ["React", "Redux", "Node.js", "Express", "MongoDB"],
        points: [
          "Shipped end-to-end features across frontend pages and backend servers for two major internal business systems.",
          "Implemented complex application state systems using Redux Toolkit to maintain stable, persistent UI state.",
          "Built, tested, and consumed REST endpoints using Express routers and custom authorization middleware.",
          "Constructed modular React views utilising customized hooks, increasing component load speeds.",
        ],
      },
    ],
  },
];

export default function Experience() {
  const [activeTab, setActiveTab] = useState(jobData[0].id);

  const selectedJob = jobData.find((job) => job.id === activeTab) || jobData[0];

  return (
    <section id="experience" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col mb-16">
          <div className="flex items-center gap-2 mb-2 text-xs font-semibold uppercase tracking-widest text-indigo-400">
            <Briefcase className="w-4 h-4" />
            <span>02 · Professional Timeline</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Work Experience</h2>
          <div className="h-1 w-12 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full mt-3" />
        </div>

        {/* Timeline Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Company Side Tabs */}
          <div className="lg:col-span-3 flex flex-row lg:flex-col gap-2 overflow-x-auto lg:overflow-x-visible pb-4 lg:pb-0 scrollbar-none border-b lg:border-b-0 lg:border-l border-white/5">
            {jobData.map((job) => {
              const isActive = job.id === activeTab;
              return (
                <button
                  key={job.id}
                  onClick={() => setActiveTab(job.id)}
                  className={`text-left text-sm font-semibold py-3 px-4 rounded-xl lg:rounded-l-none lg:rounded-r-xl transition-all whitespace-nowrap lg:whitespace-normal relative flex items-center justify-between group ${
                    isActive
                      ? "text-indigo-400 bg-indigo-500/5"
                      : "text-zinc-500 hover:text-zinc-300 hover:bg-white/5"
                  }`}
                >
                  <span className="relative z-10">{job.company}</span>
                  {isActive && (
                    <motion.div
                      layoutId="activeTabIndicator"
                      className="absolute left-0 right-0 bottom-0 lg:right-auto lg:bottom-0 lg:top-0 w-full h-0.5 lg:h-auto lg:w-0.5 bg-gradient-to-t from-indigo-500 to-purple-500"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                  <ChevronRight className={`w-4 h-4 text-indigo-400 hidden lg:block transition-transform duration-300 ${
                    isActive ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-2 group-hover:opacity-50"
                  }`} />
                </button>
              );
            })}
          </div>

          {/* Job Details Content Pane */}
          <div className="lg:col-span-9 glass-card rounded-2xl p-6 sm:p-8 min-h-[400px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedJob.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25 }}
                className="flex flex-col h-full"
              >
                {/* Heading details */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/5 pb-6 mb-6">
                  <div>
                    <h3 className="text-xl font-bold text-white leading-snug">
                      {selectedJob.role}{" "}
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">
                        @ {selectedJob.company}
                      </span>
                    </h3>
                    
                    <div className="flex flex-wrap items-center gap-4 mt-2.5 text-zinc-500 text-xs sm:text-sm">
                      <span className="flex items-center gap-1.5 font-medium">
                        <Calendar className="w-3.5 h-3.5 text-indigo-400" />
                        {selectedJob.period}
                      </span>
                      <span className="flex items-center gap-1.5 font-medium">
                        <MapPin className="w-3.5 h-3.5 text-purple-400" />
                        {selectedJob.location}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Sub-Projects timeline list */}
                <div className="flex flex-col gap-8">
                  {selectedJob.subProjects.map((sub, sIdx) => (
                    <div key={sIdx} className="flex flex-col items-start">
                      {/* Project Subtitle Header */}
                      <div className="flex flex-wrap items-center gap-3 mb-4">
                        <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/5 flex items-center justify-center text-indigo-400">
                          <Layers className="w-4 h-4" />
                        </div>
                        <h4 className="text-base font-bold text-zinc-200">{sub.title}</h4>
                      </div>

                      {/* Tech stack badge pills */}
                      <div className="flex flex-wrap gap-2 mb-4 ml-0 sm:ml-11">
                        {sub.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 text-[11px] font-semibold text-indigo-300 bg-indigo-500/5 border border-indigo-500/10 rounded-md"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* Detail points bullet list */}
                      <ul className="space-y-3.5 text-zinc-400 text-sm font-light leading-relaxed list-none ml-0 sm:ml-11">
                        {sub.points.map((pt, pIdx) => (
                          <li key={pIdx} className="flex items-start gap-2.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 mt-2 shrink-0 animate-pulse" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
}
