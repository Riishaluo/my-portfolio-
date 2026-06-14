"use client";

import React from "react";
import { Mail, Phone, MapPin, Github, Linkedin } from "lucide-react";

interface ContactInfo {
  icon: React.ReactNode;
  label: string;
  value: string;
  href: string;
  colorClass: string;
}

const contactDetails: ContactInfo[] = [
  {
    icon: <Mail className="w-5 h-5 text-indigo-400" />,
    label: "Email",
    value: "riishaluo@gmail.com",
    href: "mailto:riishaluo@gmail.com",
    colorClass: "hover:border-indigo-500/20 hover:shadow-[0_0_15px_rgba(99,102,241,0.05)]",
  },
  {
    icon: <Phone className="w-5 h-5 text-emerald-400" />,
    label: "Phone / WhatsApp",
    value: "+91 95628 83905",
    href: "https://wa.me/919562883905",
    colorClass: "hover:border-emerald-500/20 hover:shadow-[0_0_15px_rgba(16,185,129,0.05)]",
  },
  {
    icon: <MapPin className="w-5 h-5 text-purple-400" />,
    label: "Location",
    value: "Calicut, Kerala, India",
    href: "https://maps.google.com/?q=Calicut,Kerala,India",
    colorClass: "hover:border-purple-500/20 hover:shadow-[0_0_15px_rgba(168,85,247,0.05)]",
  },
];

const socials = [
  {
    icon: <Github className="w-5 h-5" />,
    name: "GitHub",
    href: "https://github.com/Riishaluo",
    color: "hover:text-white hover:border-zinc-300 hover:bg-zinc-800/10",
  },
  {
    icon: <Linkedin className="w-5 h-5" />,
    name: "LinkedIn",
    href: "https://linkedin.com/in/muhammed-rishal-kp",
    color: "hover:text-[#0077b5] hover:border-[#0077b5]/30 hover:bg-[#0077b5]/5",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* Decorative radial blur background */}
      <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col mb-16">
          <div className="flex items-center gap-2 mb-2 text-xs font-semibold uppercase tracking-widest text-indigo-400">
            <Mail className="w-4 h-4" />
            <span>05 · Communication Channel</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Get In Touch</h2>
          <div className="h-1 w-12 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full mt-3" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Direct Info Description & Socials */}
          <div className="lg:col-span-5 flex flex-col gap-10">
            <div className="flex flex-col gap-6">
              <h3 className="text-xl font-bold text-white">Let's build something together</h3>
              <p className="text-zinc-400 font-light leading-relaxed text-sm sm:text-base">
                Have an exciting project layout, full-time engineering role, or freelance contract opportunity? Reach out directly via the options, or drop a message on social platforms. I'm always open to talking tech and collaborations.
              </p>
            </div>

            {/* Social Grid */}
            <div className="flex flex-col gap-4">
              <h4 className="text-zinc-500 text-[10px] uppercase font-bold tracking-wider">Social Pipelines</h4>
              <div className="flex items-center gap-4">
                {socials.map((soc, idx) => (
                  <a
                    key={idx}
                    href={soc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center gap-2 px-4 py-3 rounded-xl border border-white/5 bg-white/3 font-semibold text-xs text-zinc-400 transition-all ${soc.color}`}
                  >
                    {soc.icon}
                    {soc.name}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Dynamic Contact Cards */}
          <div className="lg:col-span-7 flex flex-col gap-5">
            {contactDetails.map((det, idx) => (
              <a
                key={idx}
                href={det.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`glass-card rounded-2xl p-6 flex items-center gap-5 border border-white/5 transition-all duration-300 ${det.colorClass}`}
              >
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center border border-white/5 shadow-inner shrink-0">
                  {det.icon}
                </div>
                <div className="flex flex-col">
                  <span className="text-zinc-500 text-xs uppercase font-bold tracking-wider mb-1">{det.label}</span>
                  <span className="text-white text-base sm:text-lg font-semibold hover:text-indigo-400 transition-colors">{det.value}</span>
                </div>
              </a>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
