"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Award,
  ExternalLink,
  Calendar,
  FileCheck2,
  Eye,
  CheckCircle2,
} from "lucide-react";
import { Certification, CertificateCategory } from "@/types/portfolio";
import CertificateModal from "./CertificateModal";

interface CertificationsSectionProps {
  certifications: Certification[];
}

export default function CertificationsSection({ certifications }: CertificationsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeCert, setActiveCert] = useState<Certification | null>(null);

  const categories = [
    "All",
    "Cloud Computing",
    "Artificial Intelligence",
    "Machine Learning",
    "Data Science",
  ];

  const filteredCerts = certifications.filter((cert) => {
    if (selectedCategory === "All") return true;
    return cert.category === selectedCategory;
  });

  return (
    <section id="certifications" className="py-24 relative bg-[#080B14]">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-cyan-600/5 blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-xs font-mono text-cyan-400">
            <Award className="w-3.5 h-3.5" />
            <span>CREDENTIALS & SPECIALIZATIONS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Certifications & Accreditations
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Verified technical certifications in generative AI, cloud infrastructure, and advanced deep learning systems.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex items-center justify-center gap-2 overflow-x-auto pb-2 mb-10 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                selectedCategory === cat
                  ? "bg-cyan-600 text-white shadow-md shadow-cyan-600/25 border border-cyan-400"
                  : "bg-slate-900/80 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredCerts.map((cert) => (
            <div
              key={cert.id}
              className="glass-panel rounded-2xl overflow-hidden border border-white/[0.08] hover:border-cyan-500/40 hover:bg-[#12192b] transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between shadow-xl shadow-black/20 group"
            >
              <div>
                {/* Certificate Preview Thumbnail */}
                <div
                  className="relative h-44 w-full bg-slate-900 overflow-hidden cursor-pointer"
                  onClick={() => setActiveCert(cert)}
                >
                  <Image
                    src={cert.file_url}
                    alt={cert.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#101626] via-transparent to-black/30" />

                  {/* Overlay Eye button */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40 backdrop-blur-[2px]">
                    <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-cyan-600 text-white text-xs font-semibold shadow-lg">
                      <Eye className="w-3.5 h-3.5" />
                      <span>Preview</span>
                    </span>
                  </div>

                  {/* Category Pill */}
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-0.5 rounded-md bg-slate-950/80 border border-white/10 text-[10px] font-mono text-cyan-300 backdrop-blur-md">
                      {cert.category}
                    </span>
                  </div>
                </div>

                {/* Details */}
                <div className="p-5 space-y-2.5">
                  <h3
                    onClick={() => setActiveCert(cert)}
                    className="text-base font-bold text-white group-hover:text-cyan-300 transition-colors cursor-pointer line-clamp-2"
                  >
                    {cert.title}
                  </h3>

                  <div className="text-xs text-slate-300 font-medium flex items-center gap-1.5">
                    <FileCheck2 className="w-3.5 h-3.5 text-blue-400" />
                    <span>{cert.issuing_organization}</span>
                  </div>

                  <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 pt-1">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {cert.issue_date}
                    </span>
                    {cert.credential_id && (
                      <span className="truncate max-w-[120px] text-slate-400" title={cert.credential_id}>
                        ID: {cert.credential_id}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Footer actions */}
              <div className="px-5 py-3 bg-slate-950/60 border-t border-slate-800/80 flex items-center justify-between">
                <button
                  onClick={() => setActiveCert(cert)}
                  className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 transition-colors flex items-center gap-1"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>View Certificate</span>
                </button>

                {cert.credential_url && (
                  <a
                    href={cert.credential_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-700 transition-colors"
                    title="Verify online"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        {filteredCerts.length === 0 && (
          <div className="text-center py-14 text-slate-400 text-sm">
            No certifications found in this category.
          </div>
        )}
      </div>

      {/* Certificate Modal */}
      <CertificateModal cert={activeCert} onClose={() => setActiveCert(null)} />
    </section>
  );
}

