"use client";

import React from "react";
import { GraduationCap, Calendar, CheckCircle2, Award, BookOpen } from "lucide-react";
import { Education } from "@/types/portfolio";

interface EducationSectionProps {
  education: Education[];
}

export default function EducationSection({ education }: EducationSectionProps) {
  return (
    <section id="education" className="py-24 relative bg-[#080B14]">
      {/* Background Accent */}
      <div className="absolute top-1/3 left-1/3 w-80 h-80 bg-blue-600/5 blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-xs font-mono text-violet-400">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>ACADEMIC FOUNDATION</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Education & Honors
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Dual academic rigor encompassing artificial intelligence engineering and mathematical data science foundations.
          </p>
        </div>

        {/* Education Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {education.map((item) => (
            <div
              key={item.id}
              className="glass-panel rounded-2xl p-6 sm:p-8 border border-white/[0.08] hover:border-violet-500/40 hover:bg-[#12182b] transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between shadow-xl shadow-black/20 group"
            >
              <div>
                {/* Year Badge */}
                <div className="flex items-center justify-between mb-4">
                  <span className="px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400 font-mono text-xs font-semibold flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>
                      {item.start_year} – {item.end_year}
                    </span>
                  </span>

                  <span className="text-xs font-mono text-slate-400 flex items-center gap-1">
                    <BookOpen className="w-3.5 h-3.5 text-blue-400" />
                    <span>Degree Program</span>
                  </span>
                </div>

                {/* Institution & Degree */}
                <h3 className="text-xl font-bold text-white group-hover:text-violet-300 transition-colors">
                  {item.institution}
                </h3>
                <div className="text-sm font-semibold text-cyan-400 mt-1 mb-3">
                  {item.degree} • {item.field_of_study}
                </div>

                {/* Description */}
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-5">
                  {item.description}
                </p>

                {/* Achievements / Highlights */}
                {item.achievements && item.achievements.length > 0 && (
                  <div className="space-y-2 pt-3 border-t border-slate-800">
                    <h4 className="text-[11px] font-mono uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                      <Award className="w-3.5 h-3.5 text-amber-400" />
                      <span>Key Highlights & Focus</span>
                    </h4>
                    <ul className="space-y-1.5">
                      {item.achievements.map((ach, aIdx) => (
                        <li
                          key={aIdx}
                          className="flex items-start gap-2 text-xs text-slate-300"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0 mt-0.5" />
                          <span>{ach}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Institution verified pill */}
              <div className="mt-6 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-mono text-slate-400">
                <span>Verified Academic Credentials</span>
                <span className="text-violet-400 font-medium">Official Record</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

