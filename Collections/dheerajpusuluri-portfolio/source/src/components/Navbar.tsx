"use client";

import React, { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

interface NavItem {
  label: string;
  href: string;
}

const navItems: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Achievements", href: "#achievements" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Track scrolled state for navbar background opacity
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Track active section on scroll
      const scrollPosition = window.scrollY + 200;
      for (const item of navItems) {
        const el = document.getElementById(item.href.substring(1));
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(item.href);
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Trigger initial call
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetEl = document.getElementById(href.substring(1));
    if (targetEl) {
      window.scrollTo({
        top: targetEl.offsetTop - 80,
        behavior: "smooth",
      });
      setActiveSection(href);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "glass-navbar py-4" : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#"
          onClick={(e) => handleLinkClick(e, "#")}
          className="group flex items-center gap-2"
        >
          <span className="font-display font-bold text-xl tracking-wider text-white group-hover:text-accent-cyan transition-colors">
            DHEERAJ<span className="text-accent-blue group-hover:text-accent-cyan">.P</span>
          </span>
        </a>

        {/* Desktop Nav Items */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => {
            const isActive = activeSection === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                className={`relative font-sans text-xs tracking-widest uppercase transition-colors duration-300 py-1 hover:text-white ${
                  isActive ? "text-white" : "text-zinc-400"
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-accent-blue via-accent-cyan to-accent-violet" />
                )}
              </a>
            );
          })}
        </nav>

        {/* CTA (Resume Link) */}
        <div className="hidden md:block">
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 px-4 py-2 border border-zinc-800 rounded-full text-xs font-sans tracking-widest uppercase text-zinc-300 hover:text-white hover:border-accent-blue/30 transition-all duration-300"
          >
            Resume
            <ArrowUpRight className="w-3.5 h-3.5 group-hover:text-accent-cyan group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
          </a>
        </div>

        {/* Mobile menu trigger */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-zinc-300 hover:text-white focus:outline-none"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile menu panel */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 glass-navbar border-t border-zinc-900 flex flex-col p-6 gap-6 animate-fadeIn">
          <nav className="flex flex-col gap-4">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                className={`font-sans text-sm tracking-widest uppercase hover:text-accent-cyan ${
                  activeSection === item.href ? "text-accent-cyan font-semibold" : "text-zinc-400"
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="h-px bg-zinc-900 w-full" />
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full text-center py-3 border border-zinc-800 hover:border-accent-blue/30 rounded-full text-sm font-sans tracking-widest uppercase text-zinc-300 hover:text-white transition-colors"
          >
            Download Resume
          </a>
        </div>
      )}
    </header>
  );
}
