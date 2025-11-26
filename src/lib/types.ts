export interface User {
  id: string;
  email: string;
  name: string;
  createdAt: string;
}

export interface CyberThreat {
  id: string;
  name: string;
  description: string;
  impact: string;
  prevention: string;
  severity: 'Low' | 'Medium' | 'High' | 'Critical';
}

export interface CyberLaw {
  id: string;
  title: string;
  jurisdiction: string;
  year: number;
  description: string;
  keyPoints: string[];
}

export interface MalwareType {
  id: string;
  name: string;
  behavior: string;
  examples: string[];
  prevention: string;
  severity: 'Low' | 'Medium' | 'High' | 'Critical';
}

export interface SecurityIncident {
  id: string;
  title: string;
  description: string;
  date: string;
  affectedEntities: string;
  incidentType: string;
  severity: 'Low' | 'Medium' | 'High' | 'Critical';
}

export interface LearningResource {
  id: string;
  title: string;
  youtubeId: string;
  category: string;
  description: string;
  thumbnailUrl: string;
}
