export interface Project {
  id: string;
  title: string;
  description: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
}

export interface Profile {
  name: string;
  aboutMe: string;
  email: string;
  phone: string;
  linkedin: string;
}

export type TemplateId = "modern" | "minimal" | "vibrant" | "professional";

export interface Template {
  id: TemplateId;
  name: string;
  description: string;
  preview: string;
  accent: string;
}

export interface PortfolioData {
  selectedTemplate: TemplateId | null;
  profile: Profile;
  skills: string[];
  projects: Project[];
  certifications: Certification[];
  profileImageUrl: string | null;
}
