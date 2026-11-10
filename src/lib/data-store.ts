import fs from "fs";
import path from "path";
import { initialPortfolioData } from "@/data/initial-data";
import {
  PortfolioData,
  Profile,
  Project,
  Skill,
  Experience,
  Education,
  Certification,
  Service,
  ContactInquiry,
} from "@/types/portfolio";
import { createServerSupabaseClient } from "./supabase/server";

const DATA_FILE_PATH = path.join(process.cwd(), "src", "data", "portfolio-store.json");

// In-memory fallback if file system is read-only
let memoryStore: PortfolioData | null = null;

function loadLocalData(): PortfolioData {
  if (memoryStore) return memoryStore;

  try {
    if (fs.existsSync(DATA_FILE_PATH)) {
      const content = fs.readFileSync(DATA_FILE_PATH, "utf-8");
      memoryStore = JSON.parse(content);
      return memoryStore as PortfolioData;
    }
  } catch (err) {
    console.warn("Could not read local data store, falling back to initial data:", err);
  }

  memoryStore = JSON.parse(JSON.stringify(initialPortfolioData));
  try {
    fs.mkdirSync(path.dirname(DATA_FILE_PATH), { recursive: true });
    fs.writeFileSync(DATA_FILE_PATH, JSON.stringify(memoryStore, null, 2), "utf-8");
  } catch {
    // Read-only filesystem (e.g. serverless)
  }
  return memoryStore as PortfolioData;
}

function saveLocalData(data: PortfolioData): void {
  memoryStore = data;
  try {
    fs.mkdirSync(path.dirname(DATA_FILE_PATH), { recursive: true });
    fs.writeFileSync(DATA_FILE_PATH, JSON.stringify(data, null, 2), "utf-8");
  } catch (err) {
    console.warn("Could not save to local data store:", err);
  }
}

export async function getPortfolioData(): Promise<PortfolioData> {
  const supabase = createServerSupabaseClient();
  if (!supabase) {
    return loadLocalData();
  }

  try {
    // Attempt Supabase fetch
    const [
      { data: profileData },
      { data: skillsData },
      { data: projectsData },
      { data: experiencesData },
      { data: educationData },
      { data: certsData },
      { data: servicesData },
      { data: inquiriesData },
    ] = await Promise.all([
      supabase.from("profiles").select("*").eq("id", "main-profile").single(),
      supabase.from("skills").select("*").order("sort_order", { ascending: true }),
      supabase.from("projects").select("*").order("sort_order", { ascending: true }),
      supabase.from("experiences").select("*").order("sort_order", { ascending: true }),
      supabase.from("education").select("*").order("sort_order", { ascending: true }),
      supabase.from("certifications").select("*").order("sort_order", { ascending: true }),
      supabase.from("services").select("*").order("sort_order", { ascending: true }),
      supabase.from("inquiries").select("*").order("created_at", { ascending: false }),
    ]);

    if (!profileData && !projectsData) {
      // Supabase is empty, return local data
      return loadLocalData();
    }

    const localFallback = loadLocalData();

    return {
      profile: profileData || localFallback.profile,
      skills: (skillsData as Skill[]) || localFallback.skills,
      projects: (projectsData as Project[]) || localFallback.projects,
      experiences: (experiencesData as Experience[]) || localFallback.experiences,
      education: (educationData as Education[]) || localFallback.education,
      certifications: (certsData as Certification[]) || localFallback.certifications,
      services: (servicesData as Service[]) || localFallback.services,
      inquiries: (inquiriesData as ContactInquiry[]) || localFallback.inquiries,
    };
  } catch (err) {
    console.error("Supabase query error, falling back to local storage:", err);
    return loadLocalData();
  }
}

export async function updateProfile(updates: Partial<Profile>): Promise<Profile> {
  const supabase = createServerSupabaseClient();
  const current = await getPortfolioData();
  const updatedProfile: Profile = { ...current.profile, ...updates };

  if (supabase) {
    try {
      const { error } = await supabase.from("profiles").upsert(updatedProfile);
      if (error) console.error("Error updating Supabase profile:", error);
    } catch (err) {
      console.error("Supabase updateProfile error:", err);
    }
  }

  const local = loadLocalData();
  local.profile = updatedProfile;
  saveLocalData(local);
  return updatedProfile;
}

export async function addProject(project: Omit<Project, "id" | "created_at">): Promise<Project> {
  const newProject: Project = {
    ...project,
    id: `proj-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
    created_at: new Date().toISOString(),
  };

  const supabase = createServerSupabaseClient();
  if (supabase) {
    try {
      await supabase.from("projects").insert(newProject);
    } catch (err) {
      console.error("Supabase addProject error:", err);
    }
  }

  const local = loadLocalData();
  local.projects.push(newProject);
  saveLocalData(local);
  return newProject;
}

export async function updateProject(id: string, updates: Partial<Project>): Promise<Project | null> {
  const supabase = createServerSupabaseClient();
  if (supabase) {
    try {
      await supabase.from("projects").update(updates).eq("id", id);
    } catch (err) {
      console.error("Supabase updateProject error:", err);
    }
  }

  const local = loadLocalData();
  const index = local.projects.findIndex((p) => p.id === id);
  if (index !== -1) {
    local.projects[index] = { ...local.projects[index], ...updates };
    saveLocalData(local);
    return local.projects[index];
  }
  return null;
}

export async function deleteProject(id: string): Promise<boolean> {
  const supabase = createServerSupabaseClient();
  if (supabase) {
    try {
      await supabase.from("projects").delete().eq("id", id);
    } catch (err) {
      console.error("Supabase deleteProject error:", err);
    }
  }

  const local = loadLocalData();
  local.projects = local.projects.filter((p) => p.id !== id);
  saveLocalData(local);
  return true;
}

// Skills
export async function addSkill(skill: Omit<Skill, "id">): Promise<Skill> {
  const newSkill: Skill = {
    ...skill,
    id: `skill-${Date.now()}`,
  };

  const supabase = createServerSupabaseClient();
  if (supabase) {
    try {
      await supabase.from("skills").insert(newSkill);
    } catch (err) {
      console.error("Supabase addSkill error:", err);
    }
  }

  const local = loadLocalData();
  local.skills.push(newSkill);
  saveLocalData(local);
  return newSkill;
}

export async function updateSkill(id: string, updates: Partial<Skill>): Promise<Skill | null> {
  const supabase = createServerSupabaseClient();
  if (supabase) {
    try {
      await supabase.from("skills").update(updates).eq("id", id);
    } catch (err) {
      console.error("Supabase updateSkill error:", err);
    }
  }

  const local = loadLocalData();
  const index = local.skills.findIndex((s) => s.id === id);
  if (index !== -1) {
    local.skills[index] = { ...local.skills[index], ...updates };
    saveLocalData(local);
    return local.skills[index];
  }
  return null;
}

export async function deleteSkill(id: string): Promise<boolean> {
  const supabase = createServerSupabaseClient();
  if (supabase) {
    try {
      await supabase.from("skills").delete().eq("id", id);
    } catch (err) {
      console.error("Supabase deleteSkill error:", err);
    }
  }

  const local = loadLocalData();
  local.skills = local.skills.filter((s) => s.id !== id);
  saveLocalData(local);
  return true;
}

// Experience
export async function addExperience(exp: Omit<Experience, "id">): Promise<Experience> {
  const newExp: Experience = {
    ...exp,
    id: `exp-${Date.now()}`,
  };

  const supabase = createServerSupabaseClient();
  if (supabase) {
    try {
      await supabase.from("experiences").insert(newExp);
    } catch (err) {
      console.error("Supabase addExperience error:", err);
    }
  }

  const local = loadLocalData();
  local.experiences.push(newExp);
  saveLocalData(local);
  return newExp;
}

export async function updateExperience(id: string, updates: Partial<Experience>): Promise<Experience | null> {
  const supabase = createServerSupabaseClient();
  if (supabase) {
    try {
      await supabase.from("experiences").update(updates).eq("id", id);
    } catch (err) {
      console.error("Supabase updateExperience error:", err);
    }
  }

  const local = loadLocalData();
  const index = local.experiences.findIndex((e) => e.id === id);
  if (index !== -1) {
    local.experiences[index] = { ...local.experiences[index], ...updates };
    saveLocalData(local);
    return local.experiences[index];
  }
  return null;
}

export async function deleteExperience(id: string): Promise<boolean> {
  const supabase = createServerSupabaseClient();
  if (supabase) {
    try {
      await supabase.from("experiences").delete().eq("id", id);
    } catch (err) {
      console.error("Supabase deleteExperience error:", err);
    }
  }

  const local = loadLocalData();
  local.experiences = local.experiences.filter((e) => e.id !== id);
  saveLocalData(local);
  return true;
}

// Education
export async function addEducation(edu: Omit<Education, "id">): Promise<Education> {
  const newEdu: Education = {
    ...edu,
    id: `edu-${Date.now()}`,
  };

  const supabase = createServerSupabaseClient();
  if (supabase) {
    try {
      await supabase.from("education").insert(newEdu);
    } catch (err) {
      console.error("Supabase addEducation error:", err);
    }
  }

  const local = loadLocalData();
  local.education.push(newEdu);
  saveLocalData(local);
  return newEdu;
}

export async function updateEducation(id: string, updates: Partial<Education>): Promise<Education | null> {
  const supabase = createServerSupabaseClient();
  if (supabase) {
    try {
      await supabase.from("education").update(updates).eq("id", id);
    } catch (err) {
      console.error("Supabase updateEducation error:", err);
    }
  }

  const local = loadLocalData();
  const index = local.education.findIndex((e) => e.id === id);
  if (index !== -1) {
    local.education[index] = { ...local.education[index], ...updates };
    saveLocalData(local);
    return local.education[index];
  }
  return null;
}

export async function deleteEducation(id: string): Promise<boolean> {
  const supabase = createServerSupabaseClient();
  if (supabase) {
    try {
      await supabase.from("education").delete().eq("id", id);
    } catch (err) {
      console.error("Supabase deleteEducation error:", err);
    }
  }

  const local = loadLocalData();
  local.education = local.education.filter((e) => e.id !== id);
  saveLocalData(local);
  return true;
}

// Certifications
export async function addCertification(cert: Omit<Certification, "id">): Promise<Certification> {
  const newCert: Certification = {
    ...cert,
    id: `cert-${Date.now()}`,
  };

  const supabase = createServerSupabaseClient();
  if (supabase) {
    try {
      await supabase.from("certifications").insert(newCert);
    } catch (err) {
      console.error("Supabase addCertification error:", err);
    }
  }

  const local = loadLocalData();
  local.certifications.push(newCert);
  saveLocalData(local);
  return newCert;
}

export async function updateCertification(id: string, updates: Partial<Certification>): Promise<Certification | null> {
  const supabase = createServerSupabaseClient();
  if (supabase) {
    try {
      await supabase.from("certifications").update(updates).eq("id", id);
    } catch (err) {
      console.error("Supabase updateCertification error:", err);
    }
  }

  const local = loadLocalData();
  const index = local.certifications.findIndex((c) => c.id === id);
  if (index !== -1) {
    local.certifications[index] = { ...local.certifications[index], ...updates };
    saveLocalData(local);
    return local.certifications[index];
  }
  return null;
}

export async function deleteCertification(id: string): Promise<boolean> {
  const supabase = createServerSupabaseClient();
  if (supabase) {
    try {
      await supabase.from("certifications").delete().eq("id", id);
    } catch (err) {
      console.error("Supabase deleteCertification error:", err);
    }
  }

  const local = loadLocalData();
  local.certifications = local.certifications.filter((c) => c.id !== id);
  saveLocalData(local);
  return true;
}

// Services
export async function addService(srv: Omit<Service, "id">): Promise<Service> {
  const newService: Service = {
    ...srv,
    id: `srv-${Date.now()}`,
  };

  const supabase = createServerSupabaseClient();
  if (supabase) {
    try {
      await supabase.from("services").insert(newService);
    } catch (err) {
      console.error("Supabase addService error:", err);
    }
  }

  const local = loadLocalData();
  local.services.push(newService);
  saveLocalData(local);
  return newService;
}

export async function updateService(id: string, updates: Partial<Service>): Promise<Service | null> {
  const supabase = createServerSupabaseClient();
  if (supabase) {
    try {
      await supabase.from("services").update(updates).eq("id", id);
    } catch (err) {
      console.error("Supabase updateService error:", err);
    }
  }

  const local = loadLocalData();
  const index = local.services.findIndex((s) => s.id === id);
  if (index !== -1) {
    local.services[index] = { ...local.services[index], ...updates };
    saveLocalData(local);
    return local.services[index];
  }
  return null;
}

export async function deleteService(id: string): Promise<boolean> {
  const supabase = createServerSupabaseClient();
  if (supabase) {
    try {
      await supabase.from("services").delete().eq("id", id);
    } catch (err) {
      console.error("Supabase deleteService error:", err);
    }
  }

  const local = loadLocalData();
  local.services = local.services.filter((s) => s.id !== id);
  saveLocalData(local);
  return true;
}

// Inquiries
export async function addInquiry(
  inquiry: Omit<ContactInquiry, "id" | "created_at" | "status">
): Promise<ContactInquiry> {
  const newInquiry: ContactInquiry = {
    ...inquiry,
    id: `inq-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
    status: "unread",
    created_at: new Date().toISOString(),
  };

  const supabase = createServerSupabaseClient();
  if (supabase) {
    try {
      await supabase.from("inquiries").insert(newInquiry);
    } catch (err) {
      console.error("Supabase addInquiry error:", err);
    }
  }

  const local = loadLocalData();
  local.inquiries.unshift(newInquiry);
  saveLocalData(local);
  return newInquiry;
}

export async function updateInquiryStatus(
  id: string,
  status: ContactInquiry["status"]
): Promise<ContactInquiry | null> {
  const supabase = createServerSupabaseClient();
  if (supabase) {
    try {
      await supabase.from("inquiries").update({ status }).eq("id", id);
    } catch (err) {
      console.error("Supabase updateInquiryStatus error:", err);
    }
  }

  const local = loadLocalData();
  const index = local.inquiries.findIndex((i) => i.id === id);
  if (index !== -1) {
    local.inquiries[index].status = status;
    saveLocalData(local);
    return local.inquiries[index];
  }
  return null;
}

export async function deleteInquiry(id: string): Promise<boolean> {
  const supabase = createServerSupabaseClient();
  if (supabase) {
    try {
      await supabase.from("inquiries").delete().eq("id", id);
    } catch (err) {
      console.error("Supabase deleteInquiry error:", err);
    }
  }

  const local = loadLocalData();
  local.inquiries = local.inquiries.filter((i) => i.id !== id);
  saveLocalData(local);
  return true;
}

