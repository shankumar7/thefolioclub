"use client";

import React, { useState, useEffect } from "react";
import { motion, useAnimation } from "framer-motion";
import { Trophy, Users, Award, Star, Flame, Sparkles } from "lucide-react";

interface Milestone {
  title: string;
  sub: string;
  description: string;
  icon: React.ReactNode;
}

const milestones: Milestone[] = [
  {
    title: "CodeStorm Winner",
    sub: "1st Place / National Level Hackathon",
    description:
      "Secured top place among national teams during a 36-hour sprint by showcasing SecureNodeX, our certificate-driven security model for edge IoT environments.",
    icon: <Trophy className="w-5 h-5 text-accent-cyan" />,
  },
  {
    title: "Smart India Hackathon (SIH) Winner",
    sub: "1st Place / Internal Nomination",
    description:
      "Elected first-place team winner within our college campus round for TechBow, our autonomous quadruped companion surveillance robot model.",
    icon: <Flame className="w-5 h-5 text-accent-blue" />,
  },
  {
    title: "Siddhartha Academy Winner",
    sub: "2nd Place / Project Expo",
    description:
      "Awarded second place at the Vijayawada Project Expo, presenting kinematic models of home automation robots to industry panellists.",
    icon: <Award className="w-5 h-5 text-accent-violet" />,
  },
  {
    title: "Student Tribe Featured Artist",
    sub: "Visual Doodle Merchandising",
    description:
      "Recognized and featured on campus circles for designing a custom doodle T-shirt line, scaling local brand identity and merchandising.",
    icon: <Star className="w-5 h-5 text-amber-500" />,
  },
  {
    title: "Street Cause Board VP",
    sub: "Student Leadership & Outreach",
    description:
      "Elected Vice President of our Street Cause college chapter, executing local social projects and leading a board of student coordinators.",
    icon: <Sparkles className="w-5 h-5 text-emerald-500" />,
  },
];

// Custom Simple Counter Component
function AnimatedCounter({ value, duration = 2 }: { value: number; duration?: number }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = value;
    if (start === end) return;

    const totalMiliseconds = duration * 1000;
    const incrementTime = Math.max(Math.floor(totalMiliseconds / end), 15);

    const timer = setInterval(() => {
      start += Math.ceil(end / (totalMiliseconds / incrementTime));
      if (start >= end) {
        clearInterval(timer);
        setCount(end);
      } else {
        setCount(start);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [value, duration]);

  return <span>{count.toLocaleString()}</span>;
}

export default function Achievements() {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <section id="achievements" className="relative py-28 md:py-36 bg-background-deep overflow-hidden">
      {/* Grid Overlay */}
      <div className="absolute inset-0 tech-grid opacity-[0.02]" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="flex flex-col mb-20">
          <span className="font-mono text-xs tracking-widest text-accent-cyan uppercase mb-3">
            04 / Accolades
          </span>
          <h2 className="font-display font-bold text-3xl md:text-5xl tracking-tight text-white">
            Milestones &amp; Triumphs
          </h2>
          <div className="h-[2px] w-12 bg-accent-blue mt-4" />
        </div>

        {/* Counter Metric Section */}
        <motion.div
          onViewportEnter={() => setIsVisible(true)}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-24 border-y border-zinc-900 py-12 bg-zinc-950/20 rounded-3xl px-6 md:px-12 backdrop-blur-sm"
        >
          <div className="text-center">
            <div className="font-display font-bold text-3xl md:text-5xl text-white mb-2">
              {isVisible ? <AnimatedCounter value={2200} /> : "0"}+
            </div>
            <div className="font-mono text-[9px] uppercase tracking-wider text-zinc-500">
              Students Served
            </div>
          </div>
          
          <div className="text-center">
            <div className="font-display font-bold text-3xl md:text-5xl text-accent-cyan mb-2">
              {isVisible ? <AnimatedCounter value={3} /> : "0"}+
            </div>
            <div className="font-mono text-[9px] uppercase tracking-wider text-zinc-500">
              Hackathons Won
            </div>
          </div>

          <div className="text-center">
            <div className="font-display font-bold text-3xl md:text-5xl text-accent-blue mb-2">
              {isVisible ? <AnimatedCounter value={5} /> : "0"}+
            </div>
            <div className="font-mono text-[9px] uppercase tracking-wider text-zinc-500">
              System Prototypes
            </div>
          </div>

          <div className="text-center">
            <div className="font-display font-bold text-3xl md:text-5xl text-accent-violet mb-2">
              {isVisible ? <AnimatedCounter value={100} /> : "0"}%
            </div>
            <div className="font-mono text-[9px] uppercase tracking-wider text-zinc-500">
              Execution Focus
            </div>
          </div>
        </motion.div>

        {/* Milestone Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {milestones.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card p-6 md:p-8 rounded-3xl border border-white/5 flex flex-col justify-between"
            >
              <div>
                <div className="p-3 bg-zinc-950 border border-zinc-900 rounded-2xl w-fit mb-6">
                  {item.icon}
                </div>
                <h3 className="font-display font-semibold text-lg text-white mb-1.5">
                  {item.title}
                </h3>
                <h4 className="font-sans text-xs text-zinc-500 uppercase tracking-wider mb-4">
                  {item.sub}
                </h4>
                <p className="font-sans text-sm text-zinc-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
