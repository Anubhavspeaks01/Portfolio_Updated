"use client";

import React from "react";
import {
  Briefcase,
  Calendar,
  MapPin,
  CheckCircle2,
  ChevronRight,
  Sparkles,
  Building2,
  Star,
  Zap,
} from "lucide-react";
import { Experience } from "@/types/portfolio";

interface ExperienceSectionProps {
  experiences: Experience[];
}

export default function ExperienceSection({ experiences }: ExperienceSectionProps) {
  // Filter only published entries for the public site, sorted by sort_order
  const published = experiences
    .filter((e) => e.is_published)
    .sort((a, b) => a.sort_order - b.sort_order);

  return (
    <section id="experience" className="py-24 relative bg-[#080B14]">
      {/* Background Glow */}
      <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-violet-600/5 blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/3 left-1/4 w-96 h-96 bg-blue-600/5 blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-mono text-blue-400">
            <Briefcase className="w-3.5 h-3.5" />
            <span>SOFTWARE & AI TRACK RECORD</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Work Experience & Internships
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Demonstrated engineering experience in software development, full-stack microservices, CRM workflows, and latency-optimized conversational AI systems.
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="max-w-4xl mx-auto relative">
          {/* Vertical Glowing Line */}
          <div className="absolute left-4 sm:left-1/2 top-4 bottom-4 w-px bg-gradient-to-b from-blue-500 via-violet-500 to-transparent -translate-x-1/2 hidden sm:block" />

          <div className="space-y-12">
            {published.map((exp, idx) => {
              const isEven = idx % 2 === 0;
              const isPriority =
                exp.organization.toLowerCase().includes("xcoachkart") || idx === 0;

              return (
                <div
                  key={exp.id}
                  className={`relative flex flex-col sm:flex-row items-center gap-8 ${
                    isEven ? "sm:flex-row-reverse" : ""
                  }`}
                >
                  {/* Central Timeline Pulse Dot */}
                  <div
                    className={`hidden sm:flex absolute left-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-slate-950 border-2 items-center justify-center z-10 shadow-lg ${
                      isPriority
                        ? "border-blue-400 shadow-blue-500/40"
                        : "border-slate-600 shadow-slate-900"
                    }`}
                  >
                    <div
                      className={`w-2.5 h-2.5 rounded-full ${
                        isPriority ? "bg-cyan-300 animate-ping" : "bg-blue-400"
                      }`}
                    />
                  </div>

                  {/* Content Card */}
                  <div className="w-full sm:w-[calc(50%-2rem)]">
                    <div
                      className={`glass-panel rounded-2xl p-6 sm:p-7 border transition-all duration-300 shadow-xl shadow-black/20 group relative overflow-hidden ${
                        isPriority
                          ? "border-blue-500/50 bg-[#0e1629] hover:border-cyan-400/70 hover:shadow-blue-500/20"
                          : "border-white/[0.08] hover:border-blue-500/40 hover:bg-[#12192b]"
                      }`}
                    >
                      {/* Priority Highlight Badge for SDE & FDE Relevance */}
                      {isPriority && (
                        <div className="flex items-center gap-1.5 px-3 py-1 mb-3 rounded-full bg-gradient-to-r from-blue-500/20 via-violet-500/20 to-cyan-500/20 border border-blue-500/30 text-[11px] font-mono text-cyan-300 w-fit">
                          <Zap className="w-3.5 h-3.5 text-cyan-400" />
                          <span>Core SDE / FDE Experience</span>
                        </div>
                      )}

                      {/* Top Bar: Logo, Organization & Duration */}
                      <div className="flex items-start justify-between gap-3 mb-3">
                        <div className="flex items-center gap-3">
                          {/* Company Logo Placeholder */}
                          <div
                            className={`w-11 h-11 rounded-xl p-[1.5px] shrink-0 flex items-center justify-center ${
                              isPriority
                                ? "bg-gradient-to-br from-blue-500 via-cyan-400 to-violet-500 shadow-md shadow-blue-500/20"
                                : "bg-slate-800 border border-slate-700"
                            }`}
                          >
                            <div className="w-full h-full bg-[#0a0f1d] rounded-[10px] flex items-center justify-center text-xs font-mono font-bold text-white">
                              {exp.organization
                                .split(" ")
                                .map((w) => w[0])
                                .slice(0, 2)
                                .join("")}
                            </div>
                          </div>

                          <div>
                            <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-blue-300 transition-colors">
                              {exp.position}
                            </h3>
                            <div className="text-xs sm:text-sm font-semibold text-cyan-400 flex items-center gap-1.5">
                              <Building2 className="w-3.5 h-3.5" />
                              <span>{exp.organization}</span>
                            </div>
                          </div>
                        </div>

                        <span className="text-[10px] font-mono text-slate-400 bg-slate-900/80 px-2.5 py-1 rounded-md border border-slate-800 shrink-0">
                          {exp.employment_type}
                        </span>
                      </div>

                      {/* Dates & Location */}
                      <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-slate-400 mb-3 pt-1 border-t border-slate-800/60">
                        <span className="flex items-center gap-1.5 text-blue-300 font-medium">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>
                            {exp.start_date} – {exp.end_date}
                          </span>
                        </span>
                        {exp.location && (
                          <span className="flex items-center gap-1 text-slate-400">
                            <MapPin className="w-3 h-3" />
                            <span>{exp.location}</span>
                          </span>
                        )}
                      </div>

                      {/* Overview Description */}
                      <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-4">
                        {exp.description}
                      </p>

                      {/* Responsibilities & Key Contributions */}
                      {exp.responsibilities && exp.responsibilities.length > 0 && (
                        <div className="space-y-2 mb-4">
                          <h4 className="text-[11px] font-mono uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                            <Sparkles className="w-3 h-3 text-cyan-400" />
                            <span>Key Contributions & Engineering Scope</span>
                          </h4>
                          <ul className="space-y-1.5">
                            {exp.responsibilities.map((resp, rIdx) => (
                              <li
                                key={rIdx}
                                className="flex items-start gap-2 text-xs text-slate-300 leading-relaxed"
                              >
                                <ChevronRight className="w-3.5 h-3.5 text-blue-400 flex-shrink-0 mt-0.5" />
                                <span>{resp}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* Technologies Used */}
                      {exp.skills_used && exp.skills_used.length > 0 && (
                        <div className="pt-3 border-t border-slate-800/80">
                          <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400 mb-1.5">
                            Technologies & Tools
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {exp.skills_used.map((skill) => (
                              <span
                                key={skill}
                                className="px-2 py-0.5 rounded-md bg-slate-900 border border-slate-700/60 text-[10px] font-mono text-slate-300"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Empty Spacer column for desktop balance */}
                  <div className="hidden sm:block w-[calc(50%-2rem)]" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
