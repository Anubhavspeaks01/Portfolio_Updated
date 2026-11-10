"use client";

import React from "react";
import {
  BrainCircuit,
  Sparkles,
  Layers,
  Bot,
  LineChart,
  Server,
  Cpu,
  GitBranch,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { Service } from "@/types/portfolio";

interface ServicesSectionProps {
  services: Service[];
}

export default function ServicesSection({ services }: ServicesSectionProps) {
  const getIcon = (name: string) => {
    switch (name) {
      case "BrainCircuit":
        return BrainCircuit;
      case "Sparkles":
        return Sparkles;
      case "Layers":
        return Layers;
      case "Bot":
        return Bot;
      case "LineChart":
        return LineChart;
      case "Server":
        return Server;
      case "Cpu":
        return Cpu;
      case "GitBranch":
        return GitBranch;
      default:
        return Sparkles;
    }
  };

  const scrollToContact = () => {
    const el = document.getElementById("contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="services" className="py-24 relative bg-[#080B14]">
      {/* Background radial glow */}
      <div className="absolute top-1/2 right-1/3 w-[500px] h-[500px] bg-violet-600/5 blur-[150px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-xs font-mono text-violet-400">
            <Sparkles className="w-3.5 h-3.5" />
            <span>SOLUTIONS & EXPERTISE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            What I Can Build For You
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            From proof-of-concept AI prototypes to scalable, enterprise-grade machine learning deployments and agentic systems.
          </p>
        </div>

        {/* Services Grid (8 Services) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {services.map((service) => {
            const Icon = getIcon(service.icon_name);
            return (
              <div
                key={service.id}
                className="glass-panel rounded-2xl p-6 border border-white/[0.08] hover:border-violet-500/40 hover:bg-[#12192b] transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between shadow-xl shadow-black/20 group"
              >
                <div>
                  {/* Icon */}
                  <div className="w-12 h-12 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center text-violet-400 group-hover:bg-violet-600 group-hover:text-white transition-all duration-300 mb-5 shadow-inner">
                    <Icon className="w-6 h-6" />
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-base font-bold text-white group-hover:text-violet-300 transition-colors mb-2">
                    {service.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">
                    {service.description}
                  </p>

                  {/* Deliverables */}
                  {service.deliverables && service.deliverables.length > 0 && (
                    <div className="space-y-1.5 pt-3 border-t border-slate-800">
                      {service.deliverables.map((item, dIdx) => (
                        <div
                          key={dIdx}
                          className="flex items-center gap-1.5 text-[11px] text-slate-400 font-mono"
                        >
                          <CheckCircle2 className="w-3 h-3 text-cyan-400 flex-shrink-0" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="mt-5 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-violet-400 font-medium">
                  <span>Custom Solution</span>
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Impactful CTA Box */}
        <div className="glass-panel rounded-3xl p-8 sm:p-12 border border-blue-500/30 text-center max-w-4xl mx-auto relative overflow-hidden shadow-2xl shadow-blue-500/10">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 via-violet-600/10 to-cyan-600/10 pointer-events-none" />

          <div className="relative z-10 space-y-4">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
              Have an idea? Let's build something impactful together.
            </h3>
            <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto">
              Whether you need an autonomous agent workflow, a custom multimodal RAG system, or end-to-end full-stack software development.
            </p>
            <div className="pt-3">
              <button
                onClick={scrollToContact}
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-semibold text-sm transition-all duration-300 shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:-translate-y-0.5"
              >
                <span>Initiate A Collaboration</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

