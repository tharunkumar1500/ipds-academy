export type PageId =
  | 'home'
  | 'about'
  | 'academics'
  | 'programmes'
  | 'digital-learning'
  | 'research'
  | 'impact'
  | 'initiatives'
  | 'partnerships'
  | 'contact';

export interface NavigateOptions {
  enquiryType?: string;
}

export type NavigateFn = (page: PageId, options?: NavigateOptions) => void;

export interface Department {
  id: string;
  name: string;
  topics: string;
  objectives: string[];
  modules: string[];
}

export interface Programme {
  id: string;
  title: string;
  description: string;
  audience: string;
  objectives: string[];
  format: string;
}

export interface BeneficiaryTarget {
  category: string;
  target: string;
}

export interface InitiativeLevel {
  level: string;
  activities: string;
}

export interface TimelinePhase {
  year: string;
  plan: string;
}

export interface PartnershipOpportunity {
  title: string;
  description: string;
}
