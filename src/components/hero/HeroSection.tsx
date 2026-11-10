"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight, FileDown, Mail, Github, Linkedin, ChevronDown } from "lucide-react";
import { Profile } from "@/types/portfolio";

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
      {/* Subtle background grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left column – text */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Availability badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-800/80 border border-emerald-500/30 text-xs font-mono text-emerald-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              {profile.availability_status || "Open to SDE | FDE | AI/ML Engineering Roles"}
            </div>
            {/* Location & education */}
            <div className="text-xs font-mono text-slate-400 flex items-center gap-2 mt-1">
              <span className="text-cyan-400">{profile.location || "India"}</span> •
              <span className="text-violet-400">{profile.education || "KIET & IIT Madras"}</span>
            </div>
            {/* Name & role */}
            <div className="space-y-3">
              <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight font-serif text-primary-dark uppercase">
                {profile.name}
              </h1>
              <h2 className="text-lg md:text-2xl font-mono font-medium tracking-normal text-slate-100">
                {profile.title}
              </h2>
            </div>
            {/* Main headline */}
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-100 leading-tight">
              {profile.headline}
            </h2>
            {/* Supporting sub‑headline */}
            <p className="text-base md:text-lg text-slate-400 max-w-2xl leading-relaxed">
              {profile.subheadline}
            </p>
            {/* Action buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-2">
              <button
                onClick={() => scrollTo('projects')}
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-medium text-sm transition-all duration-300 shadow-lg hover:shadow-amber-500/40 hover:-translate-y-0.5"
              >
                <span>View My Projects</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
              {onOpenResumeModal ? (
                <button
                  onClick={onOpenResumeModal}
                  className="flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700/80 font-medium text-sm transition-all hover:border-slate-600 hover:-translate-y-0.5"
                >
                  <FileDown className="w-4 h-4 text-cyan-400" />
                  <span>Resume</span>
                </button>
              ) : (
                <a
                  href={profile.resume_url}
                  download="Anubhav_Singh_Resume.pdf"
                  className="flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700/80 font-medium text-sm transition-all hover:border-slate-600 hover:-translate-y-0.5"
                >
                  <FileDown className="w-4 h-4 text-cyan-400" />
                  <span>Download Resume</span>
                </a>
              )}
              <button
                onClick={() => scrollTo('contact')}
                className="flex items-center gap-2 px-5 py-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-slate-300 hover:text-white border border-white/[0.1] font-medium text-sm transition-all hover:-translate-y-0.5"
              >
                <Mail className="w-4 h-4 text-blue-400" />
                <span>Let's Connect</span>
              </button>
            </div>
            {/* Social links */}
            <div className="flex items-center justify-center lg:justify-start gap-4 pt-4 border-t border-slate-800/80">
              <a
                href={profile.github_url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-800/90 text-slate-400 hover:text-white border border-slate-700/60 transition-all"
                aria-label="GitHub Profile"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={profile.linkedin_url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-800/90 text-slate-400 hover:text-blue-400 border border-slate-700/60 transition-all"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-800/90 text-slate-400 hover:text-cyan-400 border border-slate-700/60 transition-all"
                aria-label="Email Anubhav"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>
          {/* Right column – portrait */}
          <div className="lg:col-span-5 flex justify-center items-center">
            <div className="relative w-96 h-[480px] rounded-xl overflow-hidden shadow-md border border-gray-700/30">
              <Image src={avatarSrc} alt="Profile" fill className="object-cover" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom scroll indicator */}
      <div className="flex justify-center pt-10">
        <button
          onClick={() => scrollTo('about')}
          className="flex flex-col items-center gap-1.5 text-xs text-slate-400 hover:text-slate-300 transition-colors animate-bounce"
          aria-label="Scroll down to About section"
        >
          <span>Explore Portfolio</span>
          <ChevronDown className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
}
