"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Send, ArrowUpRight, Phone } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setStatus("sending");
    // Simulate API call
    setTimeout(() => {
      setStatus("success");
      setFormData({ name: "", email: "", message: "" });
    }, 1500);
  };

  return (
    <section id="contact" className="relative py-28 md:py-36 bg-background-deep overflow-hidden">
      {/* Background orbs */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-accent-blue/5 glow-orb rounded-full" />
      <div className="absolute top-10 left-10 w-[300px] h-[300px] bg-accent-violet/5 glow-orb rounded-full" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="flex flex-col mb-16 md:mb-20">
          <span className="font-mono text-xs tracking-widest text-accent-cyan uppercase mb-3">
            07 / Connection
          </span>
          <h2 className="font-display font-bold text-3xl md:text-5xl tracking-tight text-white">
            Get In Touch
          </h2>
          <div className="h-[2px] w-12 bg-accent-blue mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Info Side */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <h3 className="font-display font-semibold text-2xl text-white mb-6 leading-tight">
                Let&apos;s build something intelligent together.
              </h3>
              <p className="font-sans text-sm md:text-base text-zinc-400 leading-relaxed mb-10 max-w-sm">
                Whether you want to discuss a software project, robotics architecture, leadership role, or just talk tech, feel free to reach out.
              </p>

              {/* Direct Channels */}
              <div className="flex flex-col gap-6">
                <a
                  href="mailto:pusuluridheeraj@gmail.com"
                  className="flex items-center gap-4 group w-fit"
                >
                  <div className="p-3 bg-zinc-950 border border-zinc-900 rounded-2xl group-hover:border-accent-blue transition-colors">
                    <Mail className="w-5 h-5 text-accent-cyan" />
                  </div>
                  <div>
                    <div className="font-mono text-[9px] uppercase tracking-wider text-zinc-500">
                      Email Me
                    </div>
                    <div className="font-sans text-sm text-zinc-300 group-hover:text-white transition-colors">
                      pusuluridheeraj@gmail.com
                    </div>
                  </div>
                </a>

                <a
                  href="tel:+918790077871"
                  className="flex items-center gap-4 group w-fit"
                >
                  <div className="p-3 bg-zinc-950 border border-zinc-900 rounded-2xl group-hover:border-accent-blue transition-colors">
                    <Phone className="w-5 h-5 text-accent-blue" />
                  </div>
                  <div>
                    <div className="font-mono text-[9px] uppercase tracking-wider text-zinc-500">
                      Call Me
                    </div>
                    <div className="font-sans text-sm text-zinc-300 group-hover:text-white transition-colors">
                      +91 8790077871
                    </div>
                  </div>
                </a>
              </div>
            </div>

            {/* Social Grid */}
            <div className="flex gap-4 mt-12 lg:mt-0">
              <a
                href="https://linkedin.com/in/dheeraj-pusuluri"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center p-3.5 bg-zinc-950/60 border border-zinc-900 hover:border-accent-blue/30 rounded-2xl text-zinc-400 hover:text-white transition-all"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
              <a
                href="https://github.com/DheerajPusuluri"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center p-3.5 bg-zinc-950/60 border border-zinc-900 hover:border-accent-blue/30 rounded-2xl text-zinc-400 hover:text-white transition-all"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
                  <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:col-span-7">
            <motion.form
              onSubmit={handleSubmit}
              className="glass-card p-8 md:p-10 rounded-3xl border border-white/5 flex flex-col gap-6 relative"
            >
              <div>
                <label className="block font-mono text-[9px] uppercase tracking-widest text-zinc-400 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Alan Turing"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  disabled={status === "sending" || status === "success"}
                  className="w-full bg-zinc-950/60 border border-zinc-900 focus:border-accent-blue rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-600 focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block font-mono text-[9px] uppercase tracking-widest text-zinc-400 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  placeholder="e.g. alan@turing.org"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  disabled={status === "sending" || status === "success"}
                  className="w-full bg-zinc-950/60 border border-zinc-900 focus:border-accent-blue rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-600 focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block font-mono text-[9px] uppercase tracking-widest text-zinc-400 mb-2">
                  Message
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Tell me about your project, idea, or role..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  disabled={status === "sending" || status === "success"}
                  className="w-full bg-zinc-950/60 border border-zinc-900 focus:border-accent-blue rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-600 focus:outline-none transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={status === "sending" || status === "success"}
                className={`w-full py-4 rounded-xl font-display text-sm font-semibold tracking-wide flex items-center justify-center gap-2 cursor-pointer transition-all ${
                  status === "success"
                    ? "bg-emerald-600 text-white cursor-default"
                    : "bg-accent-blue hover:bg-accent-blue/90 text-white shadow-[0_4px_20px_rgba(0,102,255,0.2)]"
                }`}
              >
                {status === "idle" && (
                  <>
                    Send Message <Send className="w-4 h-4" />
                  </>
                )}
                {status === "sending" && "Sending dispatch..."}
                {status === "success" && "Message Sent Successfully!"}
              </button>

              {status === "success" && (
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="font-sans text-xs text-emerald-400 text-center"
                >
                  Thank you! I will respond to your email as soon as possible.
                </motion.p>
              )}
            </motion.form>
          </div>

        </div>

      </div>
    </section>
  );
}
