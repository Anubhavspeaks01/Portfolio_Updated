"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Menu,
  X,
  FileDown,
  Command,
  Sun,
  Moon,
  Sparkles,
  ExternalLink,
  ShieldCheck,
} from "lucide-react";

interface NavbarProps {
  onOpenCommandMenu?: () => void;
  resumeUrl?: string;
}

export default function Navbar({ onOpenCommandMenu, resumeUrl = "/resume.pdf" }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);

    // Initial theme check
    const savedTheme = localStorage.getItem("color-scheme");
    if (savedTheme === "light") {
      setIsDarkMode(false);
      const meta = document.querySelector('meta[name="color-scheme"]') as HTMLMetaElement | null;
      if (meta) meta.content = "light";
    }

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = () => {
    const nextDark = !isDarkMode;
    setIsDarkMode(nextDark);
    const meta = document.querySelector('meta[name="color-scheme"]') as HTMLMetaElement | null;

    if (nextDark) {
      localStorage.removeItem("color-scheme");
      if (meta) meta.content = "dark";
      document.documentElement.classList.remove("light");
    } else {
      localStorage.setItem("color-scheme", "light");
      if (meta) meta.content = "light";
      document.documentElement.classList.add("light");
    }
  };

  const navLinks = [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Education", href: "#education" },
    { label: "Certifications", href: "#certifications" },
    { label: "Services", href: "#services" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-[#080B14]/80 backdrop-blur-md border-b border-white/[0.08] py-3.5 shadow-lg shadow-black/20"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo */}
          <Link
            href="/"
            className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-lg p-1"
          >
            <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 via-violet-600 to-cyan-400 p-[1.5px] transition-transform duration-300 group-hover:scale-105 shadow-md shadow-blue-500/20 shrink-0">
              <div className="w-full h-full bg-[#080B14] rounded-[10px] overflow-hidden relative">
                <Image
                  src="/anubhavpic.jpeg"
                  alt="Anubhav Singh"
                  fill
                  className="object-cover object-top"
                />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-semibold text-sm tracking-tight text-white group-hover:text-blue-400 transition-colors">
                Anubhav Singh
              </span>
              <span className="text-[11px] font-mono text-slate-400 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                AI / ML Engineer
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 bg-[#101626]/70 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/[0.08] shadow-inner">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="px-3 py-1.5 text-xs font-medium text-slate-300 hover:text-white hover:bg-white/[0.06] rounded-full transition-all"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Quick Actions Desktop */}
          <div className="hidden md:flex items-center gap-2.5">
            {/* Command Palette Trigger */}
            {onOpenCommandMenu && (
              <button
                onClick={onOpenCommandMenu}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-900/80 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-700/60 text-xs transition-colors"
                title="Search / Command Palette (⌘K)"
              >
                <Command className="w-3.5 h-3.5" />
                <kbd className="font-mono text-[10px] bg-slate-800 px-1.5 py-0.5 rounded border border-slate-700">
                  ⌘K
                </kbd>
              </button>
            )}

            {/* Dark / Light Mode Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-slate-900/80 hover:bg-slate-800 text-slate-400 hover:text-cyan-400 border border-slate-700/60 transition-colors"
              aria-label="Toggle color theme"
              title={isDarkMode ? "Switch to light theme" : "Switch to dark theme"}
            >
              {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4 text-amber-400" />}
            </button>

            {/* Resume Button */}
            <a
              href={resumeUrl}
              download="Anubhav_Singh_Resume.pdf"
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-blue-600/10 hover:bg-blue-600/20 text-blue-400 border border-blue-500/30 text-xs font-medium transition-all hover:border-blue-500/50 hover:shadow-sm hover:shadow-blue-500/20"
            >
              <FileDown className="w-3.5 h-3.5" />
              <span>Resume</span>
            </a>

            {/* Admin Portal Link */}
            <Link
              href="/admin"
              className="p-2 rounded-lg bg-slate-900/80 hover:bg-slate-800 text-slate-400 hover:text-blue-400 border border-slate-700/60 transition-colors"
              title="Admin CMS Dashboard"
            >
              <ShieldCheck className="w-4 h-4" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-slate-900/80 text-slate-300 border border-slate-700"
              aria-label="Toggle theme"
            >
              {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4 text-amber-400" />}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-slate-900/80 text-slate-300 hover:text-white border border-slate-700"
              aria-label="Toggle mobile menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden bg-[#080B14]/95 backdrop-blur-xl pt-24 px-6 pb-8 flex flex-col justify-between">
          <div className="space-y-2">
            <div className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-3">
              Navigation
            </div>
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-2.5 text-base font-medium text-slate-200 hover:text-blue-400 hover:bg-white/[0.04] rounded-xl transition-all"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="pt-6 border-t border-slate-800 space-y-3">
            <a
              href={resumeUrl}
              download="Anubhav_Singh_Resume.pdf"
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-medium text-sm transition-colors shadow-lg shadow-blue-600/25"
            >
              <FileDown className="w-4 h-4" />
              <span>Download Resume PDF</span>
            </a>

            <Link
              href="/admin"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-700 text-sm font-medium transition-colors"
            >
              <ShieldCheck className="w-4 h-4 text-blue-400" />
              <span>Admin Portal</span>
            </Link>
          </div>
        </div>
      )}
    </>
  );
}

