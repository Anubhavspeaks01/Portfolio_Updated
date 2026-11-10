export interface Profile {
  id: string;
  name: string;
  title: string;
  headline: string;
  subheadline: string;
  bio_paragraphs: string[];
  availability_status: string;
  location: string;
  email: string;
  phone?: string;
  whatsapp_number?: string;
  avatar_url?: string;
  github_url: string;
  linkedin_url: string;
  twitter_url?: string;
  resume_url: string;
  resume_updated_at: string;
  stats: {
    projects_completed: number;
    technologies_explored: number;
    certifications_count: number;
    years_experience: string;
  };
}

export type SkillCategory =
  | "Programming"
  | "Core CS & Engineering"
  | "AI & Machine Learning"
  | "Data Science"
  | "Backend & Development"
  | "MLOps & DevOps"
  | "Cloud";

export interface Skill {
  id: string;
  category: SkillCategory;
  name: string;
  proficiency_level?: "Advanced" | "Proficient" | "Familiar";
  icon_name?: string;
  sort_order: number;
}

export interface Project {
  id: string;
  title: string;
  slug: string;
  short_description: string;
  problem_statement: string;
  solution: string;
  key_features: string[];
  tech_stack: string[];
  category: "AI & Machine Learning" | "GenAI & RAG" | "MLOps & Cloud" | "Full Stack";
  avatar_url?: string;
  github_url: string;
  live_url?: string;
  image_url: string;
  is_featured: boolean;
  is_published: boolean;
  sort_order: number;
  created_at: string;
}

export interface Experience {
  id: string;
  organization: string;
  position: string;
  employment_type: string;
  location: string;
  start_date: string;
  end_date: string;
  description: string;
  responsibilities: string[];
  skills_used: string[];
  logo_url?: string;
  sort_order: number;
  is_published: boolean;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field_of_study: string;
  start_year: string;
  end_year: string;
  description: string;
  achievements: string[];
  logo_url?: string;
  sort_order: number;
}

export type CertificateCategory =
  | "Cloud Computing"
  | "Artificial Intelligence"
  | "Machine Learning"
  | "Data Science"
  | "Software Development"
  | "Other";

export interface Certification {
  id: string;
  title: string;
  issuing_organization: string;
  issue_date: string;
  category: CertificateCategory;
  credential_id?: string;
  credential_url?: string;
  file_url: string;
  file_type: "image" | "pdf";
  sort_order: number;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  deliverables: string[];
  icon_name: string;
  sort_order: number;
}

export interface ContactInquiry {
  id: string;
  name: string;
  email: string;
  company?: string;
  project_budget?: string;
  project_type?: string;
  message: string;
  status: "unread" | "read" | "replied" | "archived";
  created_at: string;
}

export interface PortfolioData {
  profile: Profile;
  skills: Skill[];
  projects: Project[];
  experiences: Experience[];
  education: Education[];
  certifications: Certification[];
  services: Service[];
  inquiries: ContactInquiry[];
}

