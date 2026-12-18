export interface CaseStudyMetric {
  value: string;
  label: string;
  description?: string;
}

export interface CaseStudySection {
  title: string;
  description: string;
  points?: string[];
}

export interface CaseStudyImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface CaseStudyLink {
  label: string;
  href: string;
}

export interface CaseStudy {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  status: "Completed" | "In Progress";
  overview: string;
  role: string;
  technologies: string[];

  problem: CaseStudySection;
  solution: CaseStudySection;
  architecture: CaseStudySection;
  features: CaseStudySection;
  results: CaseStudySection;

  metrics: CaseStudyMetric[];
  images: CaseStudyImage[];
  links: CaseStudyLink[];

  limitations?: string[];
  futureImprovements?: string[];
}