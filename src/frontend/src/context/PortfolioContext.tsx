import type {
  Certification,
  PortfolioData,
  Profile,
  Project,
  TemplateId,
} from "@/types/portfolio";
import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";

function generateId(): string {
  return Math.random().toString(36).slice(2, 10);
}

const defaultProfile: Profile = {
  name: "",
  aboutMe: "",
  email: "",
  phone: "",
  linkedin: "",
};

const defaultData: PortfolioData = {
  selectedTemplate: null,
  profile: defaultProfile,
  skills: [],
  projects: [],
  certifications: [],
  profileImageUrl: null,
};

interface PortfolioContextValue {
  data: PortfolioData;
  updateProfile: (profile: Partial<Profile>) => void;
  setTemplate: (id: TemplateId) => void;
  addSkill: (skill: string) => void;
  removeSkill: (skill: string) => void;
  addProject: (project: Omit<Project, "id">) => void;
  removeProject: (id: string) => void;
  updateProject: (id: string, updates: Partial<Omit<Project, "id">>) => void;
  addCertification: (cert: Omit<Certification, "id">) => void;
  removeCertification: (id: string) => void;
  updateCertification: (
    id: string,
    updates: Partial<Omit<Certification, "id">>,
  ) => void;
  setProfileImage: (url: string | null) => void;
  resetPortfolio: () => void;
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

export function PortfolioProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<PortfolioData>(defaultData);

  const updateProfile = (profile: Partial<Profile>) =>
    setData((prev) => ({ ...prev, profile: { ...prev.profile, ...profile } }));

  const setTemplate = (id: TemplateId) =>
    setData((prev) => ({ ...prev, selectedTemplate: id }));

  const addSkill = (skill: string) => {
    const trimmed = skill.trim();
    if (!trimmed) return;
    setData((prev) => ({
      ...prev,
      skills: prev.skills.includes(trimmed)
        ? prev.skills
        : [...prev.skills, trimmed],
    }));
  };

  const removeSkill = (skill: string) =>
    setData((prev) => ({
      ...prev,
      skills: prev.skills.filter((s) => s !== skill),
    }));

  const addProject = (project: Omit<Project, "id">) =>
    setData((prev) => ({
      ...prev,
      projects: [...prev.projects, { ...project, id: generateId() }],
    }));

  const removeProject = (id: string) =>
    setData((prev) => ({
      ...prev,
      projects: prev.projects.filter((p) => p.id !== id),
    }));

  const updateProject = (id: string, updates: Partial<Omit<Project, "id">>) =>
    setData((prev) => ({
      ...prev,
      projects: prev.projects.map((p) =>
        p.id === id ? { ...p, ...updates } : p,
      ),
    }));

  const addCertification = (cert: Omit<Certification, "id">) =>
    setData((prev) => ({
      ...prev,
      certifications: [...prev.certifications, { ...cert, id: generateId() }],
    }));

  const removeCertification = (id: string) =>
    setData((prev) => ({
      ...prev,
      certifications: prev.certifications.filter((c) => c.id !== id),
    }));

  const updateCertification = (
    id: string,
    updates: Partial<Omit<Certification, "id">>,
  ) =>
    setData((prev) => ({
      ...prev,
      certifications: prev.certifications.map((c) =>
        c.id === id ? { ...c, ...updates } : c,
      ),
    }));

  const setProfileImage = (url: string | null) =>
    setData((prev) => ({ ...prev, profileImageUrl: url }));

  const resetPortfolio = () => setData(defaultData);

  return (
    <PortfolioContext.Provider
      value={{
        data,
        updateProfile,
        setTemplate,
        addSkill,
        removeSkill,
        addProject,
        removeProject,
        updateProject,
        addCertification,
        removeCertification,
        updateCertification,
        setProfileImage,
        resetPortfolio,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio(): PortfolioContextValue {
  const ctx = useContext(PortfolioContext);
  if (!ctx)
    throw new Error("usePortfolio must be used within PortfolioProvider");
  return ctx;
}
