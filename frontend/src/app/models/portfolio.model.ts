export interface PortfolioData {
  profile: ProfileInfo;
  highlights: HighlightMetric[];
  experience: ExperienceItem[];
  projects: ProjectItem[];
  skillCategories: SkillCategory[];
  keyStrengths: string[];
  education: EducationItem[];
  certifications: CertificationItem[];
}

export interface ProfileInfo {
  name: string;
  role: string;
  location: string;
  phone: string;
  email: string;
  summary: string;
  experienceSpan: string;
  availabilityNote: string;
}

export interface HighlightMetric {
  value: string;
  label: string;
  detail: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  projectTitle: string;
  technologies: string[];
  responsibilities: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  role: string;
  organization: string;
  period: string;
  summary: string;
  impact: string;
  highlights: string[];
  technologies: string[];
  isFeatured: boolean;
}

export interface SkillCategory {
  name: string;
  icon: string;
  items: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  year: string;
  location: string;
  score: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  type: string;
}

export interface ContactRequest {
  name: string;
  email: string;
  subject?: string;
  message: string;
}

export interface ContactResponse {
  success: boolean;
  message: string;
  inquiryId: string;
  receivedAtUtc: string;
}
