export interface PersonalInfo {
  name: string;
  role: string;
  tagline: string;
  bio: string;
  location: string;
  email: string;
  phone: string;
  linkedin: string;
  resume: string;
}

export interface SkillCategory {
  category: string;
  items: string[];
}

export type ExperienceType = "fulltime" | "internship";

export interface ExperienceItem {
  id: number;
  company: string;
  role: string;
  period: string;
  type: ExperienceType;
  focus: string[];
  projects: string[];
}

export interface ProjectItem {
  id: number;
  title: string;
  subtitle: string;
  tech: string[];
  description: string;
  detailedDescription: string;
  highlights: string[];
  color: string;
}
