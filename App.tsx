import React, { useState } from 'react';
import { MemoryRouter, Routes, Route, Link, useLocation, Navigate } from 'react-router-dom';
import { LayoutDashboard, Users, Zap, Lightbulb, Settings, LogOut, Menu, X, Search, Bell, Calendar, ChevronDown, Plus, FileText, Mail, UserPlus } from 'lucide-react';
import Dashboard from './views/Dashboard';
import ActivationSetup from './views/ActivationSetup';
import ChurnRisk from './views/ChurnRisk';
import InsightsFeed from './views/InsightsFeed';
import UserProfile from './views/UserProfile';
import LandingPage from './views/LandingPage';
import SignIn from './views/SignIn';
import ThreeBackground from './components/ThreeBackground';
import { motion, AnimatePresence } from 'framer-motion';
import { AppProvider, useApp } from './context/AppContext';
import { Toast, Modal, Button } from './components/ui';

const SidebarItem = ({ to, icon: Icon, label, active }: { to: string, icon: any, label: string, active: boolean }) => (
  <Link to={to} className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${active ? 'bg-brand-600 text-white shadow-lg shadow-brand-900/20' : 'text-slate-400 hover:text-white hover:bg-dark-800'}`}>
    <Icon size={20} />
    <span className="font-medium">{label}</span>
  </Link>
);

const TopBar = () => {
    const { searchQuery, setSearchQuery, dateRange, setDateRange, addNotification } = useApp();
    const [isDateMenuOpen, setIsDateMenuOpen] = useState(false);
    const [isActionMenuOpen, setIsActionMenuOpen] = useState(false);

    // Quick Action Modals State
    const [activeModal, setActiveModal] = useState<string | null>(null);

    const dateOptions = ['Last 7 Days', 'Last 30 Days', 'Last 90 Days', 'Year to Date'];
    const quickActions = [
        { label: 'Invite User', icon: UserPlus, action: () => setActiveModal('invite') },
        { label: 'Log Event', icon: FileText, action: () => setActiveModal('event') },
        { label: 'New Campaign', icon: Mail, action: () => setActiveModal('campaign') },
    ];

    const handleQuickAction = (actionId: string) => {
        addNotification('success', `Action "${actionId}" simulated successfully.`);
        setActiveModal(null);
    };

    return (
        <>
            <header className="sticky top-0 z-20 bg-dark-900/80 backdrop-blur-md border-b border-dark-700 px-8 py-4 flex items-center justify-between">
                {/* Search */}
                <div className="flex items-center bg-dark-800 border border-dark-700 rounded-lg px-3 py-2 w-64 focus-within:border-brand-500/50 focus-within:ring-1 focus-within:ring-brand-500/50 transition-all">
                    <Search size={16} className="text-slate-500 mr-2" />
                    <input 
                        type="text" 
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search users, events..." 
                        className="bg-transparent border-none focus:outline-none text-sm text-slate-200 w-full placeholder:text-slate-600"
                    />
                </div>

                {/* Right Actions */}
                <div className="flex items-center gap-4">
                    {/* Quick Actions */}
                    <div className="relative">
                        <button 
                            onClick={() => setIsActionMenuOpen(!isActionMenuOpen)}
                            className="flex items-center gap-2 px-3 py-2 bg-brand-600 hover:bg-brand-500 text-white rounded-lg text-sm font-medium shadow-lg shadow-brand-900/20 transition-all"
                        >
                            <Plus size={16} />
                            <span className="hidden md:inline">Quick Action</span>
                        </button>
                        <AnimatePresence>
                            {isActionMenuOpen && (
                                <>
                                    <div className="fixed inset-0 z-30" onClick={() => setIsActionMenuOpen(false)}></div>
                                    <motion.div 
                                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                        className="absolute right-0 top-full mt-2 w-48 bg-dark-800 border border-dark-700 rounded-xl shadow-xl z-40 overflow-hidden"
                                    >
                                        {quickActions.map((action, i) => (
                                            <button 
                                                key={i} 
                                                onClick={() => { action.action(); setIsActionMenuOpen(false); }}
                                                className="w-full flex items-center gap-3 px-4 py-3 text-sm text-slate-300 hover:bg-dark-700 hover:text-white transition-colors text-left"
                                            >
                                                <action.icon size={16} />
                                                {action.label}
                                            </button>
                                        ))}
                                    </motion.div>
                                </>
                            )}
                        </AnimatePresence>
                    </div>

                    <div className="h-6 w-px bg-dark-700 hidden md:block"></div>

                    {/* Date Picker */}
                    <div className="relative hidden md:block">
                        <button 
                            onClick={() => setIsDateMenuOpen(!isDateMenuOpen)}
                            className="flex items-center gap-2 px-3 py-2 bg-dark-800 hover:bg-dark-700 border border-dark-700 rounded-lg text-sm text-slate-300 transition-colors"
                        >
                            <Calendar size={16} className="text-slate-400" />
                            <span>{dateRange}</span>
                            <ChevronDown size={14} className="text-slate-500" />
                        </button>
                        <AnimatePresence>
                            {isDateMenuOpen && (
                                <>
                                    <div className="fixed inset-0 z-30" onClick={() => setIsDateMenuOpen(false)}></div>
                                    <motion.div 
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: 10 }}
                                        className="absolute right-0 top-full mt-2 w-40 bg-dark-800 border border-dark-700 rounded-xl shadow-xl z-40 overflow-hidden"
                                    >
                                        {dateOptions.map((opt) => (
                                            <button 
                                                key={opt}
                                                onClick={() => { setDateRange(opt); setIsDateMenuOpen(false); }}
                                                className={`w-full px-4 py-2 text-sm text-left hover:bg-dark-700 transition-colors ${dateRange === opt ? 'text-brand-400 font-medium' : 'text-slate-400'}`}
                                            >
                                                {opt}
                                            </button>
                                        ))}
                                    </motion.div>
                                </>
                            )}
                        </AnimatePresence>
                    </div>

                    {/* Notifications */}
                    <button className="relative p-2 text-slate-400 hover:text-white transition-colors" onClick={() => addNotification('info', 'No new notifications right now.')}>
                        <Bell size={20} />
                        <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-dark-900"></span>
                    </button>
                </div>
            </header>

            {/* Quick Action Mock Modals */}
            <Modal isOpen={activeModal === 'invite'} onClose={() => setActiveModal(null)} title="Invite User">
                <div className="space-y-4">
                    <p className="text-slate-300 text-sm">Send an email invitation to a new team member.</p>
                    <input type="email" placeholder="colleague@company.com" className="w-full bg-dark-900 border border-dark-600 rounded-lg p-2 text-white" />
                    <div className="flex justify-end gap-2">
                        <Button variant="secondary" onClick={() => setActiveModal(null)}>Cancel</Button>
                        <Button onClick={() => handleQuickAction('Invite Sent')}>Send Invite</Button>
                    </div>
                </div>
            </Modal>
            <Modal isOpen={activeModal === 'event'} onClose={() => setActiveModal(null)} title="Log Manual Event">
                 <div className="space-y-4">
                    <p className="text-slate-300 text-sm">Manually record an offline activation event.</p>
                    <input type="text" placeholder="Event Name (e.g. Signed Contract)" className="w-full bg-dark-900 border border-dark-600 rounded-lg p-2 text-white" />
                    <div className="flex justify-end gap-2">
                        <Button variant="secondary" onClick={() => setActiveModal(null)}>Cancel</Button>
                        <Button onClick={() => handleQuickAction('Event Logged')}>Record Event</Button>
                    </div>
                </div>
            </Modal>
             <Modal isOpen={activeModal === 'campaign'} onClose={() => setActiveModal(null)} title="Start Campaign">
                 <div className="space-y-4">
                    <p className="text-slate-300 text-sm">Trigger a re-engagement email sequence.</p>
                    <select className="w-full bg-dark-900 border border-dark-600 rounded-lg p-2 text-white">
                        <option>Churn Risk Re-engagement</option>
                        <option>Feature Announcement</option>
                        <option>Onboarding Nudge</option>
                    </select>
                    <div className="flex justify-end gap-2">
                        <Button variant="secondary" onClick={() => setActiveModal(null)}>Cancel</Button>
                        <Button onClick={() => handleQuickAction('Campaign Started')}>Launch</Button>
                    </div>
                </div>
            </Modal>
        </>
    );
};

const ProtectedLayout = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { userProfile, notifications, removeNotification, logout } = useApp();

  const navItems = [
    { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/risk', label: 'Churn Risk', icon: Users },
    { path: '/insights', label: 'Insights', icon: Lightbulb },
    { path: '/setup', label: 'Activation Setup', icon: Zap },
  ];

  return (
    <div className="min-h-screen flex bg-transparent text-slate-100 font-sans selection:bg-brand-500/30">
      
      {/* Mobile Menu Button */}
      <button 
        className="lg:hidden fixed top-4 right-4 z-50 p-2 bg-dark-800 rounded-md border border-dark-700 shadow-lg"
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
      >
        {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar */}
      <aside className={`
        fixed lg:static inset-y-0 left-0 z-40 w-64 bg-dark-900/95 backdrop-blur-xl border-r border-dark-700 flex flex-col
        transform transition-transform duration-300 lg:transform-none
        ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="p-6 border-b border-dark-700">
          <div className="flex items-center gap-2 text-brand-500">
            <Zap size={28} fill="currentColor" />
            <span className="text-xl font-bold text-white tracking-tight">ActivateIQ</span>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {navItems.map(item => (
            <SidebarItem 
              key={item.path} 
              to={item.path} 
              icon={item.icon} 
              label={item.label} 
              active={location.pathname === item.path} 
            />
          ))}
        </nav>

        <div className="p-4 border-t border-dark-700 space-y-2">
            <SidebarItem 
                to="/profile" 
                icon={Settings} 
                label="Settings" 
                active={location.pathname === '/profile'} 
            />
            <button 
                onClick={logout}
                className="flex w-full items-center gap-3 px-4 py-3 rounded-lg text-slate-400 hover:text-red-400 hover:bg-dark-800 transition-colors"
            >
                <LogOut size={20} />
                <span className="font-medium">Sign Out</span>
            </button>
            
            {/* User Profile Mini-Link */}
            <Link to="/profile" className="flex items-center gap-3 px-4 py-3 mt-4 bg-dark-800 rounded-xl hover:bg-dark-700 transition-colors border border-dark-700">
                <div className="w-8 h-8 rounded-full bg-brand-500 flex items-center justify-center text-white text-xs font-bold overflow-hidden">
                    {userProfile.avatarUrl ? (
                         <img src={userProfile.avatarUrl} alt="Avatar" className="w-full h-full object-cover" />
                    ) : (
                        userProfile.name.charAt(0)
                    )}
                </div>
                <div className="flex-1 overflow-hidden">
                    <div className="text-sm font-medium text-white truncate">{userProfile.name}</div>
                    <div className="text-xs text-slate-400 truncate">{userProfile.subscription.plan}</div>
                </div>
            </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto relative z-10 h-screen flex flex-col">
        <TopBar />
        <div className="flex-1 max-w-7xl mx-auto w-full p-4 md:p-8 lg:p-10 pb-20 relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
      
      {/* Mobile Overlay */}
      {mobileMenuOpen && (
        <div 
            className="fixed inset-0 bg-black/50 z-30 lg:hidden"
            onClick={() => setMobileMenuOpen(false)}
        />
      )}
    </div>
  );
};

const AppContent: React.FC = () => {
    const { isAuthenticated, notifications, removeNotification } = useApp();

    return (
        <div className="min-h-screen bg-transparent text-slate-100 font-sans selection:bg-brand-500/30">
            <ThreeBackground />
            
            <Routes>
                {/* Public Routes */}
                <Route path="/" element={!isAuthenticated ? <LandingPage /> : <Navigate to="/dashboard" />} />
                <Route path="/login" element={!isAuthenticated ? <SignIn /> : <Navigate to="/dashboard" />} />

                {/* Protected Routes */}
                <Route path="/dashboard" element={isAuthenticated ? <ProtectedLayout><Dashboard /></ProtectedLayout> : <Navigate to="/login" />} />
                <Route path="/risk" element={isAuthenticated ? <ProtectedLayout><ChurnRisk /></ProtectedLayout> : <Navigate to="/login" />} />
                <Route path="/insights" element={isAuthenticated ? <ProtectedLayout><InsightsFeed /></ProtectedLayout> : <Navigate to="/login" />} />
                <Route path="/setup" element={isAuthenticated ? <ProtectedLayout><ActivationSetup /></ProtectedLayout> : <Navigate to="/login" />} />
                <Route path="/profile" element={isAuthenticated ? <ProtectedLayout><UserProfile /></ProtectedLayout> : <Navigate to="/login" />} />
                
                {/* Fallback */}
                <Route path="*" element={<Navigate to="/" />} />
            </Routes>

            {/* Global Toasts */}
             <div className="fixed bottom-8 right-8 z-50 flex flex-col gap-2 pointer-events-none">
                <AnimatePresence>
                    {notifications.map(n => (
                        <Toast key={n.id} id={n.id} type={n.type} message={n.message} onClose={removeNotification} />
                    ))}
                </AnimatePresence>
            </div>
        </div>
    );
}

const App: React.FC = () => {
  return (
    <AppProvider>
        <MemoryRouter>
            <AppContent />
        </MemoryRouter>
    </AppProvider>
  );
};

export default App;