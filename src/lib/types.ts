export interface Project {
  id: number;
  title: string;
  category: string;
  year: number;
  role: string;
  description: string;
  credits?: { regia?: string; zdjecia?: string; montaż?: string; marca?: string; agencja?: string; produkcja?: string; rezyseria?: string; artysta?: string; };
  posterKey: string;
  isLight?: boolean;
}

export interface Service {
  number: string;
  title: string;
  description: string;
  categories?: string;
  tool?: string;
  usage?: string;
}

export interface Stat {
  number: string;
  label: string;
}

export interface NavLink {
  href: string;
  label: string;
}

export interface FooterColumn {
  title: string;
  links: { name: string; href: string; aria: string }[];
}

export interface AboutSection {
  portraitAlt: string;
  bioParagraphs: string[];
  tools: string[];
  monogram: string;
}

export interface Quote {
  text: string;
  author: string;
  role: string;
}

export interface ContactInfo {
  email: string;
  phone: string;
  socials: { name: string; href: string; aria: string }[];
  status: string;
}