"use client";

import React, { useState } from "react";
import {
  FileText,
  Download,
  Eye,
  Calendar,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";
import ResumeModal from "./ResumeModal";

interface ResumeSectionProps {
  resumeUrl: string;
  updatedAt: string;
}

export default function ResumeSection({ resumeUrl, updatedAt }: ResumeSectionProps) {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <section id="resume" className="py-20 relative bg-[#080B14]">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-blue-600/5 blur-[140px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto glass-panel rounded-3xl p-8 sm:p-12 border border-white/[0.08] relative overflow-hidden shadow-2xl shadow-black/40">
          {/* Subtle decorative mesh */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-bl from-blue-500/10 via-violet-500/10 to-transparent blur-2xl pointer-events-none" />

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center relative z-10">
            {/* Left Column: Icon and Info */}
            <div className="md:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-mono text-blue-400">
                <FileText className="w-3.5 h-3.5" />
                <span>CURRICULUM VITAE</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Complete Engineering Resume
              </h2>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Detailed overview of my academic credentials, research endeavors, AI system architectures, industry internships, and technical publications.
              </p>

              <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-slate-400 pt-1">
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-blue-400" />
                  <span>Version Updated: <strong className="text-slate-200">{updatedAt}</strong></span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Verified Single-Page PDF Format</span>
                </div>
              </div>
            </div>

            {/* Right Column: Download & View CTAs */}
            <div className="md:col-span-4 flex flex-col gap-3">
              <a
                href={resumeUrl}
                download="Anubhav_Singh_Resume.pdf"
                className="w-full flex items-center justify-center gap-2.5 py-3.5 px-6 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 text-white font-medium text-sm transition-all duration-300 shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:-translate-y-0.5"
              >
                <Download className="w-4 h-4" />
                <span>Download Resume</span>
              </a>

              <button
                onClick={() => setModalOpen(true)}
                className="w-full flex items-center justify-center gap-2.5 py-3 px-6 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-slate-200 border border-slate-700/80 font-medium text-sm transition-all hover:border-slate-600"
              >
                <Eye className="w-4 h-4 text-cyan-400" />
                <span>View Online</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Online Resume Modal */}
      <ResumeModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        resumeUrl={resumeUrl}
        updatedAt={updatedAt}
      />
    </section>
  );
}

