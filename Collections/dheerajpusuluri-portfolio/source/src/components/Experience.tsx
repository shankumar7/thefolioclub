"use client";

import React from "react";
import { motion } from "framer-motion";
import { Calendar, Briefcase, Award, ShieldAlert, Sparkles, Megaphone, Paintbrush } from "lucide-react";

interface TimelineItem {
  role: string;
  organization: string;
  period: string;
  description: string[];
  icon: React.ReactNode;
}

const experienceData: TimelineItem[] = [
  {
    role: "AI & Web Development Intern",
    organization: "Scaler School of Technology",
    period: "Young Innovator Internship Challenge",
    description: [
      "Built AI-powered chatbots and deployed smart automated agents.",
      "Developed responsive, user-centric interfaces adhering to frontend architecture best practices.",
      "Applied modern AI productivity tools for code optimization, automating key features, and asset creation.",
    ],
    icon: <Sparkles className="w-4 h-4 text-accent-cyan" />,
  },
  {
    role: "Vice President & Board Member",
    organization: "Street Cause (College Chapter)",
    period: "Leadership Tenure",
    description: [
      "Led college-wide social impact initiatives and community coordination campaigns.",
      "Managed board operations, budget distributions, and cross-team execution pipelines.",
      "Organized large-scale student volunteer groups to deliver local welfare projects.",
    ],
    icon: <Briefcase className="w-4 h-4 text-accent-blue" />,
  },
  {
    role: "Creator & Brand Founder",
    organization: "Student Tribe - Doodle T-Shirt Brand",
    period: "Creative Entrepreneurship",
    description: [
      "Designed and launched a custom doodle T-shirt line featured by Student Tribe.",
      "Handled production logistics, digital branding, social outreach, and local merch sales.",
      "Merged graphic sketching skill sets with e-commerce deployment frameworks.",
    ],
    icon: <Paintbrush className="w-4 h-4 text-accent-violet" />,
  },
  {
    role: "PR Board & Event Coordinator",
    organization: "HackFest / Hyderabad Youth Assembly",
    period: "Public Relations & Event Handling",
    description: [
      "Coordinated public relations, sponsorships, and guest outreach programs.",
      "Managed participant support channels, logistics tracking, and host coordination during national hackathons.",
      "Facilitated PR boards to ensure high student attendance and media coverage.",
    ],
    icon: <Megaphone className="w-4 h-4 text-emerald-500" />,
  },
  {
    role: "Freelance Graphic Designer & Doodler",
    organization: "Independent Creative Practice",
    period: "Ongoing",
    description: [
      "Created custom branding assets, vectors, poster designs, and layouts for campus groups.",
      "Applied advanced canvas doodling methodologies to solve graphic communication problems.",
      "Collaborated with clients to deliver high-quality, modern, and vector-aligned marketing visuals.",
    ],
    icon: <Award className="w-4 h-4 text-amber-500" />,
  },
];

export default function Experience() {
  return (
    <section id="experience" className="relative py-28 md:py-36 bg-background-deep overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-accent-violet/5 glow-orb rounded-full" />

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="flex flex-col mb-20">
          <span className="font-mono text-xs tracking-widest text-accent-cyan uppercase mb-3">
            03 / Chronology
          </span>
          <h2 className="font-display font-bold text-3xl md:text-5xl tracking-tight text-white">
            Experience Timeline
          </h2>
          <div className="h-[2px] w-12 bg-accent-blue mt-4" />
        </div>

        {/* Timeline Path */}
        <div className="relative border-l border-zinc-800/80 ml-4 md:ml-32 pl-8 md:pl-12 flex flex-col gap-16">
          
          {experienceData.map((item, idx) => (
            <motion.div
              key={item.role + idx}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="relative group"
            >
              {/* Timeline dot */}
              <div className="absolute -left-[41px] md:-left-[57px] top-1.5 w-6 h-6 rounded-full bg-background-deep border-2 border-zinc-800 flex items-center justify-center group-hover:border-accent-blue transition-colors duration-300">
                <div className="w-2.5 h-2.5 rounded-full bg-zinc-800 group-hover:bg-accent-cyan transition-colors duration-300" />
              </div>

              {/* Mobile and Desktop Date Tag */}
              <div className="md:absolute md:-left-[185px] md:top-2 flex items-center gap-1.5 text-zinc-500 mb-3 md:mb-0">
                <Calendar className="w-3.5 h-3.5" />
                <span className="font-mono text-[10px] tracking-wider uppercase">
                  {item.period}
                </span>
              </div>

              {/* Content Card */}
              <div className="glass-card p-6 md:p-8 rounded-2xl border border-white/5 relative hover:-translate-y-1 hover:scale-[1.01] transition-all duration-300">
                {/* Header info */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-zinc-950/80 border border-zinc-900 rounded-xl">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-lg text-white">
                      {item.role}
                    </h3>
                    <h4 className="font-sans text-xs text-accent-cyan tracking-wide font-medium">
                      {item.organization}
                    </h4>
                  </div>
                </div>

                {/* Bullets */}
                <ul className="flex flex-col gap-2.5">
                  {item.description.map((bullet, bulletIdx) => (
                    <li
                      key={bulletIdx}
                      className="font-sans text-sm text-zinc-400 leading-relaxed flex items-start gap-2"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-zinc-700 mt-2 shrink-0" />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}
