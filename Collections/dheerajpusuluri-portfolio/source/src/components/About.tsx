"use client";

import React from "react";
import { motion } from "framer-motion";
import { Terminal, Lightbulb, Compass, Award } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="relative py-28 md:py-36 bg-background-deep overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-accent-blue/5 glow-orb rounded-full" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="flex flex-col mb-16 md:mb-20">
          <span className="font-mono text-xs tracking-widest text-accent-cyan uppercase mb-3">
            01 / Genesis
          </span>
          <h2 className="font-display font-bold text-3xl md:text-5xl tracking-tight text-white">
            The Perspective
          </h2>
          <div className="h-[2px] w-12 bg-accent-blue mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Typographic Slogan Column */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="glass-card p-8 md:p-10 rounded-3xl relative border border-white/5"
            >
              <div className="absolute -top-4 -left-4 w-8 h-8 flex items-center justify-center rounded-lg bg-zinc-900 border border-white/5 text-accent-cyan font-mono text-sm">
                &ldquo;
              </div>
              
              <h3 className="font-display font-medium text-xl md:text-2xl text-white leading-relaxed mb-6">
                Where code meets hardware, and logic fuels leadership, intelligent systems come to life.
              </h3>
              
              <p className="font-sans text-xs text-zinc-400 leading-relaxed uppercase tracking-wider">
                &mdash; Dheeraj Pusuluri, Builder &amp; Innovator
              </p>

              {/* Statistics Grid */}
              <div className="grid grid-cols-2 gap-6 mt-10 pt-8 border-t border-zinc-900">
                <div>
                  <div className="font-display font-bold text-2xl text-accent-cyan">8.2</div>
                  <div className="font-sans text-[10px] uppercase tracking-wider text-zinc-400">
                    B.Tech CGPA
                  </div>
                </div>
                <div>
                  <div className="font-display font-bold text-2xl text-accent-blue">3+</div>
                  <div className="font-sans text-[10px] uppercase tracking-wider text-zinc-400">
                    Hackathons Won
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Story Narrative Column */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="flex gap-5"
            >
              <div className="p-3 bg-zinc-950 border border-zinc-900 rounded-2xl h-fit text-accent-cyan">
                <Terminal className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-display font-semibold text-lg text-white mb-2">Who I Am</h4>
                <p className="font-sans text-sm md:text-base text-zinc-400 leading-relaxed">
                  I am Dheeraj Pusuluri, a Computer Science student at CMR College of Engineering &amp; Technology, Hyderabad. I don&apos;t see myself as just another CS student navigating academic requirements. I am a builder who loves bridging the gap between abstract code and concrete physical systems.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="flex gap-5"
            >
              <div className="p-3 bg-zinc-950 border border-zinc-900 rounded-2xl h-fit text-accent-blue">
                <Lightbulb className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-display font-semibold text-lg text-white mb-2">Why I Build</h4>
                <p className="font-sans text-sm md:text-base text-zinc-400 leading-relaxed">
                  Building is my way of understanding the world. Whether designing a lightweight cybersecurity authentication framework for IoT devices using Elliptic Curve Cryptography (`SecureNodeX`) or prototyping a robotic surveillance companion (`TechBow`), I aim to solve real-world problems. I craft tech with purpose, safety, and human interaction in mind.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex gap-5"
            >
              <div className="p-3 bg-zinc-950 border border-zinc-900 rounded-2xl h-fit text-accent-violet">
                <Compass className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-display font-semibold text-lg text-white mb-2">My Journey &amp; Passion</h4>
                <p className="font-sans text-sm md:text-base text-zinc-400 leading-relaxed">
                  From designing interfaces during my Scaler School of Technology internship to leading teams as the Vice President of the Street Cause college chapter, my journey is defined by ownership and initiative. Beyond code, I find balance in doodles and graphic design, creating visual narratives that help me communicate ideas, brand identity, and custom designs under Student Tribe.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex gap-5"
            >
              <div className="p-3 bg-zinc-950 border border-zinc-900 rounded-2xl h-fit text-emerald-500">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-display font-semibold text-lg text-white mb-2">My Future Goals</h4>
                <p className="font-sans text-sm md:text-base text-zinc-400 leading-relaxed">
                  My trajectory points towards building complex, secure, and intelligent applications. I want to build robust backend ecosystems, advance my knowledge of embedded hardware, and deploy AI-driven tools that integrate safely into everyday human lives.
                </p>
              </div>
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}
