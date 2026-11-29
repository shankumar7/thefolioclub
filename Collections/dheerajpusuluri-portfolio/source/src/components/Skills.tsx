"use client";

import React from "react";
import { motion } from "framer-motion";

interface SkillItem {
  name: string;
  icon: React.ReactNode;
}

interface ColumnData {
  title: string;
  skills: SkillItem[];
}

export default function Skills() {
  const columns: ColumnData[] = [
    {
      title: "FOUNDATIONS",
      skills: [
        {
          name: "C",
          icon: (
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current text-zinc-400">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10c3.04 0 5.76-1.36 7.6-3.5l-1.5-1.2c-1.5 1.7-3.72 2.7-6.1 2.7-4.42 0-8-3.58-8-8s3.58-8 8-8c2.38 0 4.6 1 6.1 2.7l1.5-1.2C17.76 3.36 15.04 2 12 2z"/>
            </svg>
          ),
        },
        {
          name: "Python",
          icon: (
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current text-zinc-400">
              <path d="M11.93 2c-2.73 0-5.46.22-5.46 2.37v1.85h5.53v.78H4.07C2 7 2 9.58 2 11.91c0 2.27.11 5.09 2.5 5.09h1.9v-2.66c0-1.85 1.57-3.48 3.42-3.48h5.38V5.38C15.2 2.45 14.6 2 11.93 2zm4.49 5.09v2.66c0 1.85-1.57 3.48-3.42 3.48H7.62v5.39c0 2.93.6 3.38 3.27 3.38 2.73 0 5.46-.22 5.46-2.37v-1.85h-5.53v-.78H20c2.07 0 2.07-2.58 2.07-4.91 0-2.27-.11-5.09-2.5-5.09h-1.9z"/>
            </svg>
          ),
        },
        {
          name: "Java",
          icon: (
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current text-zinc-400">
              <path d="M2 19.5c0 .83.67 1.5 1.5 1.5h17c.83 0 1.5-.67 1.5-1.5V18H2v1.5zM19.5 2h-15C3.67 2 3 2.67 3 3.5v12.25c0 .69.56 1.25 1.25 1.25h15.5c.69 0 1.25-.56 1.25-1.25V3.5c0-.83-.67-1.5-1.5-1.5zM12 12.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
            </svg>
          ),
        },
        {
          name: "Git • GitHub",
          icon: (
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current text-zinc-400">
              <path d="M18.89 12.7c-.55 0-1 .45-1 1v2.54c-.5.23-1.04.42-1.6.58V8.38c.61-.32 1.05-.93 1.11-1.68h2.6c.55 0 1-.45 1-1s-.45-1-1-1h-2.6c-.45-.69-1.21-1.1-2.02-1.1-1.18 0-2.19.86-2.38 2.02l-2.6.26c-.4-.52-1.03-.84-1.72-.84-1.2 0-2.18.98-2.18 2.18 0 1 .68 1.84 1.6 2.1v2.6c-.61.32-1.05.93-1.11 1.68h-2.6c-.55 0-1 .45-1 1s.45 1 1 1h2.6c.45.69 1.21 1.1 2.02 1.1 1.18 0 2.19-.86 2.38-2.02l2.6-.26c.4.52 1.03.84 1.72.84.45 0 .86-.14 1.22-.38.56-.16 1.1-.38 1.6-.64v2.08c-.62.33-1.06.94-1.12 1.69h-2.59c-.55 0-1 .45-1 1s.45 1 1 1h2.59c.45.69 1.21 1.1 2.02 1.1 1.2 0 2.18-.98 2.18-2.18 0-.9-.55-1.68-1.34-2.02V13.7c.55 0 1-.45 1-1s-.45-1-1-1z"/>
            </svg>
          ),
        },
        {
          name: "HTML • CSS",
          icon: (
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current text-zinc-400">
              <path d="M12 2L2 7l10 5 10-5-10-5zm0 10l-10-5 10 5 10-5-10 5zm-10 2l10 5 10-5-10-1.8L2 14zm0 3.5l10 5 10-5-10-1.8-10 1.8z"/>
            </svg>
          ),
        },
        {
          name: "MS Office",
          icon: (
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current text-zinc-400">
              <path d="M19.5 3h-15c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h15c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-9.5 14H6v-4h4v4zm0-6H6V7h4v4zm8 6h-6v-4h6v4zm0-6h-6V7h6v4z"/>
            </svg>
          ),
        },
      ],
    },
    {
      title: "ECOSYSTEM",
      skills: [
        {
          name: "React.js",
          icon: (
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current text-zinc-400">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 1.93-.68 3.7-1.8 5.09z"/>
            </svg>
          ),
        },
        {
          name: "Node.js",
          icon: (
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current text-zinc-400">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
            </svg>
          ),
        },
        {
          name: "Docker",
          icon: (
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current text-zinc-400">
              <path d="M13.9 9.3h-2.3V7h2.3v2.3zm-3.4 0H8.2V7h2.3v2.3zm-3.5 0H4.7V7h2.3v2.3zm10.4 0h-2.3V7h2.3v2.3zm-3.5-3.5h-2.3V3.5h2.3v2.3zm-3.4 0H8.2V3.5h2.3v2.3zm6.9 3.5h-2.3V7h2.3v2.3zm3.4 0h-2.3V7h2.3v2.3zM2 13v8h20v-8H2zm18 6H4v-4h16v4z"/>
            </svg>
          ),
        },
        {
          name: "Google Cloud",
          icon: (
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current text-zinc-400">
              <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM19 18H6c-2.21 0-4-1.79-4-4 0-2.05 1.53-3.76 3.56-3.97l1.07-.11.5-.95C8.08 7.14 9.94 6 12 6c2.62 0 4.88 1.86 5.39 4.43l.3 1.5 1.53.11c1.56.1 2.78 1.41 2.78 2.96 0 1.65-1.35 3-3 3z"/>
            </svg>
          ),
        },
        {
          name: "Firebase",
          icon: (
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current text-zinc-400">
              <path d="M16 6l-2.9-2.9c-.6-.6-1.6-.6-2.2 0L8 6l8 8v-8zM4 17l8 5 8-5v-6l-8-8-8 8v6z"/>
            </svg>
          ),
        },
        {
          name: "MySQL",
          icon: (
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current text-zinc-400">
              <path d="M12 2C6.48 2 2 5.58 2 10c0 4.42 4.48 8 10 8s10-3.58 10-8c0-4.42-4.48-8-10-8zm0 14c-4.42 0-8-2.69-8-6s3.58-6 8-6 8 2.69 8 6-3.58 6-8 6zm-7-6c0-2.21 3.13-4 7-4s7 1.79 7 4-3.13 4-7 4-7-1.79-7-4z"/>
            </svg>
          ),
        },
      ],
    },
    {
      title: "THE CRAFT",
      skills: [
        {
          name: "IoT • ESP32",
          icon: (
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current text-zinc-400">
              <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-4 6h-2v2h2v-2zm-4 0H9v2h2v-2zm-2 4h2v2H9v-2zm6 0h-2v2h2v-2zm4-6h-2v2h2V7zm-8 12h-2v2h2v-2zm4 0h-2v2h2v-2z"/>
            </svg>
          ),
        },
        {
          name: "Arduino • RPi",
          icon: (
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current text-zinc-400">
              <path d="M7.5 7c-2.48 0-4.5 2.02-4.5 4.5S5.02 16 7.5 16c1.61 0 3.02-.85 3.82-2.12.38.38.8.7 1.26.96-.34.72-.58 1.5-.58 2.33 0 2.94 2.39 5.33 5.33 5.33s5.33-2.39 5.33-5.33c0-.83-.24-1.61-.58-2.33.46-.26.88-.58 1.26-.96.8 1.27 2.21 2.12 3.82 2.12 2.48 0 4.5-2.02 4.5-4.5S28.98 7 26.5 7c-1.61 0-3.02.85-3.82 2.12-.38-.38-.8-.7-1.26-.96.34-.72.58-1.5.58-2.33C22 2.89 19.61.5 16.67.5S11.34 2.89 11.34 5.83c0 .83.24 1.61.58 2.33-.46.26-.88.58-1.26.96C9.86 7.85 8.45 7 7.5 7zM16.67 2.5c1.84 0 3.33 1.49 3.33 3.33s-1.49 3.33-3.33 3.33-3.33-1.49-3.33-3.33 1.49-3.33 3.33-3.33zM7.5 9c1.38 0 2.5 1.12 2.5 2.5S8.88 14 7.5 14 5 12.88 5 11.5 6.12 9 7.5 9zm18.33 0c1.38 0 2.5 1.12 2.5 2.5s-1.12 2.5-2.5 2.5-2.5-1.12-2.5-2.5 1.12-2.5 2.5-2.5zm-9.16 7c1.84 0 3.33 1.49 3.33 3.33s-1.49 3.33-3.33 3.33-3.33-1.49-3.33-3.33 1.49-3.33 3.33-3.33z"/>
            </svg>
          ),
        },
        {
          name: "Tableau",
          icon: (
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current text-zinc-400">
              <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-2 10h-4v4h-2v-4H7v-2h4V7h2v4h4v2z"/>
            </svg>
          ),
        },
        {
          name: "AutoCAD",
          icon: (
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current text-zinc-400">
              <path d="M12 2L2 22h20L12 2zm0 4.25L18.75 19h-13.5L12 6.25zM12 10.5l-4 6.5h8l-4-6.5z"/>
            </svg>
          ),
        },
        {
          name: "DaVinci",
          icon: (
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current text-zinc-400">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15.92c-3.28-.48-5.87-3.07-6.35-6.35h12.7c-.48 3.28-3.07 5.87-6.35 6.35z"/>
            </svg>
          ),
        },
        {
          name: "LaTeX",
          icon: (
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current text-zinc-400">
              <path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/>
            </svg>
          ),
        },
      ],
    },
  ];

  return (
    <section id="skills" className="relative py-28 md:py-36 bg-background-deep overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-accent-blue/5 glow-orb rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="flex flex-col mb-20 md:mb-24">
          <span className="font-mono text-xs tracking-widest text-accent-cyan uppercase mb-3">
            05 / Capabilities
          </span>
          <h2 className="font-display font-bold text-3xl md:text-5xl tracking-tight text-white">
            Technical Ecosystem
          </h2>
          <div className="h-[2px] w-12 bg-accent-blue mt-4" />
        </div>

        {/* 3-Column Ecosystem Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16 relative">
          
          {columns.map((column, colIdx) => (
            <motion.div
              key={column.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: colIdx * 0.15 }}
              className={`flex flex-col relative ${
                colIdx < 2 ? "md:border-r md:border-zinc-900/60 md:pr-12 lg:pr-16" : ""
              }`}
            >
              {/* Category Header */}
              <h3 className="font-mono text-[11px] font-bold tracking-[0.25em] text-[#C8A96E] mb-10 uppercase">
                {column.title}
              </h3>

              {/* Skills List */}
              <div className="flex flex-col gap-6 md:gap-8">
                {column.skills.map((skill, skillIdx) => (
                  <motion.div
                    key={skill.name}
                    whileHover={{ x: 4 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className="flex items-center gap-4 group"
                  >
                    {/* Monochrome Icon Wrapper */}
                    <div className="p-2.5 bg-zinc-950 border border-zinc-900/80 rounded-xl group-hover:border-zinc-800 transition-colors duration-300">
                      {skill.icon}
                    </div>

                    {/* Skill Name */}
                    <span className="font-display font-medium text-base text-zinc-300 group-hover:text-white transition-colors duration-300">
                      {skill.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
