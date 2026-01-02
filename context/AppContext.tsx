import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Metric, Insight } from '../types';
import { MOCK_USERS, MOCK_INSIGHTS, DASHBOARD_METRICS } from '../constants';

interface Notification {
  id: string;
  type: 'success' | 'error' | 'info';
  message: string;
}

interface AppContextType {
  // Auth State
  isAuthenticated: boolean;
  login: (email: string) => void;
  logout: () => void;

  // User State
  userProfile: any;
  updateUserProfile: (data: any) => void;

  // Global Controls
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  dateRange: string;
  setDateRange: (range: string) => void;

  // Data State
  metrics: Metric[];
  users: User[];
  insights: Insight[];

  // Actions
  resolveInsight: (id: string) => void;
  sendEmail: (userId: string) => void;
  exportUsers: () => void;
  
  // Notifications
  notifications: Notification[];
  addNotification: (type: 'success' | 'error' | 'info', message: string) => void;
  removeNotification: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // --- Auth State ---
  // In a real app, check localStorage or a session cookie here
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // --- User State ---
  const [userProfile, setUserProfile] = useState({
    name: 'Founder One',
    email: 'founder@activatiq.io',
    role: 'Owner',
    location: 'San Francisco, CA',
    website: 'activatiq.io',
    bio: 'Building the next generation of SaaS tools.',
    avatarUrl: null as string | null,
    subscription: {
      plan: 'Pro Plan',
      status: 'Active',
      amount: '$79/month',
      nextBilling: 'Nov 12, 2023'
    }
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [dateRange, setDateRange] = useState('Last 30 Days');
  
  const [metrics, setMetrics] = useState<Metric[]>(DASHBOARD_METRICS);
  const [users, setUsers] = useState<User[]>(MOCK_USERS);
  const [insights, setInsights] = useState<Insight[]>(MOCK_INSIGHTS);
  const [notifications, setNotifications] = useState<Notification[]>([]);

  // --- Effects ---

  // Simulate Date Range affecting Metrics
  useEffect(() => {
    // Determine multiplier based on date range
    let multiplier = 1;
    if (dateRange === 'Last 7 Days') multiplier = 0.25;
    if (dateRange === 'Last 90 Days') multiplier = 3;
    if (dateRange === 'Year to Date') multiplier = 10;

    const newMetrics = DASHBOARD_METRICS.map(m => {
        // Parse value (remove signs)
        const numVal = parseFloat(m.value.replace(/[^0-9.]/g, ''));
        const isPercent = m.value.includes('%');
        const isCurrency = m.value.includes('$');
        const isTime = m.value.includes('m');

        let newVal = numVal;
        
        // Randomize slightly for "real feel"
        const variance = 0.9 + Math.random() * 0.2; 
        
        if (!isPercent && !isTime) {
            newVal = Math.round(numVal * multiplier * variance);
        } else if (isPercent) {
            newVal = Math.min(99, Math.round(numVal * variance * 10) / 10);
        }

        let formattedValue = newVal.toString();
        if (isCurrency) formattedValue = `$${newVal.toLocaleString()}`;
        if (isPercent) formattedValue = `${newVal}%`;
        if (isTime) formattedValue = `${Math.round(newVal)}m`;

        return { ...m, value: formattedValue };
    });

    setMetrics(newMetrics);
  }, [dateRange]);

  // --- Actions ---

  const login = (email: string) => {
    setIsAuthenticated(true);
    setUserProfile(prev => ({ ...prev, email }));
    addNotification('success', `Welcome back, ${email.split('@')[0]}!`);
  };

  const logout = () => {
    setIsAuthenticated(false);
    addNotification('info', 'You have been logged out.');
  };

  const updateUserProfile = (data: any) => {
    setUserProfile(data);
    addNotification('success', 'Profile updated successfully.');
  };

  const resolveInsight = (id: string) => {
    setInsights(prev => prev.filter(i => i.id !== id));
    addNotification('success', 'Insight marked as resolved.');
  };

  const sendEmail = (userId: string) => {
    addNotification('info', `Email campaign triggered for User ID: ${userId}`);
  };

  const exportUsers = () => {
    const headers = ['ID', 'Name', 'Email', 'Signup Date', 'Status', 'Risk Level'].join(',');
    const rows = users.map(u => 
        [u.id, u.name, u.email, u.signupDate, u.status, u.churnRisk].join(',')
    ).join('\n');
    const csvContent = `data:text/csv;charset=utf-8,${headers}\n${rows}`;
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "churn_risk_users.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    addNotification('success', 'User list exported to CSV.');
  };

  const addNotification = (type: 'success' | 'error' | 'info', message: string) => {
    const id = Math.random().toString(36).substr(2, 9);
    setNotifications(prev => [...prev, { id, type, message }]);
    setTimeout(() => {
        removeNotification(id);
    }, 4000);
  };

  const removeNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  return (
    <AppContext.Provider value={{
      isAuthenticated,
      login,
      logout,
      userProfile,
      updateUserProfile,
      searchQuery,
      setSearchQuery,
      dateRange,
      setDateRange,
      metrics,
      users,
      insights,
      resolveInsight,
      sendEmail,
      exportUsers,
      notifications,
      addNotification,
      removeNotification
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};