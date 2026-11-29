"use client";

import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, Landmark, School } from "lucide-react";

interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  score?: string;
  details?: string;
  icon: React.ReactNode;
}

const educationData: EducationItem[] = [
  {
    degree: "B.Tech in Computer Science",
    institution: "CMR College of Engineering & Technology, Hyderabad",
    period: "2024 — 2028 (Ongoing)",
    score: "CGPA: 8.2",
    details: "Focused on core algorithms, systems programming, and AI tools integration.",
    icon: <GraduationCap className="w-4 h-4 text-accent-cyan" />,
  },
  {
    degree: "Intermediate Education (MPC)",
    institution: "Valley Oak Junior College, Hyderabad",
    period: "2022 — 2024",
    details: "Specialized in Mathematics, Physics, and Chemistry (MPC).",
    icon: <Landmark className="w-4 h-4 text-accent-blue" />,
  },
  {
    degree: "Secondary Schooling",
    institution: "Scholars International School",
    period: "Graduated 2022",
    details: "Completed secondary education foundation coursework.",
    icon: <School className="w-4 h-4 text-accent-violet" />,
  },
];

export default function Education() {
  return (
    <section id="education" className="relative py-28 md:py-36 bg-background-deep overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-80 h-80 bg-accent-blue/5 glow-orb rounded-full" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="flex flex-col mb-20">
          <span className="font-mono text-xs tracking-widest text-accent-cyan uppercase mb-3">
            06 / Academic
          </span>
          <h2 className="font-display font-bold text-3xl md:text-5xl tracking-tight text-white">
            Education Journey
          </h2>
          <div className="h-[2px] w-12 bg-accent-blue mt-4" />
        </div>

        {/* Minimal Timeline */}
        <div className="relative border-l border-zinc-800 ml-4 md:ml-24 pl-8 md:pl-16 flex flex-col gap-12">
          {educationData.map((item, idx) => (
            <motion.div
              key={item.degree}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative"
            >
              {/* Timeline marker */}
              <div className="absolute -left-[41px] md:-left-[73px] top-1 w-6 h-6 rounded-full bg-background-deep border-2 border-zinc-800 flex items-center justify-center">
                <div className="w-2.5 h-2.5 rounded-full bg-zinc-800" />
              </div>

              {/* Date tag on mobile / left align on desktop */}
              <div className="md:absolute md:-left-[150px] md:top-1.5 mb-2 md:mb-0 text-zinc-500 font-mono text-[10px] tracking-wider uppercase">
                {item.period}
              </div>

              {/* Mini Card */}
              <div className="glass-card p-6 md:p-8 rounded-2xl border border-white/5 hover:border-accent-blue/20 transition-all duration-300">
                <div className="flex items-center gap-3.5 mb-3">
                  <div className="p-2 bg-zinc-950 border border-zinc-900 rounded-xl">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-base md:text-lg text-white">
                      {item.degree}
                    </h3>
                    <h4 className="font-sans text-xs text-zinc-400">
                      {item.institution}
                    </h4>
                  </div>
                </div>

                <div className="flex flex-col gap-2 pl-1">
                  {item.score && (
                    <span className="font-mono text-xs text-accent-cyan bg-accent-blue/10 border border-accent-blue/20 px-2.5 py-0.5 rounded-md w-fit font-semibold">
                      {item.score}
                    </span>
                  )}
                  {item.details && (
                    <p className="font-sans text-sm text-zinc-500 leading-relaxed">
                      {item.details}
                    </p>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
