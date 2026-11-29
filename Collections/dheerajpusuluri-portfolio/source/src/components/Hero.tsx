"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { ArrowDown, Code2, Shield, Radio, Terminal } from "lucide-react";

export default function Hero() {
  const [mounted, setMounted] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track mouse coordinates for glow effect
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    setMounted(true);
    
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const { left, top } = containerRef.current.getBoundingClientRect();
      mouseX.set(e.clientX - left);
      mouseY.set(e.clientY - top);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({
        top: el.offsetTop - 80,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen w-full flex items-center justify-center bg-background-deep overflow-hidden pt-24 md:pt-0"
    >
      {/* Subtle animated grid */}
      <div className="absolute inset-0 tech-grid opacity-[0.06] pointer-events-none" />

      {/* Ambient follow-mouse light glow */}
      <motion.div
        className="absolute w-[600px] h-[600px] rounded-full glow-orb bg-radial from-accent-blue/15 via-transparent to-transparent opacity-60 pointer-events-none hidden md:block"
        style={{
          left: useMotionTemplate`${mouseX}px`,
          top: useMotionTemplate`${mouseY}px`,
          transform: "translate(-50%, -50%)",
        }}
      />

      {/* Static side glow orbs */}
      <div className="absolute top-1/4 left-1/4 w-[350px] h-[350px] rounded-full bg-accent-blue/5 glow-orb animate-pulse-glow" />
      <div className="absolute bottom-1/4 right-1/4 w-[350px] h-[350px] rounded-full bg-accent-violet/5 glow-orb animate-pulse-glow" style={{ animationDelay: "-3s" }} />

      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">
        
        {/* Story Text Side */}
        <div className="lg:col-span-7 flex flex-col items-start text-left order-2 lg:order-1">
          {/* Tagline / Subtitle */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full glass-card mb-6"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-cyan opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-cyan"></span>
            </span>
            <span className="font-mono text-[10px] tracking-widest uppercase text-zinc-400">
              Active / Tech Innovator
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display font-bold text-4xl sm:text-5xl md:text-6xl tracking-tight text-white leading-[1.1] mb-6"
          >
            Hi, I&apos;m{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-accent-cyan to-accent-blue">
              Dheeraj Pusuluri
            </span>
          </motion.h1>

          {/* Role pill indicators */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-wrap gap-2.5 mb-8"
          >
            {["Engineer", "Builder", "Leader", "Creator"].map((role, idx) => (
              <span
                key={role}
                className="px-4 py-1 border border-zinc-800/80 bg-zinc-950/40 rounded-full font-display text-xs tracking-wide text-zinc-300"
              >
                {role}
              </span>
            ))}
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="font-sans text-base md:text-lg text-zinc-400 leading-relaxed max-w-xl mb-10"
          >
            Building intelligent systems, developing impactful software, and transforming ideas into meaningful solutions through technology, innovation, and leadership.
          </motion.p>

          {/* Action CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
          >
            <button
              onClick={() => handleScrollTo("projects")}
              className="px-8 py-3.5 bg-accent-blue hover:bg-accent-blue/90 text-white rounded-full font-display text-sm font-semibold tracking-wide transition-all shadow-[0_4px_20px_rgba(0,102,255,0.3)] hover:shadow-[0_4px_30px_rgba(0,102,255,0.5)] transform hover:-translate-y-0.5 cursor-pointer text-center"
            >
              View Projects
            </button>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3.5 border border-zinc-800 hover:border-zinc-700 bg-zinc-950/30 hover:bg-zinc-950/60 text-white rounded-full font-display text-sm font-medium tracking-wide transition-all hover:shadow-[0_4px_15px_rgba(255,255,255,0.03)] text-center"
            >
              Download Resume
            </a>
            <button
              onClick={() => handleScrollTo("contact")}
              className="px-8 py-3.5 border border-zinc-800 hover:border-accent-blue/30 text-zinc-400 hover:text-white rounded-full font-display text-sm font-medium tracking-wide transition-all text-center cursor-pointer"
            >
              Contact Me
            </button>
          </motion.div>
        </div>

        {/* Photograph Side */}
        <div className="lg:col-span-5 flex justify-center order-1 lg:order-2">
          {/* Framed Photograph container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative w-72 h-96 sm:w-80 sm:h-[420px] rounded-3xl overflow-hidden glass-card p-2 group"
          >
            {/* Inner Border glow */}
            <div className="absolute inset-0 border border-white/5 group-hover:border-accent-blue/20 rounded-3xl transition-all duration-700 pointer-events-none z-20" />
            
            {/* Blends naturally background gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-background-deep via-transparent to-transparent z-10 pointer-events-none" />

            <div className="relative w-full h-full rounded-2xl overflow-hidden bg-zinc-950">
              {mounted ? (
                <Image
                  src="/dheeraj.jpg"
                  alt="Dheeraj Pusuluri"
                  fill
                  priority
                  className="object-cover object-center grayscale hover:grayscale-0 contrast-[1.05] transition-all duration-700 ease-in-out scale-100 group-hover:scale-105"
                  sizes="(max-w-768px) 100vw, 350px"
                />
              ) : (
                <div className="w-full h-full bg-zinc-900 animate-pulse" />
              )}
            </div>

            {/* Embedded overlays / floating indicators (premium micro-detail) */}
            <div className="absolute bottom-6 left-6 z-20 flex flex-col gap-1.5">
              <span className="font-mono text-[9px] tracking-wider text-zinc-400 uppercase">
                SYSTEM LOG
              </span>
              <span className="font-display font-medium text-xs text-white">
                Dheeraj Pusuluri
              </span>
            </div>
            
            <div className="absolute top-6 right-6 z-20 flex gap-2">
              <span className="p-1.5 rounded-md bg-zinc-900/80 border border-white/5 backdrop-blur-md">
                <Code2 className="w-3.5 h-3.5 text-accent-cyan" />
              </span>
              <span className="p-1.5 rounded-md bg-zinc-900/80 border border-white/5 backdrop-blur-md">
                <Shield className="w-3.5 h-3.5 text-accent-blue" />
              </span>
            </div>
          </motion.div>
        </div>

      </div>

      {/* Down arrow link indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 cursor-pointer opacity-60 hover:opacity-100 transition-opacity" onClick={() => handleScrollTo("about")}>
        <span className="font-mono text-[9px] tracking-widest text-zinc-500 uppercase">
          SCROLL
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <ArrowDown className="w-4 h-4 text-zinc-400" />
        </motion.div>
      </div>
    </section>
  );
}
