"use client";

import React from "react";
import Image from "next/image";
import {
  ArrowRight,
  FileDown,
  Mail,
  Github,
  Linkedin,
  Sparkles,
  ChevronDown,
  Terminal,
  MapPin,
} from "lucide-react";
import { Profile } from "@/types/portfolio";
import NeuralVisual from "./NeuralVisual";

interface HeroSectionProps {
  profile: Profile;
  onOpenResumeModal?: () => void;
}

export default function HeroSection({ profile, onOpenResumeModal }: HeroSectionProps) {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const avatarSrc = profile.avatar_url || "/anubhavpic.jpeg";

  return (
    <section className="relative min-h-[92vh] flex items-center justify-center pt-24 pb-16 overflow-hidden">
      {/* Background Gradients & Ambient Glow */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-blue-600/10 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-[450px] h-[450px] bg-violet-600/10 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Text & Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Avatar & Availability Header Badge */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              {/* Profile Photo Avatar */}
              <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl p-[2.5px] bg-gradient-to-br from-blue-500 via-violet-500 to-cyan-400 shadow-xl shadow-blue-500/25 shrink-0 group">
                <div className="w-full h-full rounded-[13px] overflow-hidden relative bg-slate-950">
                  <Image
                    src={avatarSrc}
                    alt={profile.name}
                    fill
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    priority
                  />
                </div>
                {/* Active Status Pulse */}
                <span className="absolute -bottom-1 -right-1 flex h-4 w-4">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-500 border-2 border-[#080B14]" />
                </span>
              </div>

              {/* Status details */}
              <div className="space-y-1.5 text-center sm:text-left">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-emerald-500/30 text-xs font-mono text-emerald-400 shadow-md backdrop-blur-md">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span>{profile.availability_status}</span>
                </div>
                <div className="text-xs font-mono text-slate-400 flex items-center justify-center sm:justify-start gap-2">
                  <span className="text-cyan-400 font-medium">@Anubhavspeaks01</span>
                  <span>•</span>
                  <span>{profile.location}</span>
                  <span>•</span>
                  <span className="text-violet-400">KIET & IIT Madras</span>
                </div>
              </div>
            </div>

            {/* Name & Titles */}
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white uppercase">
                <span className="block">{profile.name}</span>
                <span className="text-lg sm:text-xl md:text-2xl font-mono font-medium tracking-normal text-gradient-accent block mt-2">
                  {profile.title}
                </span>
              </h1>

              {/* Headline */}
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-slate-100 leading-tight">
                {profile.headline}
              </h2>

              {/* Subheadline */}
              <p className="text-base sm:text-lg text-slate-400 max-w-2xl leading-relaxed">
                {profile.subheadline}
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-2">
              {/* View Projects */}
              <button
                onClick={() => scrollTo("projects")}
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 text-white font-medium text-sm transition-all duration-300 shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:-translate-y-0.5 group"
              >
                <span>View My Projects</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>

              {/* Download Resume / View */}
              {onOpenResumeModal ? (
                <button
                  onClick={onOpenResumeModal}
                  className="flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-slate-200 border border-slate-700/80 font-medium text-sm transition-all hover:border-slate-600 hover:-translate-y-0.5"
                >
                  <FileDown className="w-4 h-4 text-cyan-400" />
                  <span>Resume</span>
                </button>
              ) : (
                <a
                  href={profile.resume_url}
                  download="Anubhav_Singh_Resume.pdf"
                  className="flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-slate-200 border border-slate-700/80 font-medium text-sm transition-all hover:border-slate-600 hover:-translate-y-0.5"
                >
                  <FileDown className="w-4 h-4 text-cyan-400" />
                  <span>Download Resume</span>
                </a>
              )}

              {/* Let's Connect */}
              <button
                onClick={() => scrollTo("contact")}
                className="flex items-center gap-2 px-5 py-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-slate-300 hover:text-white border border-white/[0.1] font-medium text-sm transition-all hover:-translate-y-0.5"
              >
                <Mail className="w-4 h-4 text-blue-400" />
                <span>Let's Connect</span>
              </button>
            </div>

            {/* Social Links & Location Bar */}
            <div className="flex items-center justify-center lg:justify-start gap-4 pt-4 border-t border-slate-800/80">
              <a
                href={profile.github_url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-700/60 transition-all hover:border-slate-500"
                aria-label="GitHub Profile"
              >
                <Github className="w-4 h-4" />
              </a>

              <a
                href={profile.linkedin_url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-400 hover:text-blue-400 border border-slate-700/60 transition-all hover:border-blue-500/50"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4" />
              </a>

              <a
                href={`mailto:${profile.email}`}
                className="p-2.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-400 hover:text-cyan-400 border border-slate-700/60 transition-all hover:border-cyan-500/50"
                aria-label="Email Anubhav"
              >
                <Mail className="w-4 h-4" />
              </a>

              <div className="h-4 w-px bg-slate-800 mx-1" />

              <div className="flex items-center gap-1.5 text-xs font-mono text-slate-400">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                <span>{profile.location}</span>
              </div>
            </div>
          </div>

          {/* Right Column: AI / Neural Canvas Visual */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            <NeuralVisual />
          </div>
        </div>

        {/* Bottom subtle scroll indicator */}
        <div className="flex justify-center pt-10">
          <button
            onClick={() => scrollTo("about")}
            className="flex flex-col items-center gap-1.5 text-xs text-slate-400 hover:text-slate-300 transition-colors animate-bounce"
            aria-label="Scroll down to About section"
          >
            <span>Explore Portfolio</span>
            <ChevronDown className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
