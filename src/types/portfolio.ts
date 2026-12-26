export type PageId = 'home' | 'resume' | 'biodata' | 'contact';

export interface EducationItem {
  id: string;
  qualification: string;
  institution: string;
  board: string;
  year: string;
  result: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  tools: string;
  description: string;
  link: string;
}

export interface PortfolioData {
  fullName: string;
  shortName: string;
  role: string;
  location: string;
  email: string;
  phone: string;
  linkedinUrl: string;
  linkedinLabel: string;
  githubUrl: string;
  githubLabel: string;
  heroSummary: string;
  careerObjective: string;
  photoDataUrl: string;
  education: EducationItem[];
  skills: string[];
  projects: ProjectItem[];
  strengths: string[];
  biodata: {
    dateOfBirth: string;
    gender: string;
    nationality: string;
    languages: string;
    address: string;
    hobbies: string[];
  };
  declarationPlace: string;
  declarationDate: string;
}
