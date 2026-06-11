export interface SocialLinks {
  github: string;
  linkedin: string;
  instagram: string;
  email: string;
  phone: string;
  website: string;
}

export interface Profile {
  name: string;
  shortName: string;
  tagline: string;
  role: string;
  specialization: string;
  location: string;
  yearsOfExperience: string;
  bio: string;
  /** Full-bleed hero portrait. When set, it takes priority over avatarVideo. */
  avatarImage: string;
  avatarVideo: string;
  social: SocialLinks;
}

export interface SkillCategory {
  name: string;
  items: string[];
}

export interface Skills {
  categories: SkillCategory[];
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  stack: string[];
  role: string;
  year: string;
  link: string;
  image: string;
  highlight: boolean;
}

export interface EducationItem {
  school: string;
  degree: string;
  period: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
}

export interface Portfolio {
  profile: Profile;
  skills: Skills;
  experience: ExperienceItem[];
  projects: Project[];
  education: EducationItem[];
  testimonials: Testimonial[];
}
