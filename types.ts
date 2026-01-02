export interface User {
  id: string;
  email: string;
  name: string;
  signupDate: string;
  lastActive: string;
  activationScore: number; // 0-100
  churnRisk: 'Low' | 'Medium' | 'High';
  status: 'Active' | 'Churned' | 'Onboarding';
  featuresUsed: string[];
}

export interface Metric {
  label: string;
  value: string;
  change: string; // e.g. "+12%"
  trend: 'up' | 'down' | 'neutral';
  isRevenue?: boolean; // Highlight financial metrics
  tooltip?: string; // Contextual education text
}

export interface ActionPlaybook {
  title: string;
  type: 'email' | 'code' | 'guide';
  content: string; // The actual email body or code snippet
  estimatedRecovery: string; // e.g. "$400 MRR"
}

export interface Insight {
  id: string;
  type: 'risk' | 'opportunity' | 'activation';
  title: string;
  description: string;
  impact: 'High' | 'Medium' | 'Low';
  action: string;
  playbook?: ActionPlaybook; // Link to the specific solution
}

export interface FunnelStep {
  name: string;
  value: number;
  dropOff: number; // Percentage
}

export enum ActivationEventType {
  PAGE_VIEW = 'Page View',
  CLICK = 'Click',
  CUSTOM = 'Custom Event',
  INVITE = 'Invite Team',
}