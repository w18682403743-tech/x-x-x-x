export interface Project {
  id: string;
  title: string;
  description: string;
  fullDetails: string;
  image: string;
  tags: string[];
  teamIds: string[];
  dmoreLink?: string;
  liveLink?: string;
}

export interface Designer {
  id: string;
  name: string;
  alias: string;
  avatar: string;
  role: string;
  specialties: string[];
  isAvailable: boolean;
  yearsExperience: number;
  pastProjects: string[];
  reviews: { client: string; comment: string; rating: number }[];
}

export interface TimelineBreakdown {
  styleProposal: number; // days
  production: number; // days
  communication: number; // days
  review: number; // days
  qaAndHandover: number; // days
  totalDays: number;
}

export interface EstimationResult {
  timeline: TimelineBreakdown;
  recommendedDesignerIds: string[];
  reasoning: string;
}

export interface EstimationRequest {
  projectType: string;
  pageCount: number;
  complexity: string; // 'Low', 'Medium', 'High'
  description: string;
}

export type ViewState = 'home' | 'profile' | 'admin';
