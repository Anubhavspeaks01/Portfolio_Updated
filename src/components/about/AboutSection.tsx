"use client";

import React from "react";
import Image from "next/image";
import {
  Brain,
  Cpu,
  Layers,
  Cloud,
  Rocket,
  CheckCircle2,
  Terminal,
  Database,
  Briefcase,
  Award,
  Github,
  Linkedin,
  Mail,
  GraduationCap,
} from "lucide-react";
import { Profile } from "@/types/portfolio";

interface AboutSectionProps {
  profile: Profile;
}

export default function AboutSection({ profile }: AboutSectionProps) {
  const avatarSrc = profile.avatar_url || "/anubhavpic.jpeg";

  const highlights = [
    {
      title: "Practical AI Solutions",
      description: "Developing robust, real-world machine learning systems rather than toy scripts.",
      icon: Brain,
      color: "text-blue-400",
      border: "border-blue-500/20",
    },
    {
      title: "Agentic AI & RAG",
      description: "Exploring multi-agent workflows, autonomous reflection loops, and multimodal retrieval.",
      icon: Layers,
      color: "text-violet-400",
      border: "border-violet-500/20",
    },
    {
      title: "Scalable ML Pipelines",
      description: "Building reproducible MLOps with automated data versioning, MLflow tracking, and Docker.",
      icon: Cpu,
      color: "text-cyan-400",
      border: "border-cyan-500/20",
    },
    {
      title: "Cloud & DevOps",
      description: "Architecting cloud-native solutions on AWS with automated CI/CD and production monitoring.",
      icon: Cloud,
      color: "text-emerald-400",
      border: "border-emerald-500/20",
    },
    {
      title: "Business Problem Solving",
      description: "Engineering technology to unlock genuine efficiency and customer value for startups and enterprises.",
      icon: Rocket,
      color: "text-amber-400",
      border: "border-amber-500/20",
    },
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-[#080B14]">
      {/* Background radial accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-violet-600/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-mono text-blue-400">
            <Terminal className="w-3.5 h-3.5" />
            <span>ENGINEERING BACKGROUND</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            About Me
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Bridging cutting-edge AI research with production-grade engineering to build reliable, high-impact digital systems.
          </p>
        </div>

        {/* Narrative, Portrait Card & Stats Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-14">
          {/* Left Column: Portrait Card */}
          <div className="lg:col-span-4 glass-panel rounded-3xl p-6 border border-white/[0.08] space-y-5 text-center relative overflow-hidden group shadow-2xl shadow-black/30">
            {/* Top decorative glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-24 bg-gradient-to-b from-blue-500/20 to-transparent blur-xl pointer-events-none" />

            {/* Photo frame */}
            <div className="relative w-44 h-52 sm:w-52 sm:h-60 mx-auto rounded-2xl p-[2px] bg-gradient-to-b from-blue-500 via-violet-500 to-cyan-400 shadow-xl shadow-blue-500/20">
              <div className="w-full h-full rounded-[14px] overflow-hidden relative bg-slate-950">
                <Image
                  src={avatarSrc}
                  alt={profile.name}
                  fill
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  priority
                />
              </div>
            </div>

            {/* Profile Summary info */}
            <div className="space-y-1">
              <h3 className="text-xl font-bold text-white">{profile.name}</h3>
              <p className="text-xs font-mono text-cyan-400">
                AI/ML Engineer & GenAI Developer
              </p>
            </div>

            {/* Academic Pills */}
            <div className="space-y-1.5 pt-2 border-t border-slate-800 text-left text-xs font-mono text-slate-300">
              <div className="flex items-center gap-2 p-2 rounded-xl bg-slate-900/60 border border-slate-800">
                <GraduationCap className="w-4 h-4 text-cyan-400 shrink-0" />
                <span className="truncate">B.Tech AI & ML (KIET)</span>
              </div>
              <div className="flex items-center gap-2 p-2 rounded-xl bg-slate-900/60 border border-slate-800">
                <GraduationCap className="w-4 h-4 text-violet-400 shrink-0" />
                <span className="truncate">BS Data Science (IIT Madras)</span>
              </div>
            </div>

            {/* Quick Socials */}
            <div className="flex items-center justify-center gap-3 pt-2">
              <a
                href={profile.github_url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800 transition-colors"
                title="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={profile.linkedin_url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-blue-400 border border-slate-800 transition-colors"
                title="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-cyan-400 border border-slate-800 transition-colors"
                title="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Column: Bio Narrative & Dynamic Counters */}
          <div className="lg:col-span-8 space-y-6">
            {/* Bio Card */}
            <div className="glass-panel rounded-3xl p-6 sm:p-8 space-y-4 border border-white/[0.08]">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-blue-400" />
                <span>Engineering Journey & Mission</span>
              </h3>

              {profile.bio_paragraphs && profile.bio_paragraphs.length > 0 ? (
                profile.bio_paragraphs.map((paragraph, idx) => (
                  <p key={idx} className="text-slate-300 text-sm sm:text-base leading-relaxed">
                    {paragraph}
                  </p>
                ))
              ) : (
                <p className="text-slate-300 text-sm leading-relaxed">
                  I am an AI/ML Engineer focused on generative AI, autonomous agentic systems, and full-stack software development.
                </p>
              )}

              <div className="pt-4 border-t border-slate-800 flex flex-wrap gap-4 text-xs font-mono text-slate-400">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>KIET Group of Institutions (B.Tech CSE - AI & ML)</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                  <span>IIT Madras (BS Data Science)</span>
                </div>
              </div>
            </div>

            {/* Live Dynamic Counters Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {/* Stat 1 */}
              <div className="glass-panel rounded-2xl p-5 border border-blue-500/20 hover:border-blue-500/40 transition-colors">
                <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400 mb-2">
                  <Rocket className="w-4 h-4" />
                </div>
                <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono">
                  {profile.stats.projects_completed}+
                </div>
                <div className="text-[11px] text-slate-400 mt-1 font-medium">
                  Projects Completed
                </div>
              </div>

              {/* Stat 2 */}
              <div className="glass-panel rounded-2xl p-5 border border-violet-500/20 hover:border-violet-500/40 transition-colors">
                <div className="w-8 h-8 rounded-lg bg-violet-500/10 flex items-center justify-center text-violet-400 mb-2">
                  <Cpu className="w-4 h-4" />
                </div>
                <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono">
                  {profile.stats.technologies_explored}+
                </div>
                <div className="text-[11px] text-slate-400 mt-1 font-medium">
                  Tech Explored
                </div>
              </div>

              {/* Stat 3 */}
              <div className="glass-panel rounded-2xl p-5 border border-cyan-500/20 hover:border-cyan-500/40 transition-colors">
                <div className="w-8 h-8 rounded-lg bg-cyan-500/10 flex items-center justify-center text-cyan-400 mb-2">
                  <Award className="w-4 h-4" />
                </div>
                <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono">
                  {profile.stats.certifications_count}+
                </div>
                <div className="text-[11px] text-slate-400 mt-1 font-medium">
                  Certifications
                </div>
              </div>

              {/* Stat 4 */}
              <div className="glass-panel rounded-2xl p-5 border border-emerald-500/20 hover:border-emerald-500/40 transition-colors">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400 mb-2">
                  <Briefcase className="w-4 h-4" />
                </div>
                <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono">
                  {profile.stats.years_experience}
                </div>
                <div className="text-[11px] text-slate-400 mt-1 font-medium">
                  Experience
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Core Pillars / Highlights Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {highlights.map((h) => {
            const Icon = h.icon;
            return (
              <div
                key={h.title}
                className={`glass-panel rounded-xl p-4 border ${h.border} hover:bg-slate-900/60 transition-all hover:-translate-y-1`}
              >
                <Icon className={`w-6 h-6 ${h.color} mb-3`} />
                <h4 className="text-sm font-semibold text-white mb-1.5">{h.title}</h4>
                <p className="text-xs text-slate-400 leading-relaxed">{h.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
