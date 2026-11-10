"use client";

import React, { useState } from "react";
import {
  Code2,
  Brain,
  Database,
  Server,
  Workflow,
  Cloud,
  Search,
  Sparkles,
  Terminal,
} from "lucide-react";
import { Skill, SkillCategory } from "@/types/portfolio";

interface SkillsSectionProps {
  skills: Skill[];
}

export default function SkillsSection({ skills }: SkillsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const categories: Array<{ id: string; label: string; icon: any }> = [
    { id: "All", label: "All Competencies", icon: Sparkles },
    { id: "Core CS & Engineering", label: "Core CS (DSA/OOPS/DBMS)", icon: Terminal },
    { id: "Programming", label: "Programming", icon: Code2 },
    { id: "Backend & Development", label: "Backend & Full Stack", icon: Server },
    { id: "AI & Machine Learning", label: "AI & ML / GenAI", icon: Brain },
    { id: "MLOps & DevOps", label: "DevOps & Cloud", icon: Workflow },
    { id: "Data Science", label: "Data Science", icon: Database },
  ];

  const filteredSkills = skills.filter((skill) => {
    const matchesCategory =
      selectedCategory === "All" || skill.category === selectedCategory;
    const matchesQuery = skill.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchesCategory && matchesQuery;
  });

  return (
    <section id="skills" className="py-24 relative bg-[#080B14]">
      {/* Subtle background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-blue-600/5 blur-[150px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-xs font-mono text-violet-400">
            <Brain className="w-3.5 h-3.5" />
            <span>CORE COMPETENCIES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Technical Arsenal
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            From deep learning frameworks and autonomous agents to cloud deployments and production MLOps pipelines.
          </p>
        </div>

        {/* Filters and Search Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10">
          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
            {categories.map((cat) => {
              const Icon = cat.icon;
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                    isActive
                      ? "bg-blue-600 text-white shadow-md shadow-blue-600/25 border border-blue-400"
                      : "bg-slate-900/80 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-64">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search skill (e.g. LangGraph)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 bg-slate-900/80 border border-slate-800 rounded-full text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-500/80"
            />
          </div>
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5">
          {filteredSkills.map((skill) => {
            const isAdvanced = skill.proficiency_level === "Advanced";
            return (
              <div
                key={skill.id}
                className="group glass-panel rounded-xl p-3.5 border border-white/[0.08] hover:border-blue-500/40 hover:bg-[#131b2e] transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 group-hover:text-blue-400">
                      {skill.category.split(" ")[0]}
                    </span>
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        isAdvanced ? "bg-emerald-400" : "bg-cyan-400"
                      }`}
                      title={skill.proficiency_level || "Proficient"}
                    />
                  </div>
                  <h3 className="text-sm font-semibold text-slate-100 group-hover:text-white transition-colors">
                    {skill.name}
                  </h3>
                </div>

                <div className="mt-3 pt-2 border-t border-slate-800/80 flex items-center justify-between text-[10px] text-slate-400 font-mono">
                  <span>{skill.proficiency_level || "Proficient"}</span>
                  <span className="text-slate-500 group-hover:text-blue-400 transition-colors">
                    ✦
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {filteredSkills.length === 0 && (
          <div className="text-center py-12 text-slate-400 text-sm">
            No technical skills found matching "{searchQuery}".
          </div>
        )}
      </div>
    </section>
  );
}

