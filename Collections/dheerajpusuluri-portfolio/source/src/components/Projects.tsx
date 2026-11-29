"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ExternalLink, ShieldCheck, Cpu, Database, Eye, Activity, Plane } from "lucide-react";

interface Project {
  title: string;
  subtitle: string;
  description: string;
  tech: string[];
  github?: string;
  demo?: string;
  accolade?: string;
  vector: React.ReactNode;
}

const projectsList: Project[] = [
  {
    title: "AuthSphere / SecureNodeX",
    subtitle: "IoT Cryptographic Authentication Framework",
    description:
      "A patented certificate-driven security model for edge IoT environments. Replaces legacy credential systems by deploying Elliptic Curve Cryptography (ECC) and custom digital signatures over MQTT channels, securing telemetry data and preventing unauthorized system commands.",
    tech: ["Python", "C++", "ECC", "MQTT", "ESP32", "Docker"],
    github: "https://github.com/DheerajPusuluri/SecureNodeX",
    accolade: "1st Place - 36-Hour National Level Hackathon",
    vector: (
      <div className="absolute inset-0 w-full h-full relative overflow-hidden bg-zinc-950">
        <Image
          src="/securenodex.png"
          alt="AuthSphere / SecureNodeX"
          fill
          className="object-cover object-center scale-100 group-hover:scale-105 transition-transform duration-700"
          sizes="(max-w-768px) 100vw, 500px"
        />
      </div>
    ),
  },
  {
    title: "TechBow",
    subtitle: "Robotic Companion & Surveillance Quadruped",
    description:
      "A robotic dog prototype built for family assistance and urban security. Combines custom motor control drivers with real-time computer vision streams to perform perimeter surveillance, interact with home occupants, and alert owners of anomaly events.",
    tech: ["Raspberry Pi", "Arduino", "Python", "OpenCV", "Servo Control", "CAD Design"],
    accolade: "1st Place - Internal Smart India Hackathon (SIH)",
    vector: (
      <div className="absolute inset-0 flex items-center justify-center bg-zinc-950/90 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03] tech-grid" />
        <div className="relative flex flex-col items-center gap-3 z-10">
          <Cpu className="w-16 h-16 text-accent-blue animate-pulse" />
          <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-zinc-500">
            QUADRUPED KINEMATICS ACTIVE
          </span>
          <div className="flex gap-1.5">
            <span className="w-2 h-2 rounded-full bg-accent-cyan animate-ping" />
            <span className="font-mono text-[10px] text-zinc-300">V-SLAM mapping</span>
          </div>
        </div>
      </div>
    ),
  },
  {
    title: "D.A.R.K.S Rakshak",
    subtitle: "Cooperative Search & Rescue Drone Network",
    description:
      "A dual-drone cooperative search and rescue platform. Utilizes a primary carrier drone to deploy a lightweight reconnaissance drone, sharing processing loads for low-latency computer vision scanning over disaster impact zones.",
    tech: ["Python", "OpenCV", "PX4 Autopilot", "Ros2", "Object Detection"],
    vector: (
      <div className="absolute inset-0 flex items-center justify-center bg-zinc-950/90 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03] tech-grid" />
        <div className="relative flex flex-col items-center gap-3 z-10">
          <Plane className="w-16 h-16 text-accent-violet animate-pulse" style={{ transform: "rotate(-45deg)" }} />
          <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-zinc-500">
            AUTO-FLIGHT PATHWAY / COORDINATES
          </span>
          <div className="font-mono text-[10px] text-zinc-400 border border-zinc-800 px-3 py-1 rounded bg-zinc-900/50">
            Alt: 15m | Coord: 17.518, 78.435
          </div>
        </div>
      </div>
    ),
  },
  {
    title: "ClassCom",
    subtitle: "Academic Resource Sharing Portal",
    description:
      "A resource distribution framework designed for engineering students. Provides centralized cloud file sharing alongside integrated local print shop vendor pipelines to coordinate delivery of physical hard copies to student batches.",
    tech: ["React.js", "Node.js", "Firebase", "Express", "Tailwind CSS"],
    vector: (
      <div className="absolute inset-0 w-full h-full relative overflow-hidden bg-zinc-950">
        <Image
          src="/classcom.png"
          alt="ClassCom"
          fill
          className="object-cover object-center scale-100 group-hover:scale-105 transition-transform duration-700"
          sizes="(max-w-768px) 100vw, 500px"
        />
      </div>
    ),
  },
  {
    title: "Arogya Drishti",
    subtitle: "Secure Healthcare & Telemedicine Platform",
    description:
      "A clinical management gateway built to enforce patient file security. Uses encrypted storage schemas to protect clinical histories, integrated peer-to-peer web RTC channels for telemetry, and secure interfaces for device tracking.",
    tech: ["Next.js", "PostgreSQL", "WebRTC", "AES-256 Encryption", "Node.js"],
    vector: (
      <div className="absolute inset-0 w-full h-full relative overflow-hidden bg-zinc-950">
        <Image
          src="/arogyadrishti.png"
          alt="Arogya Drishti"
          fill
          className="object-cover object-center scale-100 group-hover:scale-105 transition-transform duration-700"
          sizes="(max-w-768px) 100vw, 500px"
        />
      </div>
    ),
  },
];

export default function Projects() {
  return (
    <section id="projects" className="relative py-28 md:py-36 bg-background-deep overflow-hidden">
      {/* Glow highlight */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-accent-blue/5 glow-orb rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="flex flex-col mb-20 md:mb-28">
          <span className="font-mono text-xs tracking-widest text-accent-cyan uppercase mb-3">
            02 / Architecture
          </span>
          <h2 className="font-display font-bold text-3xl md:text-5xl tracking-tight text-white">
            Featured Projects
          </h2>
          <div className="h-[2px] w-12 bg-accent-blue mt-4" />
        </div>

        {/* Projects Alternating Stack */}
        <div className="flex flex-col gap-24 md:gap-32">
          {projectsList.map((project, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <div
                key={project.title}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center"
              >
                {/* Visual Canvas Card */}
                <div
                  className={`lg:col-span-6 w-full aspect-video md:aspect-[16/10] rounded-3xl overflow-hidden glass-card relative border border-white/5 order-1 ${
                    isEven ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  {project.vector}
                </div>

                {/* Information Side */}
                <div
                  className={`lg:col-span-6 flex flex-col items-start order-2 ${
                    isEven ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  {/* Accolade Badge */}
                  {project.accolade && (
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-accent-blue/10 border border-accent-blue/20 rounded-full font-mono text-[9px] tracking-wide uppercase text-accent-cyan mb-4">
                      {project.accolade}
                    </div>
                  )}

                  <h3 className="font-display font-bold text-2xl md:text-3xl text-white mb-2">
                    {project.title}
                  </h3>
                  <h4 className="font-sans text-xs tracking-wider uppercase text-zinc-500 mb-5">
                    {project.subtitle}
                  </h4>
                  
                  <p className="font-sans text-sm md:text-base text-zinc-400 leading-relaxed mb-6">
                    {project.description}
                  </p>

                  {/* Tech stack pills */}
                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.tech.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-zinc-950/60 border border-zinc-900 text-zinc-400 font-mono text-[10px] rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex items-center gap-4">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-zinc-300 hover:text-white transition-colors"
                      >
                        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
                          <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
                        </svg>
                        Code
                      </a>
                    )}
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-accent-cyan hover:text-white transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                        Demo
                      </a>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
