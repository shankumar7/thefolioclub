import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Achievements from "@/components/Achievements";
import Skills from "@/components/Skills";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#050505] selection:bg-accent-blue/30 selection:text-accent-cyan">
      {/* Dynamic top bar progress indicator */}
      <Navbar />

      <main className="flex flex-col">
        {/* Sections sequence */}
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Achievements />
        <Skills />
        <Education />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
