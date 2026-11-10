"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { X, ExternalLink, Award, FileText, CheckCircle2, Download } from "lucide-react";
import { Certification } from "@/types/portfolio";

interface CertificateModalProps {
  cert: Certification | null;
  onClose: () => void;
}

export default function CertificateModal({ cert, onClose }: CertificateModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (cert) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [cert, onClose]);

  if (!cert) return null;

  const isPdf = cert.file_type === "pdf" || cert.file_url.toLowerCase().endsWith(".pdf");

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl bg-[#0e1424] border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden my-8 animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-950/60">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400">
              <Award className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white line-clamp-1">{cert.title}</h3>
              <p className="text-xs text-slate-400 font-mono">{cert.issuing_organization}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Certificate Display (Image or PDF preview) */}
        <div className="relative w-full min-h-[340px] max-h-[500px] bg-slate-950 flex items-center justify-center p-4 overflow-hidden">
          {isPdf ? (
            <div className="w-full h-[450px] flex flex-col items-center justify-center space-y-4">
              <iframe
                src={`${cert.file_url}#toolbar=0`}
                className="w-full h-full rounded-lg border border-slate-800"
                title={cert.title}
              />
            </div>
          ) : (
            <div className="relative w-full h-80 sm:h-96">
              <Image
                src={cert.file_url}
                alt={cert.title}
                fill
                className="object-contain"
              />
            </div>
          )}
        </div>

        {/* Certificate Details Footer */}
        <div className="p-6 bg-[#0e1424] border-t border-slate-800 space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
            <div>
              <span className="text-slate-400 font-mono block">Category</span>
              <span className="font-semibold text-white">{cert.category}</span>
            </div>
            <div>
              <span className="text-slate-400 font-mono block">Issue Date</span>
              <span className="font-semibold text-white">{cert.issue_date}</span>
            </div>
            {cert.credential_id && (
              <div className="col-span-2 sm:col-span-1">
                <span className="text-slate-400 font-mono block">Credential ID</span>
                <span className="font-mono text-cyan-400 truncate block">
                  {cert.credential_id}
                </span>
              </div>
            )}
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-800">
            <div className="flex items-center gap-2">
              {cert.credential_url && (
                <a
                  href={cert.credential_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-medium shadow-md shadow-blue-600/20 transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Verify Credential</span>
                </a>
              )}

              <a
                href={cert.file_url}
                target="_blank"
                rel="noopener noreferrer"
                download
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium border border-slate-700 transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download</span>
              </a>
            </div>

            <button
              onClick={onClose}
              className="px-4 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 text-xs transition-colors"
            >
              Close Preview
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

