"use client";

import React from "react";
import { Code2, Database, Layers, Monitor, Globe, Brain } from "lucide-react";

const fundamentals = [
  {
    title: "Data Structures & Algorithms",
    description: "Arrays, linked lists, trees, graphs, sorting, searching, recursion, and algorithmic complexity analysis — the core of efficient problem solving.",
    icon: Code2,
    color: "text-[#E87945]",
  },
  {
    title: "Object-Oriented Programming",
    description: "Classes, inheritance, polymorphism, encapsulation, interfaces, and design patterns for building maintainable, scalable software systems.",
    icon: Layers,
    color: "text-[#343C32]",
  },
  {
    title: "SQL",
    description: "Relational query language for data retrieval, joins, aggregations, indexing, and schema design across PostgreSQL and MySQL.",
    icon: Database,
    color: "text-[#E87945]",
  },
  {
    title: "Database Management Systems",
    description: "Database normalization, ACID transactions, indexing strategies, query optimization, and relational database administration.",
    icon: Database,
    color: "text-[#343C32]",
  },
  {
    title: "Operating Systems",
    description: "Process management, memory management, file systems, concurrency, synchronization, and OS-level performance considerations.",
    icon: Monitor,
    color: "text-[#E87945]",
  },
  {
    title: "Computer Networks",
    description: "TCP/IP stack, HTTP/HTTPS, DNS, routing, socket programming, and network security fundamentals for distributed systems.",
    icon: Globe,
    color: "text-[#343C32]",
  },
  {
    title: "Problem Solving",
    description: "Systematic decomposition of complex engineering problems into tractable components, with rigorous validation and testing.",
    icon: Brain,
    color: "text-[#E87945]",
  },
];

export default function EngineeringFundamentals() {
  return (
    <section id="engineering" className="relative dark-section py-[clamp(4rem,10vw,8rem)] overflow-hidden">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#343C32]/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#E87945]/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E87945]/15 border border-[#E87945]/30 text-[10px] font-mono uppercase tracking-wider text-[#E87945]">
            <Code2 className="w-3.5 h-3.5" />
            <span>Core Computer Science</span>
          </div>
          <h2 className="font-serif text-[clamp(2.25rem,5vw,3.5rem)] font-bold leading-[1.1] tracking-tight text-[#F4F1EA]">
            STRONG FOUNDATIONS.{" "}
            <span className="text-[#E87945]">PRACTICAL ENGINEERING.</span>
          </h2>
          <p className="mt-4 text-[#E8E1D5]/90 text-lg leading-relaxed max-w-2xl mx-auto">
            Core computer science fundamentals are non-negotiable for SDE and Forward Deployed Engineering roles. These foundations underpin every system I build.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {fundamentals.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="relative group premium-card p-8 hover:border-[#E87945]/50 transition-all duration-500">
                <div className="absolute top-6 left-6 w-10 h-10 rounded-lg bg-[#E87945]/10 flex items-center justify-center text-[#E87945] group-hover:bg-[#E87945] group-hover:text-[#171717] transition-all duration-300">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="mt-12 text-lg font-bold text-[#F4F1EA] group-hover:text-[#E87945] transition-colors">
                  {item.title}
                </h3>
                <p className="mt-4 text-[#E8E1D5]/80 text-sm leading-relaxed">{item.description}</p>
                <div className="mt-8 pt-6 border-t border-[#3A3A3A]/50 flex items-center gap-2">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#E87945]">Essential for SDE & FDE</span>
                </div>
              </div>
            );
          })}
        </div>
        <div className="mt-16 flex justify-center">
          <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-[#E87945]/50 to-transparent" />
        </div>
      </div>
    </section>
  );
}