"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  LayoutDashboard,
  Code2,
  Brain,
  Briefcase,
  GraduationCap,
  Award,
  FileText,
  User,
  Sparkles,
  Inbox,
  LogOut,
  ExternalLink,
  Plus,
  Trash2,
  Edit,
  Save,
  CheckCircle2,
  AlertCircle,
  Upload,
  Eye,
  RefreshCw,
  Star,
  ChevronRight,
  Loader2,
  Globe,
  Settings,
} from "lucide-react";
import {
  PortfolioData,
  Project,
  Skill,
  Experience,
  Education,
  Certification,
  Service,
  ContactInquiry,
  Profile,
} from "@/types/portfolio";

interface AdminDashboardProps {
  initialData: PortfolioData;
}

type TabType =
  | "overview"
  | "projects"
  | "skills"
  | "experience"
  | "education"
  | "certifications"
  | "resume"
  | "profile"
  | "services"
  | "inquiries";

export default function AdminDashboard({ initialData }: AdminDashboardProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TabType>("overview");
  const [data, setData] = useState<PortfolioData>(initialData);
  const [toast, setToast] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  // Modal editing states
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [isNewProject, setIsNewProject] = useState(false);

  const [editingSkill, setEditingSkill] = useState<Skill | null>(null);
  const [isNewSkill, setIsNewSkill] = useState(false);

  const [editingExp, setEditingExp] = useState<Experience | null>(null);
  const [isNewExp, setIsNewExp] = useState(false);

  const [editingEdu, setEditingEdu] = useState<Education | null>(null);
  const [isNewEdu, setIsNewEdu] = useState(false);

  const [editingCert, setEditingCert] = useState<Certification | null>(null);
  const [isNewCert, setIsNewCert] = useState(false);

  const [editingService, setEditingService] = useState<Service | null>(null);
  const [isNewService, setIsNewService] = useState(false);

  const [profileForm, setProfileForm] = useState<Profile>(initialData.profile);

  // Helper for toasts
  const showToast = (type: "success" | "error", text: string) => {
    setToast({ type, text });
    setTimeout(() => setToast(null), 4000);
  };

  const handleLogout = async () => {
    try {
      await fetch("/api/admin/auth/logout", { method: "POST" });
      router.push("/admin/login");
      router.refresh();
    } catch {
      router.push("/admin/login");
    }
  };

  // -------------------------------------------------------------
  // File Upload Helper
  // -------------------------------------------------------------
  const uploadFile = async (file: File, type: string): Promise<string> => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("type", type);

    const res = await fetch("/api/admin/upload", {
      method: "POST",
      body: formData,
    });
    const result = await res.json();
    if (!res.ok) throw new Error(result.error || "File upload failed");
    return result.url;
  };

  // -------------------------------------------------------------
  // Profile Update
  // -------------------------------------------------------------
  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      const res = await fetch("/api/admin/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(profileForm),
      });
      const result = await res.json();
      if (!res.ok) throw new Error(result.error);
      setData({ ...data, profile: result.profile });
      showToast("success", "Profile settings updated successfully!");
    } catch (err: any) {
      showToast("error", err.message || "Failed to update profile");
    } finally {
      setIsSaving(false);
    }
  };

  // -------------------------------------------------------------
  // Projects CRUD
  // -------------------------------------------------------------
  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProject) return;
    setIsSaving(true);

    try {
      if (isNewProject) {
        const res = await fetch("/api/admin/projects", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(editingProject),
        });
        const result = await res.json();
        if (!res.ok) throw new Error(result.error);
        setData({ ...data, projects: [...data.projects, result.project] });
        showToast("success", "New project created successfully!");
      } else {
        const res = await fetch("/api/admin/projects", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(editingProject),
        });
        const result = await res.json();
        if (!res.ok) throw new Error(result.error);
        setData({
          ...data,
          projects: data.projects.map((p) => (p.id === result.project.id ? result.project : p)),
        });
        showToast("success", "Project updated successfully!");
      }
      setEditingProject(null);
    } catch (err: any) {
      showToast("error", err.message || "Failed to save project");
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteProject = async (id: string) => {
    if (!confirm("Are you sure you want to delete this project?")) return;
    try {
      const res = await fetch(`/api/admin/projects?id=${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete");
      setData({ ...data, projects: data.projects.filter((p) => p.id !== id) });
      showToast("success", "Project deleted successfully");
    } catch (err: any) {
      showToast("error", err.message);
    }
  };

  // -------------------------------------------------------------
  // Skills CRUD
  // -------------------------------------------------------------
  const handleSaveSkill = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingSkill) return;
    setIsSaving(true);

    try {
      if (isNewSkill) {
        const res = await fetch("/api/admin/skills", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(editingSkill),
        });
        const result = await res.json();
        if (!res.ok) throw new Error(result.error);
        setData({ ...data, skills: [...data.skills, result.skill] });
        showToast("success", "Skill added successfully!");
      } else {
        const res = await fetch("/api/admin/skills", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(editingSkill),
        });
        const result = await res.json();
        if (!res.ok) throw new Error(result.error);
        setData({
          ...data,
          skills: data.skills.map((s) => (s.id === result.skill.id ? result.skill : s)),
        });
        showToast("success", "Skill updated successfully!");
      }
      setEditingSkill(null);
    } catch (err: any) {
      showToast("error", err.message);
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteSkill = async (id: string) => {
    if (!confirm("Are you sure you want to delete this skill?")) return;
    try {
      const res = await fetch(`/api/admin/skills?id=${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete");
      setData({ ...data, skills: data.skills.filter((s) => s.id !== id) });
      showToast("success", "Skill deleted");
    } catch (err: any) {
      showToast("error", err.message);
    }
  };

  // -------------------------------------------------------------
  // Experience CRUD
  // -------------------------------------------------------------
  const handleSaveExp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingExp) return;
    setIsSaving(true);

    try {
      if (isNewExp) {
        const res = await fetch("/api/admin/experiences", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(editingExp),
        });
        const result = await res.json();
        if (!res.ok) throw new Error(result.error);
        setData({ ...data, experiences: [...data.experiences, result.experience] });
        showToast("success", "Experience added successfully!");
      } else {
        const res = await fetch("/api/admin/experiences", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(editingExp),
        });
        const result = await res.json();
        if (!res.ok) throw new Error(result.error);
        setData({
          ...data,
          experiences: data.experiences.map((e) => (e.id === result.experience.id ? result.experience : e)),
        });
        showToast("success", "Experience updated!");
      }
      setEditingExp(null);
    } catch (err: any) {
      showToast("error", err.message);
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteExp = async (id: string) => {
    if (!confirm("Are you sure you want to delete this experience record?")) return;
    try {
      const res = await fetch(`/api/admin/experiences?id=${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete");
      setData({ ...data, experiences: data.experiences.filter((e) => e.id !== id) });
      showToast("success", "Experience deleted");
    } catch (err: any) {
      showToast("error", err.message);
    }
  };

  // -------------------------------------------------------------
  // Education CRUD
  // -------------------------------------------------------------
  const handleSaveEdu = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingEdu) return;
    setIsSaving(true);

    try {
      if (isNewEdu) {
        const res = await fetch("/api/admin/education", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(editingEdu),
        });
        const result = await res.json();
        if (!res.ok) throw new Error(result.error);
        setData({ ...data, education: [...data.education, result.education] });
        showToast("success", "Education added!");
      } else {
        const res = await fetch("/api/admin/education", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(editingEdu),
        });
        const result = await res.json();
        if (!res.ok) throw new Error(result.error);
        setData({
          ...data,
          education: data.education.map((e) => (e.id === result.education.id ? result.education : e)),
        });
        showToast("success", "Education updated!");
      }
      setEditingEdu(null);
    } catch (err: any) {
      showToast("error", err.message);
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteEdu = async (id: string) => {
    if (!confirm("Delete this education qualification?")) return;
    try {
      const res = await fetch(`/api/admin/education?id=${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete");
      setData({ ...data, education: data.education.filter((e) => e.id !== id) });
      showToast("success", "Education record deleted");
    } catch (err: any) {
      showToast("error", err.message);
    }
  };

  // -------------------------------------------------------------
  // Certifications CRUD
  // -------------------------------------------------------------
  const handleSaveCert = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCert) return;
    setIsSaving(true);

    try {
      if (isNewCert) {
        const res = await fetch("/api/admin/certifications", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(editingCert),
        });
        const result = await res.json();
        if (!res.ok) throw new Error(result.error);
        setData({ ...data, certifications: [...data.certifications, result.certification] });
        showToast("success", "Certification created!");
      } else {
        const res = await fetch("/api/admin/certifications", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(editingCert),
        });
        const result = await res.json();
        if (!res.ok) throw new Error(result.error);
        setData({
          ...data,
          certifications: data.certifications.map((c) =>
            c.id === result.certification.id ? result.certification : c
          ),
        });
        showToast("success", "Certification updated!");
      }
      setEditingCert(null);
    } catch (err: any) {
      showToast("error", err.message);
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteCert = async (id: string) => {
    if (!confirm("Delete this certification?")) return;
    try {
      const res = await fetch(`/api/admin/certifications?id=${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete");
      setData({ ...data, certifications: data.certifications.filter((c) => c.id !== id) });
      showToast("success", "Certification deleted");
    } catch (err: any) {
      showToast("error", err.message);
    }
  };

  // -------------------------------------------------------------
  // Services CRUD
  // -------------------------------------------------------------
  const handleSaveService = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingService) return;
    setIsSaving(true);

    try {
      if (isNewService) {
        const res = await fetch("/api/admin/services", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(editingService),
        });
        const result = await res.json();
        if (!res.ok) throw new Error(result.error);
        setData({ ...data, services: [...data.services, result.service] });
        showToast("success", "Service created!");
      } else {
        const res = await fetch("/api/admin/services", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(editingService),
        });
        const result = await res.json();
        if (!res.ok) throw new Error(result.error);
        setData({
          ...data,
          services: data.services.map((s) => (s.id === result.service.id ? result.service : s)),
        });
        showToast("success", "Service updated!");
      }
      setEditingService(null);
    } catch (err: any) {
      showToast("error", err.message);
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteService = async (id: string) => {
    if (!confirm("Delete this service?")) return;
    try {
      const res = await fetch(`/api/admin/services?id=${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete");
      setData({ ...data, services: data.services.filter((s) => s.id !== id) });
      showToast("success", "Service deleted");
    } catch (err: any) {
      showToast("error", err.message);
    }
  };

  // -------------------------------------------------------------
  // Inquiries Actions
  // -------------------------------------------------------------
  const handleUpdateInquiryStatus = async (id: string, status: ContactInquiry["status"]) => {
    try {
      const res = await fetch("/api/admin/inquiries", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      });
      const result = await res.json();
      if (!res.ok) throw new Error(result.error);
      setData({
        ...data,
        inquiries: data.inquiries.map((i) => (i.id === id ? { ...i, status } : i)),
      });
      showToast("success", `Inquiry marked as ${status}`);
    } catch (err: any) {
      showToast("error", err.message);
    }
  };

  const handleDeleteInquiry = async (id: string) => {
    if (!confirm("Delete this client message?")) return;
    try {
      const res = await fetch(`/api/admin/inquiries?id=${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete");
      setData({ ...data, inquiries: data.inquiries.filter((i) => i.id !== id) });
      showToast("success", "Inquiry deleted");
    } catch (err: any) {
      showToast("error", err.message);
    }
  };

  // -------------------------------------------------------------
  // Resume Direct File Upload Handler
  // -------------------------------------------------------------
  const handleResumeFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsSaving(true);
    try {
      const publicUrl = await uploadFile(file, "resume");
      const monthYear = new Date().toLocaleString("en-US", { month: "long", year: "numeric" });
      const updatedProfile = {
        ...data.profile,
        resume_url: publicUrl,
        resume_updated_at: monthYear,
      };
      setData({ ...data, profile: updatedProfile });
      setProfileForm(updatedProfile);
      showToast("success", "New resume PDF uploaded & published successfully!");
    } catch (err: any) {
      showToast("error", err.message || "Resume upload failed");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#080B14] text-[#F8FAFC] flex flex-col md:flex-row">
      {/* Toast Notification */}
      {toast && (
        <div
          className={`fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-4 py-3 rounded-xl border shadow-2xl animate-in slide-in-from-bottom-3 duration-200 text-sm font-medium ${
            toast.type === "success"
              ? "bg-emerald-950/90 border-emerald-500/50 text-emerald-300"
              : "bg-rose-950/90 border-rose-500/50 text-rose-300"
          }`}
        >
          {toast.type === "success" ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          ) : (
            <AlertCircle className="w-4 h-4 text-rose-400" />
          )}
          <span>{toast.text}</span>
        </div>
      )}

      {/* Admin Sidebar */}
      <aside className="w-full md:w-64 bg-[#0a0f1d] border-r border-slate-800/80 p-5 flex flex-col justify-between shrink-0">
        <div className="space-y-6">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 p-[1.5px]">
              <div className="w-full h-full bg-[#080B14] rounded-[10px] flex items-center justify-center font-mono font-bold text-xs text-white">
                CMS
              </div>
            </div>
            <div>
              <div className="font-bold text-sm text-white">Portfolio Admin</div>
              <div className="text-[11px] font-mono text-cyan-400">Anubhav Singh</div>
            </div>
          </div>

          {/* Nav Tabs */}
          <nav className="space-y-1">
            {[
              { id: "overview", label: "Dashboard Overview", icon: LayoutDashboard },
              { id: "projects", label: "Projects Manager", icon: Code2, count: data.projects.length },
              { id: "skills", label: "Skills Arsenal", icon: Brain, count: data.skills.length },
              { id: "experience", label: "Experience & Jobs", icon: Briefcase, count: data.experiences.length },
              { id: "education", label: "Education & Degrees", icon: GraduationCap, count: data.education.length },
              { id: "certifications", label: "Certifications", icon: Award, count: data.certifications.length },
              { id: "resume", label: "Resume / CV", icon: FileText },
              { id: "services", label: "Services Offered", icon: Sparkles, count: data.services.length },
              { id: "profile", label: "Profile & Settings", icon: User },
              {
                id: "inquiries",
                label: "Client Inquiries",
                icon: Inbox,
                count: data.inquiries.filter((i) => i.status === "unread").length,
                badgeColor: "bg-blue-500",
              },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as TabType)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-medium transition-all ${
                    isActive
                      ? "bg-blue-600 text-white shadow-md shadow-blue-600/25 font-semibold"
                      : "text-slate-400 hover:text-slate-200 hover:bg-slate-900"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4" />
                    <span>{tab.label}</span>
                  </div>
                  {tab.count !== undefined && (
                    <span
                      className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${
                        isActive
                          ? "bg-blue-700 text-white"
                          : tab.id === "inquiries" && tab.count > 0
                          ? "bg-blue-500/20 text-blue-400"
                          : "bg-slate-800 text-slate-400"
                      }`}
                    >
                      {tab.count}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Actions */}
        <div className="pt-6 border-t border-slate-800 space-y-2 mt-6">
          <Link
            href="/"
            target="_blank"
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 text-xs font-medium border border-slate-800 transition-colors"
          >
            <Globe className="w-3.5 h-3.5 text-cyan-400" />
            <span>View Live Portfolio</span>
            <ExternalLink className="w-3 h-3 text-slate-500" />
          </Link>

          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl hover:bg-rose-500/10 text-slate-400 hover:text-rose-400 text-xs font-medium transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Admin Content View Area */}
      <main className="flex-1 p-6 sm:p-10 overflow-y-auto max-h-screen">
        {/* ================================================================= */}
        {/* TAB 1: OVERVIEW */}
        {/* ================================================================= */}
        {activeTab === "overview" && (
          <div className="space-y-8 max-w-6xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
                  Welcome, Anubhav
                </h1>
                <p className="text-xs sm:text-sm text-slate-400">
                  Manage projects, skills, certifications, and review client inquiries without touching source code.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    setIsNewProject(true);
                    setEditingProject({
                      id: "",
                      title: "",
                      slug: "",
                      short_description: "",
                      problem_statement: "",
                      solution: "",
                      key_features: [],
                      tech_stack: [],
                      category: "AI & Machine Learning",
                      github_url: "",
                      live_url: "",
                      image_url:
                        "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80",
                      is_featured: false,
                      is_published: true,
                      sort_order: data.projects.length + 1,
                      created_at: new Date().toISOString(),
                    });
                  }}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-md shadow-blue-600/20"
                >
                  <Plus className="w-4 h-4" />
                  <span>New Project</span>
                </button>
              </div>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div
                onClick={() => setActiveTab("projects")}
                className="glass-panel p-5 rounded-2xl border border-blue-500/20 hover:border-blue-500/40 cursor-pointer transition-all"
              >
                <div className="flex items-center justify-between text-slate-400 mb-2">
                  <span className="text-xs font-mono">Total Projects</span>
                  <Code2 className="w-4 h-4 text-blue-400" />
                </div>
                <div className="text-3xl font-mono font-bold text-white">
                  {data.projects.length}
                </div>
                <div className="text-[11px] text-blue-400 mt-1">
                  {data.projects.filter((p) => p.is_featured).length} Featured
                </div>
              </div>

              <div
                onClick={() => setActiveTab("certifications")}
                className="glass-panel p-5 rounded-2xl border border-cyan-500/20 hover:border-cyan-500/40 cursor-pointer transition-all"
              >
                <div className="flex items-center justify-between text-slate-400 mb-2">
                  <span className="text-xs font-mono">Certificates</span>
                  <Award className="w-4 h-4 text-cyan-400" />
                </div>
                <div className="text-3xl font-mono font-bold text-white">
                  {data.certifications.length}
                </div>
                <div className="text-[11px] text-cyan-400 mt-1">
                  Across AI, Cloud & Data
                </div>
              </div>

              <div
                onClick={() => setActiveTab("experience")}
                className="glass-panel p-5 rounded-2xl border border-violet-500/20 hover:border-violet-500/40 cursor-pointer transition-all"
              >
                <div className="flex items-center justify-between text-slate-400 mb-2">
                  <span className="text-xs font-mono">Work Entries</span>
                  <Briefcase className="w-4 h-4 text-violet-400" />
                </div>
                <div className="text-3xl font-mono font-bold text-white">
                  {data.experiences.length}
                </div>
                <div className="text-[11px] text-violet-400 mt-1">
                  {data.experiences.filter((e) => e.is_published).length} Published
                </div>
              </div>

              <div
                onClick={() => setActiveTab("inquiries")}
                className="glass-panel p-5 rounded-2xl border border-emerald-500/20 hover:border-emerald-500/40 cursor-pointer transition-all"
              >
                <div className="flex items-center justify-between text-slate-400 mb-2">
                  <span className="text-xs font-mono">Client Inquiries</span>
                  <Inbox className="w-4 h-4 text-emerald-400" />
                </div>
                <div className="text-3xl font-mono font-bold text-white">
                  {data.inquiries.length}
                </div>
                <div className="text-[11px] text-emerald-400 mt-1">
                  {data.inquiries.filter((i) => i.status === "unread").length} Unread
                </div>
              </div>
            </div>

            {/* Recent Inquiries List */}
            <div className="glass-panel rounded-2xl p-6 border border-white/[0.08] space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-white flex items-center gap-2">
                  <Inbox className="w-4 h-4 text-blue-400" />
                  <span>Recent Client Inquiries</span>
                </h2>
                <button
                  onClick={() => setActiveTab("inquiries")}
                  className="text-xs text-blue-400 hover:text-blue-300 font-mono"
                >
                  View All ({data.inquiries.length}) →
                </button>
              </div>

              {data.inquiries.length === 0 ? (
                <div className="text-center py-8 text-slate-400 text-xs">
                  No inquiries received yet. Test your contact form from the home page!
                </div>
              ) : (
                <div className="divide-y divide-slate-800">
                  {data.inquiries.slice(0, 3).map((inq) => (
                    <div key={inq.id} className="py-3.5 flex items-start justify-between gap-4">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-sm text-white">{inq.name}</span>
                          <span className="text-xs text-slate-400">({inq.email})</span>
                          {inq.status === "unread" && (
                            <span className="px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-400 text-[10px] font-mono">
                              New
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-300 line-clamp-1">{inq.message}</p>
                      </div>
                      <span className="text-[10px] font-mono text-slate-400 whitespace-nowrap">
                        {new Date(inq.created_at).toLocaleDateString()}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ================================================================= */}
        {/* TAB 2: PROJECTS MANAGER */}
        {/* ================================================================= */}
        {activeTab === "projects" && (
          <div className="space-y-6 max-w-6xl">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-white">Projects Manager</h1>
                <p className="text-xs text-slate-400">
                  Add, update, reorder or publish projects. Changes reflect on the live portfolio immediately.
                </p>
              </div>

              <button
                onClick={() => {
                  setIsNewProject(true);
                  setEditingProject({
                    id: "",
                    title: "",
                    slug: "",
                    short_description: "",
                    problem_statement: "",
                    solution: "",
                    key_features: [],
                    tech_stack: [],
                    category: "AI & Machine Learning",
                    github_url: "",
                    live_url: "",
                    image_url:
                      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80",
                    is_featured: false,
                    is_published: true,
                    sort_order: data.projects.length + 1,
                    created_at: new Date().toISOString(),
                  });
                }}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-md"
              >
                <Plus className="w-4 h-4" />
                <span>Add Project</span>
              </button>
            </div>

            {/* Projects Table */}
            <div className="glass-panel rounded-2xl border border-white/[0.08] overflow-hidden">
              <div className="divide-y divide-slate-800">
                {data.projects.map((proj) => (
                  <div
                    key={proj.id}
                    className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-900/50 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className="relative w-16 h-12 rounded-lg bg-slate-900 overflow-hidden shrink-0 border border-slate-800">
                        <Image src={proj.image_url} alt={proj.title} fill className="object-cover" />
                      </div>
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-sm text-white">{proj.title}</span>
                          {proj.is_featured && (
                            <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[10px] font-mono">
                              ★ Featured
                            </span>
                          )}
                          {!proj.is_published && (
                            <span className="px-2 py-0.5 rounded-full bg-slate-800 text-slate-400 text-[10px] font-mono">
                              Draft (Hidden)
                            </span>
                          )}
                        </div>
                        <div className="text-xs text-slate-400 line-clamp-1">{proj.short_description}</div>
                        <div className="text-[10px] font-mono text-cyan-400">{proj.tech_stack.slice(0, 4).join(" • ")}</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 self-end sm:self-center">
                      <button
                        onClick={() => {
                          setIsNewProject(false);
                          setEditingProject({ ...proj });
                        }}
                        className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700 text-xs font-medium transition-colors"
                        title="Edit Project"
                      >
                        <Edit className="w-3.5 h-3.5" />
                      </button>

                      <button
                        onClick={() => handleDeleteProject(proj.id)}
                        className="p-2 rounded-lg bg-slate-900 hover:bg-rose-500/20 text-slate-400 hover:text-rose-400 border border-slate-700 text-xs font-medium transition-colors"
                        title="Delete Project"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Project Edit Modal */}
        {editingProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
            <div className="relative w-full max-w-2xl bg-[#0e1424] border border-slate-700 rounded-2xl shadow-2xl p-6 sm:p-8 space-y-5 my-8 max-h-[90vh] overflow-y-auto">
              <h2 className="text-xl font-bold text-white">
                {isNewProject ? "Create New Project" : "Edit Project"}
              </h2>

              <form onSubmit={handleSaveProject} className="space-y-4 text-xs font-mono">
                <div>
                  <label className="block text-slate-300 mb-1">Project Title</label>
                  <input
                    type="text"
                    required
                    value={editingProject.title}
                    onChange={(e) => setEditingProject({ ...editingProject, title: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white font-sans"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 mb-1">Short Description</label>
                  <textarea
                    required
                    rows={2}
                    value={editingProject.short_description}
                    onChange={(e) =>
                      setEditingProject({ ...editingProject, short_description: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white font-sans resize-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-300 mb-1">Category</label>
                    <select
                      value={editingProject.category}
                      onChange={(e) =>
                        setEditingProject({
                          ...editingProject,
                          category: e.target.value as Project["category"],
                        })
                      }
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white font-sans"
                    >
                      <option value="AI & Machine Learning">AI & Machine Learning</option>
                      <option value="GenAI & RAG">GenAI & RAG</option>
                      <option value="MLOps & Cloud">MLOps & Cloud</option>
                      <option value="Full Stack">Full Stack</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-slate-300 mb-1">Image URL or Upload</label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={editingProject.image_url}
                        onChange={(e) =>
                          setEditingProject({ ...editingProject, image_url: e.target.value })
                        }
                        className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white font-sans"
                      />
                      <label className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl cursor-pointer shrink-0 flex items-center">
                        <Upload className="w-3.5 h-3.5" />
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={async (e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                              const url = await uploadFile(file, "project");
                              setEditingProject({ ...editingProject, image_url: url });
                            }
                          }}
                        />
                      </label>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-300 mb-1">GitHub Repository Link</label>
                    <input
                      type="url"
                      value={editingProject.github_url}
                      onChange={(e) =>
                        setEditingProject({ ...editingProject, github_url: e.target.value })
                      }
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white font-sans"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-300 mb-1">Live Demo / Docs URL</label>
                    <input
                      type="url"
                      value={editingProject.live_url || ""}
                      onChange={(e) =>
                        setEditingProject({ ...editingProject, live_url: e.target.value })
                      }
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white font-sans"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-slate-300 mb-1">
                    Tech Stack (Comma-separated, e.g. Python, LangGraph, FAISS)
                  </label>
                  <input
                    type="text"
                    value={editingProject.tech_stack.join(", ")}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        tech_stack: e.target.value.split(",").map((t) => t.trim()).filter(Boolean),
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white font-sans"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 mb-1">Problem Statement</label>
                  <textarea
                    rows={2}
                    value={editingProject.problem_statement}
                    onChange={(e) =>
                      setEditingProject({ ...editingProject, problem_statement: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white font-sans resize-none"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 mb-1">Solution Architecture</label>
                  <textarea
                    rows={2}
                    value={editingProject.solution}
                    onChange={(e) =>
                      setEditingProject({ ...editingProject, solution: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white font-sans resize-none"
                  />
                </div>

                <div className="flex items-center gap-6 pt-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={editingProject.is_featured}
                      onChange={(e) =>
                        setEditingProject({ ...editingProject, is_featured: e.target.checked })
                      }
                      className="rounded bg-slate-900 border-slate-700 text-blue-600"
                    />
                    <span className="text-slate-200">Featured Project</span>
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={editingProject.is_published}
                      onChange={(e) =>
                        setEditingProject({ ...editingProject, is_published: e.target.checked })
                      }
                      className="rounded bg-slate-900 border-slate-700 text-blue-600"
                    />
                    <span className="text-slate-200">Published (Visible on site)</span>
                  </label>
                </div>

                <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
                  <button
                    type="button"
                    onClick={() => setEditingProject(null)}
                    className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSaving}
                    className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold flex items-center gap-1.5"
                  >
                    {isSaving && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                    <span>Save Project</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* ================================================================= */}
        {/* TAB 3: SKILLS ARSENAL */}
        {/* ================================================================= */}
        {activeTab === "skills" && (
          <div className="space-y-6 max-w-6xl">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-white">Technical Skills Arsenal</h1>
                <p className="text-xs text-slate-400">
                  Add, edit, categorize or remove technologies displayed across your portfolio.
                </p>
              </div>

              <button
                onClick={() => {
                  setIsNewSkill(true);
                  setEditingSkill({
                    id: "",
                    name: "",
                    category: "AI & Machine Learning",
                    proficiency_level: "Advanced",
                    sort_order: data.skills.length + 1,
                  });
                }}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-md"
              >
                <Plus className="w-4 h-4" />
                <span>Add Skill</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5">
              {data.skills.map((skill) => (
                <div
                  key={skill.id}
                  className="glass-panel p-3.5 rounded-xl border border-white/[0.08] flex items-center justify-between group"
                >
                  <div>
                    <span className="text-[10px] font-mono text-blue-400 block">
                      {skill.category}
                    </span>
                    <span className="font-semibold text-sm text-white">{skill.name}</span>
                    <span className="text-[10px] font-mono text-slate-400 block">
                      {skill.proficiency_level}
                    </span>
                  </div>

                  <div className="flex items-center gap-1 opacity-80 group-hover:opacity-100">
                    <button
                      onClick={() => {
                        setIsNewSkill(false);
                        setEditingSkill({ ...skill });
                      }}
                      className="p-1.5 rounded-md hover:bg-slate-800 text-slate-400 hover:text-white"
                    >
                      <Edit className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDeleteSkill(skill.id)}
                      className="p-1.5 rounded-md hover:bg-rose-500/20 text-slate-400 hover:text-rose-400"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Skill Edit Modal */}
        {editingSkill && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <div className="w-full max-w-md bg-[#0e1424] border border-slate-700 rounded-2xl p-6 space-y-4">
              <h2 className="text-lg font-bold text-white">
                {isNewSkill ? "Add Technical Skill" : "Edit Skill"}
              </h2>

              <form onSubmit={handleSaveSkill} className="space-y-4 text-xs font-mono">
                <div>
                  <label className="block text-slate-300 mb-1">Skill Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. LangGraph"
                    value={editingSkill.name}
                    onChange={(e) => setEditingSkill({ ...editingSkill, name: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white font-sans"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 mb-1">Category</label>
                  <select
                    value={editingSkill.category}
                    onChange={(e) =>
                      setEditingSkill({
                        ...editingSkill,
                        category: e.target.value as Skill["category"],
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white font-sans"
                  >
                    <option value="Programming">Programming</option>
                    <option value="AI & Machine Learning">AI & Machine Learning</option>
                    <option value="Data Science">Data Science</option>
                    <option value="Backend & Development">Backend & Development</option>
                    <option value="MLOps & DevOps">MLOps & DevOps</option>
                    <option value="Cloud">Cloud</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-300 mb-1">Proficiency Level</label>
                  <select
                    value={editingSkill.proficiency_level}
                    onChange={(e) =>
                      setEditingSkill({
                        ...editingSkill,
                        proficiency_level: e.target.value as Skill["proficiency_level"],
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white font-sans"
                  >
                    <option value="Advanced">Advanced</option>
                    <option value="Proficient">Proficient</option>
                    <option value="Familiar">Familiar</option>
                  </select>
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setEditingSkill(null)}
                    className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSaving}
                    className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold"
                  >
                    Save Skill
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* ================================================================= */}
        {/* TAB 4: EXPERIENCE & JOBS */}
        {/* ================================================================= */}
        {activeTab === "experience" && (
          <div className="space-y-6 max-w-6xl">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-white">Experience & Internships</h1>
                <p className="text-xs text-slate-400">
                  Update organizations (PropGrowthX, NG Packagings, DRDO draft), roles, and accomplishments.
                </p>
              </div>

              <button
                onClick={() => {
                  setIsNewExp(true);
                  setEditingExp({
                    id: "",
                    organization: "",
                    position: "",
                    employment_type: "Internship",
                    location: "India",
                    start_date: "",
                    end_date: "Present",
                    description: "",
                    responsibilities: [],
                    skills_used: [],
                    sort_order: data.experiences.length + 1,
                    is_published: true,
                  });
                }}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-md"
              >
                <Plus className="w-4 h-4" />
                <span>Add Experience</span>
              </button>
            </div>

            <div className="space-y-4">
              {data.experiences.map((exp) => (
                <div
                  key={exp.id}
                  className="glass-panel p-5 rounded-2xl border border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-base text-white">{exp.position}</span>
                      <span className="text-xs text-cyan-400 font-mono">@{exp.organization}</span>
                      {!exp.is_published && (
                        <span className="px-2 py-0.5 rounded-full bg-slate-800 text-amber-300 text-[10px] font-mono">
                          Draft / Private
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-slate-400 font-mono">
                      {exp.start_date} – {exp.end_date} • {exp.employment_type} • {exp.location}
                    </div>
                    <p className="text-xs text-slate-300 pt-1">{exp.description}</p>
                  </div>

                  <div className="flex items-center gap-2 self-end sm:self-center">
                    <button
                      onClick={() => {
                        setIsNewExp(false);
                        setEditingExp({ ...exp });
                      }}
                      className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700"
                    >
                      <Edit className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDeleteExp(exp.id)}
                      className="p-2 rounded-lg bg-slate-900 hover:bg-rose-500/20 text-slate-400 hover:text-rose-400 border border-slate-700"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Experience Edit Modal */}
        {editingExp && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
            <div className="w-full max-w-xl bg-[#0e1424] border border-slate-700 rounded-2xl p-6 sm:p-8 space-y-4 my-8 max-h-[90vh] overflow-y-auto">
              <h2 className="text-xl font-bold text-white">
                {isNewExp ? "Add Experience" : "Edit Experience"}
              </h2>

              <form onSubmit={handleSaveExp} className="space-y-4 text-xs font-mono">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-300 mb-1">Organization Name</label>
                    <input
                      type="text"
                      required
                      value={editingExp.organization}
                      onChange={(e) => setEditingExp({ ...editingExp, organization: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white font-sans"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-300 mb-1">Position / Role</label>
                    <input
                      type="text"
                      required
                      value={editingExp.position}
                      onChange={(e) => setEditingExp({ ...editingExp, position: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white font-sans"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-slate-300 mb-1">Start Date</label>
                    <input
                      type="text"
                      placeholder="e.g. June 2024"
                      value={editingExp.start_date}
                      onChange={(e) => setEditingExp({ ...editingExp, start_date: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white font-sans"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-300 mb-1">End Date</label>
                    <input
                      type="text"
                      placeholder="e.g. Present"
                      value={editingExp.end_date}
                      onChange={(e) => setEditingExp({ ...editingExp, end_date: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white font-sans"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-300 mb-1">Type</label>
                    <input
                      type="text"
                      value={editingExp.employment_type}
                      onChange={(e) =>
                        setEditingExp({ ...editingExp, employment_type: e.target.value })
                      }
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white font-sans"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-slate-300 mb-1">Summary Description</label>
                  <textarea
                    rows={2}
                    value={editingExp.description}
                    onChange={(e) => setEditingExp({ ...editingExp, description: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white font-sans resize-none"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 mb-1">
                    Responsibilities (One per line)
                  </label>
                  <textarea
                    rows={4}
                    value={editingExp.responsibilities.join("\n")}
                    onChange={(e) =>
                      setEditingExp({
                        ...editingExp,
                        responsibilities: e.target.value.split("\n").filter((l) => l.trim().length > 0),
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white font-sans"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 mb-1">
                    Skills Used (Comma-separated)
                  </label>
                  <input
                    type="text"
                    value={editingExp.skills_used.join(", ")}
                    onChange={(e) =>
                      setEditingExp({
                        ...editingExp,
                        skills_used: e.target.value.split(",").map((s) => s.trim()).filter(Boolean),
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white font-sans"
                  />
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="expPublish"
                    checked={editingExp.is_published}
                    onChange={(e) => setEditingExp({ ...editingExp, is_published: e.target.checked })}
                    className="rounded bg-slate-900 border-slate-700 text-blue-600"
                  />
                  <label htmlFor="expPublish" className="text-slate-200 cursor-pointer">
                    Publish (Uncheck to keep as draft/private, e.g. upcoming DRDO internship)
                  </label>
                </div>

                <div className="flex justify-end gap-2 pt-2 border-t border-slate-800">
                  <button
                    type="button"
                    onClick={() => setEditingExp(null)}
                    className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSaving}
                    className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold"
                  >
                    Save Experience
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* ================================================================= */}
        {/* TAB 5: CERTIFICATIONS */}
        {/* ================================================================= */}
        {activeTab === "certifications" && (
          <div className="space-y-6 max-w-6xl">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-white">Certificates & Accreditations</h1>
                <p className="text-xs text-slate-400">
                  Upload PDF, PNG, JPG, or JPEG certificates, specify credential IDs and verify links.
                </p>
              </div>

              <button
                onClick={() => {
                  setIsNewCert(true);
                  setEditingCert({
                    id: "",
                    title: "",
                    issuing_organization: "",
                    issue_date: "2024",
                    category: "Artificial Intelligence",
                    credential_id: "",
                    credential_url: "",
                    file_url:
                      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80",
                    file_type: "image",
                    sort_order: data.certifications.length + 1,
                  });
                }}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-md"
              >
                <Plus className="w-4 h-4" />
                <span>Add Certificate</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {data.certifications.map((cert) => (
                <div
                  key={cert.id}
                  className="glass-panel p-4 rounded-xl border border-white/[0.08] space-y-3"
                >
                  <div className="relative h-32 w-full rounded-lg bg-slate-900 overflow-hidden border border-slate-800">
                    <Image src={cert.file_url} alt={cert.title} fill className="object-cover" />
                  </div>

                  <div>
                    <span className="text-[10px] font-mono text-cyan-400 block">{cert.category}</span>
                    <h3 className="font-bold text-sm text-white line-clamp-1">{cert.title}</h3>
                    <p className="text-xs text-slate-400">{cert.issuing_organization}</p>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-slate-800 text-[11px] font-mono text-slate-400">
                    <span>{cert.issue_date}</span>
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => {
                          setIsNewCert(false);
                          setEditingCert({ ...cert });
                        }}
                        className="p-1 rounded hover:bg-slate-800 text-slate-300"
                      >
                        <Edit className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDeleteCert(cert.id)}
                        className="p-1 rounded hover:bg-rose-500/20 text-rose-400"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Certificate Edit Modal */}
        {editingCert && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
            <div className="w-full max-w-lg bg-[#0e1424] border border-slate-700 rounded-2xl p-6 sm:p-8 space-y-4 my-8">
              <h2 className="text-xl font-bold text-white">
                {isNewCert ? "Add Certificate" : "Edit Certificate"}
              </h2>

              <form onSubmit={handleSaveCert} className="space-y-4 text-xs font-mono">
                <div>
                  <label className="block text-slate-300 mb-1">Certificate Title</label>
                  <input
                    type="text"
                    required
                    value={editingCert.title}
                    onChange={(e) => setEditingCert({ ...editingCert, title: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white font-sans"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-300 mb-1">Issuing Organization</label>
                    <input
                      type="text"
                      required
                      value={editingCert.issuing_organization}
                      onChange={(e) =>
                        setEditingCert({ ...editingCert, issuing_organization: e.target.value })
                      }
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white font-sans"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-300 mb-1">Issue Date / Year</label>
                    <input
                      type="text"
                      value={editingCert.issue_date}
                      onChange={(e) => setEditingCert({ ...editingCert, issue_date: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white font-sans"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-slate-300 mb-1">Category</label>
                  <select
                    value={editingCert.category}
                    onChange={(e) =>
                      setEditingCert({
                        ...editingCert,
                        category: e.target.value as Certification["category"],
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white font-sans"
                  >
                    <option value="Cloud Computing">Cloud Computing</option>
                    <option value="Artificial Intelligence">Artificial Intelligence</option>
                    <option value="Machine Learning">Machine Learning</option>
                    <option value="Data Science">Data Science</option>
                    <option value="Software Development">Software Development</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-300 mb-1">Upload Certificate (PDF / Image)</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="File URL or upload from device"
                      value={editingCert.file_url}
                      onChange={(e) => setEditingCert({ ...editingCert, file_url: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white font-sans"
                    />
                    <label className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl cursor-pointer shrink-0 flex items-center gap-1">
                      <Upload className="w-3.5 h-3.5" />
                      <span>Upload</span>
                      <input
                        type="file"
                        accept="image/*,application/pdf"
                        className="hidden"
                        onChange={async (e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            const url = await uploadFile(file, "certificate");
                            setEditingCert({
                              ...editingCert,
                              file_url: url,
                              file_type: file.type.includes("pdf") ? "pdf" : "image",
                            });
                          }
                        }}
                      />
                    </label>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-300 mb-1">Credential ID (Optional)</label>
                    <input
                      type="text"
                      value={editingCert.credential_id || ""}
                      onChange={(e) =>
                        setEditingCert({ ...editingCert, credential_id: e.target.value })
                      }
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white font-sans"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-300 mb-1">Verification URL (Optional)</label>
                    <input
                      type="url"
                      value={editingCert.credential_url || ""}
                      onChange={(e) =>
                        setEditingCert({ ...editingCert, credential_url: e.target.value })
                      }
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white font-sans"
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-2 pt-2 border-t border-slate-800">
                  <button
                    type="button"
                    onClick={() => setEditingCert(null)}
                    className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSaving}
                    className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold"
                  >
                    Save Certificate
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* ================================================================= */}
        {/* TAB 6: RESUME MANAGER */}
        {/* ================================================================= */}
        {activeTab === "resume" && (
          <div className="space-y-6 max-w-4xl">
            <div>
              <h1 className="text-2xl font-bold text-white">Resume & CV Management</h1>
              <p className="text-xs text-slate-400">
                Replace your active resume PDF anytime. All download and view buttons on your site update automatically.
              </p>
            </div>

            <div className="glass-panel p-8 rounded-2xl border border-white/[0.08] space-y-6">
              {/* Upload Box */}
              <div className="border-2 border-dashed border-slate-700 hover:border-blue-500 rounded-2xl p-8 text-center transition-colors">
                <FileText className="w-12 h-12 text-blue-400 mx-auto mb-3" />
                <h3 className="text-base font-bold text-white mb-1">Upload New Resume PDF</h3>
                <p className="text-xs text-slate-400 mb-4 max-w-md mx-auto">
                  Drag and drop your official PDF resume, or browse from your computer. Max size 10MB.
                </p>
                <label className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs cursor-pointer shadow-lg shadow-blue-600/20">
                  <Upload className="w-4 h-4" />
                  <span>Select Resume File</span>
                  <input
                    type="file"
                    accept="application/pdf"
                    onChange={handleResumeFileUpload}
                    className="hidden"
                  />
                </label>
              </div>

              {/* Current Active Resume Details */}
              <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center justify-between">
                <div>
                  <div className="text-xs font-mono text-cyan-400 uppercase">Currently Active Resume</div>
                  <div className="text-sm font-semibold text-white">{data.profile.resume_url}</div>
                  <div className="text-[11px] font-mono text-slate-400">
                    Last Updated: {data.profile.resume_updated_at}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={data.profile.resume_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-mono"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>View</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================= */}
        {/* TAB 7: PROFILE & SETTINGS */}
        {/* ================================================================= */}
        {activeTab === "profile" && (
          <div className="space-y-6 max-w-4xl">
            <div>
              <h1 className="text-2xl font-bold text-white">Profile, Bios & Availability</h1>
              <p className="text-xs text-slate-400">
                Update your titles, headlines, bio paragraphs, social channels, and live numerical counters.
              </p>
            </div>

            <form onSubmit={handleSaveProfile} className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/[0.08] space-y-6 text-xs font-mono">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-300 mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={profileForm.name}
                    onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white font-sans text-sm"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 mb-1">Professional Titles</label>
                  <input
                    type="text"
                    required
                    value={profileForm.title}
                    onChange={(e) => setProfileForm({ ...profileForm, title: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white font-sans text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-300 mb-1">Profile Picture (Avatar URL or Upload)</label>
                <div className="flex items-center gap-3">
                  <div className="relative w-12 h-12 rounded-xl bg-slate-900 border border-slate-700 overflow-hidden shrink-0">
                    <Image
                      src={profileForm.avatar_url || "/anubhavpic.jpeg"}
                      alt="Profile"
                      fill
                      className="object-cover object-top"
                    />
                  </div>
                  <input
                    type="text"
                    value={profileForm.avatar_url || "/anubhavpic.jpeg"}
                    onChange={(e) => setProfileForm({ ...profileForm, avatar_url: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white font-sans text-xs"
                  />
                  <label className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl cursor-pointer shrink-0 flex items-center gap-1 font-sans text-xs">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          const url = await uploadFile(file, "general");
                          setProfileForm({ ...profileForm, avatar_url: url });
                        }
                      }}
                    />
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-slate-300 mb-1">Hero Headline</label>
                <input
                  type="text"
                  required
                  value={profileForm.headline}
                  onChange={(e) => setProfileForm({ ...profileForm, headline: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white font-sans text-sm"
                />
              </div>

              <div>
                <label className="block text-slate-300 mb-1">Hero Subheadline</label>
                <textarea
                  rows={2}
                  required
                  value={profileForm.subheadline}
                  onChange={(e) => setProfileForm({ ...profileForm, subheadline: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white font-sans text-xs resize-none"
                />
              </div>

              <div>
                <label className="block text-slate-300 mb-1">Availability Status Badge</label>
                <input
                  type="text"
                  value={profileForm.availability_status}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, availability_status: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white font-sans text-sm"
                />
              </div>

              {/* Bio Paragraphs */}
              <div>
                <label className="block text-slate-300 mb-1">
                  About Me Narrative Paragraphs (One paragraph per double newline)
                </label>
                <textarea
                  rows={6}
                  value={profileForm.bio_paragraphs.join("\n\n")}
                  onChange={(e) =>
                    setProfileForm({
                      ...profileForm,
                      bio_paragraphs: e.target.value.split("\n\n").filter((p) => p.trim().length > 0),
                    })
                  }
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white font-sans text-xs"
                />
              </div>

              {/* Live Counters */}
              <div className="pt-2 border-t border-slate-800">
                <h3 className="text-sm font-bold text-white mb-3">Live Numerical Counters</h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div>
                    <label className="block text-slate-400 mb-1">Projects Completed</label>
                    <input
                      type="number"
                      value={profileForm.stats.projects_completed}
                      onChange={(e) =>
                        setProfileForm({
                          ...profileForm,
                          stats: {
                            ...profileForm.stats,
                            projects_completed: Number(e.target.value) || 0,
                          },
                        })
                      }
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white font-sans"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-400 mb-1">Tech Explored</label>
                    <input
                      type="number"
                      value={profileForm.stats.technologies_explored}
                      onChange={(e) =>
                        setProfileForm({
                          ...profileForm,
                          stats: {
                            ...profileForm.stats,
                            technologies_explored: Number(e.target.value) || 0,
                          },
                        })
                      }
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white font-sans"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-400 mb-1">Certifications</label>
                    <input
                      type="number"
                      value={profileForm.stats.certifications_count}
                      onChange={(e) =>
                        setProfileForm({
                          ...profileForm,
                          stats: {
                            ...profileForm.stats,
                            certifications_count: Number(e.target.value) || 0,
                          },
                        })
                      }
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white font-sans"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-400 mb-1">Experience Years</label>
                    <input
                      type="text"
                      value={profileForm.stats.years_experience}
                      onChange={(e) =>
                        setProfileForm({
                          ...profileForm,
                          stats: { ...profileForm.stats, years_experience: e.target.value },
                        })
                      }
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white font-sans"
                    />
                  </div>
                </div>
              </div>

              {/* Social URLs & Direct Info */}
              <div className="pt-2 border-t border-slate-800">
                <h3 className="text-sm font-bold text-white mb-3">Social & Contact Links</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-400 mb-1">Email</label>
                    <input
                      type="email"
                      value={profileForm.email}
                      onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white font-sans"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-400 mb-1">Location</label>
                    <input
                      type="text"
                      value={profileForm.location}
                      onChange={(e) => setProfileForm({ ...profileForm, location: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white font-sans"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-400 mb-1">GitHub Profile URL</label>
                    <input
                      type="url"
                      value={profileForm.github_url}
                      onChange={(e) => setProfileForm({ ...profileForm, github_url: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white font-sans"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-400 mb-1">LinkedIn Profile URL</label>
                    <input
                      type="url"
                      value={profileForm.linkedin_url}
                      onChange={(e) =>
                        setProfileForm({ ...profileForm, linkedin_url: e.target.value })
                      }
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white font-sans"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-400 mb-1">WhatsApp Number (with country code)</label>
                    <input
                      type="text"
                      value={profileForm.whatsapp_number || ""}
                      onChange={(e) =>
                        setProfileForm({ ...profileForm, whatsapp_number: e.target.value })
                      }
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white font-sans"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800 flex justify-end">
                <button
                  type="submit"
                  disabled={isSaving}
                  className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold flex items-center gap-2 shadow-lg shadow-blue-600/20"
                >
                  {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                  <span>Save All Changes</span>
                </button>
              </div>
            </form>
          </div>
        )}

        {/* ================================================================= */}
        {/* TAB 8: CLIENT INQUIRIES */}
        {/* ================================================================= */}
        {activeTab === "inquiries" && (
          <div className="space-y-6 max-w-5xl">
            <div>
              <h1 className="text-2xl font-bold text-white">Client Inquiries & Leads</h1>
              <p className="text-xs text-slate-400">
                Incoming project briefs submitted via your portfolio contact form.
              </p>
            </div>

            {data.inquiries.length === 0 ? (
              <div className="glass-panel p-12 rounded-2xl border border-white/[0.08] text-center text-slate-400 text-sm">
                No inquiries received yet.
              </div>
            ) : (
              <div className="space-y-4">
                {data.inquiries.map((inq) => (
                  <div
                    key={inq.id}
                    className="glass-panel p-6 rounded-2xl border border-white/[0.08] space-y-4"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-base text-white">{inq.name}</span>
                          {inq.company && (
                            <span className="text-xs text-slate-400">@{inq.company}</span>
                          )}
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-mono ${
                              inq.status === "unread"
                                ? "bg-blue-500/20 text-blue-400 font-semibold"
                                : "bg-slate-800 text-slate-400"
                            }`}
                          >
                            {inq.status.toUpperCase()}
                          </span>
                        </div>
                        <div className="text-xs text-cyan-400 font-mono">
                          <a href={`mailto:${inq.email}`} className="hover:underline">
                            {inq.email}
                          </a>
                        </div>
                      </div>

                      <div className="text-xs font-mono text-slate-400">
                        {new Date(inq.created_at).toLocaleString()}
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 text-[11px] font-mono">
                      {inq.project_type && (
                        <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-slate-300">
                          Type: {inq.project_type}
                        </span>
                      )}
                      {inq.project_budget && (
                        <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400">
                          Budget: {inq.project_budget}
                        </span>
                      )}
                    </div>

                    <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 text-xs sm:text-sm text-slate-200 leading-relaxed">
                      {inq.message}
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-slate-800">
                      <div className="flex items-center gap-2">
                        {inq.status === "unread" ? (
                          <button
                            onClick={() => handleUpdateInquiryStatus(inq.id, "read")}
                            className="text-xs text-blue-400 hover:text-blue-300 font-mono"
                          >
                            Mark as Read
                          </button>
                        ) : (
                          <button
                            onClick={() => handleUpdateInquiryStatus(inq.id, "unread")}
                            className="text-xs text-slate-400 hover:text-slate-300 font-mono"
                          >
                            Mark as Unread
                          </button>
                        )}
                        <span className="text-slate-700">•</span>
                        <a
                          href={`mailto:${inq.email}?subject=${encodeURIComponent(
                            "Re: Project inquiry from Anubhav Singh portfolio"
                          )}`}
                          className="text-xs text-cyan-400 hover:text-cyan-300 font-mono"
                        >
                          Reply via Email →
                        </a>
                      </div>

                      <button
                        onClick={() => handleDeleteInquiry(inq.id)}
                        className="text-xs text-rose-400 hover:text-rose-300 font-mono flex items-center gap-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Education & Services tab fallbacks can be accessed smoothly */}
        {activeTab === "education" && (
          <div className="space-y-6 max-w-4xl">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-white">Education Qualifications</h1>
                <p className="text-xs text-slate-400">Manage academic degrees and achievements.</p>
              </div>
            </div>
            <div className="space-y-4">
              {data.education.map((edu) => (
                <div key={edu.id} className="glass-panel p-5 rounded-2xl border border-white/[0.08] space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-white text-base">{edu.institution}</h3>
                    <span className="text-xs font-mono text-violet-400">{edu.start_year} - {edu.end_year}</span>
                  </div>
                  <p className="text-xs text-cyan-300 font-medium">{edu.degree} in {edu.field_of_study}</p>
                  <p className="text-xs text-slate-300">{edu.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "services" && (
          <div className="space-y-6 max-w-5xl">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-white">Services Offered</h1>
                <p className="text-xs text-slate-400">Manage capabilities and technical deliverables.</p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {data.services.map((srv) => (
                <div key={srv.id} className="glass-panel p-5 rounded-2xl border border-white/[0.08] space-y-2">
                  <h3 className="font-bold text-white text-sm">{srv.title}</h3>
                  <p className="text-xs text-slate-300">{srv.description}</p>
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {srv.deliverables.map((d, i) => (
                      <span key={i} className="px-2 py-0.5 rounded bg-slate-900 text-[10px] font-mono text-slate-400">
                        {d}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

