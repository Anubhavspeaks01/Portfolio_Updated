"use client";

import React, { useState, useEffect } from "react";
import {
  Search,
  X,
  FileDown,
  Layers,
  Sparkles,
  Briefcase,
  GraduationCap,
  Award,
  Mail,
  Github,
  Linkedin,
  Sun,
  Moon,
  ExternalLink,
  Code2,
} from "lucide-react";
import { Project } from "@/types/portfolio";

interface CommandMenuProps {
  isOpen: boolean;
  onClose: () => void;
  projects: Project[];
  resumeUrl?: string;
  githubUrl?: string;
  linkedinUrl?: string;
}

export default function CommandMenu({
  isOpen,
  onClose,
  projects,
  resumeUrl = "/resume.pdf",
  githubUrl = "https://github.com/Anubhavspeaks01",
  linkedinUrl = "https://linkedin.com/in/anubhavsingh-dev",
}: CommandMenuProps) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        if (isOpen) onClose();
        else onClose(); // parent handles toggle
      }
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const navigateTo = (selector: string) => {
    onClose();
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const filteredProjects = projects.filter(
    (p) =>
      p.title.toLowerCase().includes(query.toLowerCase()) ||
      p.tech_stack.some((t) => t.toLowerCase().includes(query.toLowerCase())) ||
      p.short_description.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-black/70 backdrop-blur-md">
      <div
        className="w-full max-w-xl bg-[#0e1424] border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="flex items-center px-4 py-3.5 border-b border-slate-800 gap-3">
          <Search className="w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Type a command or search projects, tech stack..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
            className="w-full bg-transparent text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none"
          />
          <button
            onClick={onClose}
            className="p-1 rounded hover:bg-slate-800 text-slate-400 hover:text-slate-200"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Command Menu Results */}
        <div className="max-h-[380px] overflow-y-auto p-2 space-y-4 text-xs font-sans">
          {/* Projects results */}
          {filteredProjects.length > 0 && (
            <div>
              <div className="px-3 py-1.5 text-[11px] font-mono text-slate-400 uppercase tracking-wider">
                Projects ({filteredProjects.length})
              </div>
              <div className="space-y-1">
                {filteredProjects.map((project) => (
                  <button
                    key={project.id}
                    onClick={() => navigateTo("#projects")}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-xl hover:bg-blue-600/10 hover:text-blue-400 text-slate-200 text-left transition-colors group"
                  >
                    <div className="flex items-center gap-2.5">
                      <Code2 className="w-4 h-4 text-cyan-400" />
                      <div>
                        <div className="font-medium text-slate-200 group-hover:text-blue-300">
                          {project.title}
                        </div>
                        <div className="text-[11px] text-slate-400 truncate max-w-sm">
                          {project.tech_stack.slice(0, 4).join(" • ")}
                        </div>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono text-slate-400 group-hover:text-blue-400">
                      Jump →
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quick Navigation Sections */}
          <div>
            <div className="px-3 py-1.5 text-[11px] font-mono text-slate-400 uppercase tracking-wider">
              Sections
            </div>
            <div className="grid grid-cols-2 gap-1">
              {[
                { label: "About Me", href: "#about", icon: Sparkles },
                { label: "Technical Skills", href: "#skills", icon: Layers },
                { label: "Featured Projects", href: "#projects", icon: Code2 },
                { label: "Experience & Timeline", href: "#experience", icon: Briefcase },
                { label: "Education", href: "#education", icon: GraduationCap },
                { label: "Certifications", href: "#certifications", icon: Award },
                { label: "Services & Capabilities", href: "#services", icon: Sparkles },
                { label: "Contact Anubhav", href: "#contact", icon: Mail },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.label}
                    onClick={() => navigateTo(item.href)}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-slate-800 text-slate-300 hover:text-white text-left transition-colors"
                  >
                    <Icon className="w-3.5 h-3.5 text-blue-400" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Actions & Links */}
          <div className="pt-2 border-t border-slate-800/80">
            <div className="px-3 py-1.5 text-[11px] font-mono text-slate-400 uppercase tracking-wider">
              Actions & Socials
            </div>
            <div className="space-y-1">
              <a
                href={resumeUrl}
                download="Anubhav_Singh_Resume.pdf"
                className="flex items-center justify-between px-3 py-2 rounded-lg hover:bg-slate-800 text-slate-300 hover:text-white"
              >
                <div className="flex items-center gap-2">
                  <FileDown className="w-3.5 h-3.5 text-violet-400" />
                  <span>Download Resume PDF</span>
                </div>
                <ExternalLink className="w-3 h-3 text-slate-500" />
              </a>

              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between px-3 py-2 rounded-lg hover:bg-slate-800 text-slate-300 hover:text-white"
              >
                <div className="flex items-center gap-2">
                  <Github className="w-3.5 h-3.5 text-slate-400" />
                  <span>GitHub Profile</span>
                </div>
                <ExternalLink className="w-3 h-3 text-slate-500" />
              </a>

              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between px-3 py-2 rounded-lg hover:bg-slate-800 text-slate-300 hover:text-white"
              >
                <div className="flex items-center gap-2">
                  <Linkedin className="w-3.5 h-3.5 text-blue-400" />
                  <span>LinkedIn Profile</span>
                </div>
                <ExternalLink className="w-3 h-3 text-slate-500" />
              </a>
            </div>
          </div>
        </div>

        {/* Footer info bar */}
        <div className="px-4 py-2.5 bg-slate-950/60 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
          <span>Tip: Press ESC to exit</span>
          <span className="font-mono">Anubhav Singh Portfolio</span>
        </div>
      </div>
    </div>
  );
}

