import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col justify-between selection:bg-indigo-500/30 selection:text-white">
      {/* Interactive Navigation */}
      <Navbar />

      <main className="flex-grow">
        {/* Hero Banner Section */}
        <Hero />

        {/* Biography Section */}
        <About />

        {/* Experience Timeline Section */}
        <Experience />

        {/* Engineering Projects Grid */}
        <Projects />

        {/* Technical Competencies Section */}
        <Skills />

        {/* Message / Social Channels Section */}
        <Contact />
      </main>

      {/* Website Footer */}
      <Footer />
    </div>
  );
}
