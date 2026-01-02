import { User, Insight, FunnelStep, Metric } from './types';

export const MOCK_USERS: User[] = [
  { id: '1', name: 'Alice Freeman', email: 'alice@techstart.io', signupDate: '2023-10-01', lastActive: '2023-10-25', activationScore: 92, churnRisk: 'Low', status: 'Active', featuresUsed: ['dashboard', 'export', 'invite'] },
  { id: '2', name: 'Bob Smith', email: 'bob@agency.com', signupDate: '2023-10-05', lastActive: '2023-10-06', activationScore: 15, churnRisk: 'High', status: 'Onboarding', featuresUsed: ['dashboard'] },
  { id: '3', name: 'Charlie Davis', email: 'charlie@solo.dev', signupDate: '2023-10-10', lastActive: '2023-10-24', activationScore: 65, churnRisk: 'Medium', status: 'Active', featuresUsed: ['dashboard', 'settings'] },
  { id: '4', name: 'Diana Prince', email: 'diana@amazon.corp', signupDate: '2023-10-12', lastActive: '2023-10-26', activationScore: 88, churnRisk: 'Low', status: 'Active', featuresUsed: ['dashboard', 'export', 'api'] },
  { id: '5', name: 'Evan Wright', email: 'evan@write.net', signupDate: '2023-10-15', lastActive: '2023-10-16', activationScore: 20, churnRisk: 'High', status: 'Onboarding', featuresUsed: [] },
];

export const MOCK_INSIGHTS: Insight[] = [
  { 
    id: '1', 
    type: 'risk', 
    title: 'Stalled Onboarding', 
    description: 'Users who do not complete "Profile Setup" within 24h churn 4x more.', 
    impact: 'High', 
    action: 'Send "Nudge" Email',
    playbook: {
      title: 'The "Quick Win" Nudge',
      type: 'email',
      estimatedRecovery: '$450/mo',
      content: "Subject: Quick question, {{first_name}}?\n\nI noticed you signed up but haven't finished setting up your profile yet.\n\nUsually, this takes about 2 minutes and it's the only way to get your first report generated.\n\nAre you stuck on a specific step, or just browsing?\n\nCheers,\nFounder"
    }
  },
  { 
    id: '2', 
    type: 'activation', 
    title: 'Magic Moment Identified', 
    description: 'Users who invite a teammate retain 72% longer than solo users.', 
    impact: 'High', 
    action: 'Add In-App Trigger',
    playbook: {
      title: 'In-App Modal Trigger',
      type: 'code',
      estimatedRecovery: '$1,200 LTV',
      content: "// Add this to your dashboard initialization\nif (user.team_members.length === 0 && user.session_count > 2) {\n  showModal({\n    title: 'Work better together',\n    body: 'Invite a teammate to unlock shared reports.'\n  });\n}"
    }
  },
  { 
    id: '3', 
    type: 'opportunity', 
    title: 'Feature Abandonment', 
    description: 'Usage of "Reports" dropped 15% this week.', 
    impact: 'Medium', 
    action: 'Check recent deployments',
    playbook: {
      title: 'Deployment Audit Checklist',
      type: 'guide',
      estimatedRecovery: '$200/mo',
      content: "1. Check Sentry for new JS errors in /reports route.\n2. Verify API latency for /api/generate-report.\n3. Did you change the button color? (UX regression)."
    }
  },
];

export const FUNNEL_DATA: FunnelStep[] = [
  { name: 'Signup', value: 1000, dropOff: 0 },
  { name: 'Email Verified', value: 850, dropOff: 15 },
  { name: 'Created Workspace', value: 600, dropOff: 29 },
  { name: 'Invited Teammate', value: 320, dropOff: 46 },
  { name: 'Activated (Paid)', value: 150, dropOff: 53 },
];

export const DASHBOARD_METRICS: Metric[] = [
  { 
    label: 'Activation Rate', 
    value: '24.2%', 
    change: '+3.1%', 
    trend: 'up',
    tooltip: 'The percentage of signups who complete your "Magic Moment" event within 7 days.'
  },
  { 
    label: 'Revenue at Risk', 
    value: '$2,450', 
    change: '+$350', 
    trend: 'down', 
    isRevenue: true,
    tooltip: 'Total MRR of users who have triggered a "High Churn Risk" signal in the last 7 days.'
  },
  { 
    label: 'Time to Value', 
    value: '14m', 
    change: '-2m', 
    trend: 'up',
    tooltip: 'Average time between signup and the first key activation event.'
  },
  { 
    label: 'High Risk Users', 
    value: '12', 
    change: '+2', 
    trend: 'down',
    tooltip: 'Users who have been inactive for >14 days or abandoned a key feature.'
  },
];