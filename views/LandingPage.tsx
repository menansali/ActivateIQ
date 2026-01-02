import React from 'react';
import { Button, Card, Badge } from '../components/ui';
import { Zap, TrendingUp, Users, ArrowRight, Shield, Check } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      {/* Navbar */}
      <nav className="relative z-10 px-6 py-6 flex justify-between items-center max-w-7xl mx-auto w-full">
        <div className="flex items-center gap-2 text-brand-500">
            <Zap size={28} fill="currentColor" />
            <span className="text-xl font-bold text-white tracking-tight">ActivateIQ</span>
        </div>
        <div className="flex items-center gap-4">
            <button 
                onClick={() => navigate('/login')}
                className="text-slate-300 hover:text-white font-medium transition-colors"
            >
                Login
            </button>
            <Button onClick={() => navigate('/login')} className="hidden sm:flex">
                Get Started
            </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="flex-grow flex flex-col items-center justify-center text-center px-4 relative z-10 py-20">
        <Badge color="blue">
            <span className="flex items-center gap-1">New: Exit Intent Analytics <ArrowRight size={12}/></span>
        </Badge>
        
        <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight mt-8 mb-6 max-w-4xl leading-tight">
            Stop Churn Before <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-emerald-400">It Happens.</span>
        </h1>
        
        <p className="text-lg md:text-xl text-slate-400 max-w-2xl mb-10 leading-relaxed">
            The first activation-focused analytics platform for indie SaaS. 
            Track user "Magic Moments" and get prescriptive fixes to save revenue.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md mx-auto">
            <Button onClick={() => navigate('/login')} className="justify-center py-4 text-lg shadow-brand-500/25">
                Start for Free <ArrowRight size={20} />
            </Button>
            <Button variant="secondary" className="justify-center py-4 text-lg">
                View Live Demo
            </Button>
        </div>

        <div className="mt-12 flex items-center gap-8 text-slate-500 text-sm font-medium">
            <span className="flex items-center gap-2"><Check size={16} className="text-emerald-500"/> No credit card required</span>
            <span className="flex items-center gap-2"><Check size={16} className="text-emerald-500"/> 5-minute setup</span>
        </div>
      </main>

      {/* Features Grid */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 py-20 w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="hover:-translate-y-1 transition-transform duration-300">
                <div className="p-3 bg-brand-900/30 w-fit rounded-lg text-brand-400 mb-4">
                    <TrendingUp size={24} />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Activation Modeling</h3>
                <p className="text-slate-400">Define exactly what "Activated" means for your product and track who gets there.</p>
            </Card>
            <Card className="hover:-translate-y-1 transition-transform duration-300">
                <div className="p-3 bg-rose-900/30 w-fit rounded-lg text-rose-400 mb-4">
                    <Shield size={24} />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Churn Prediction</h3>
                <p className="text-slate-400">Identify at-risk accounts based on inactivity and feature usage decay patterns.</p>
            </Card>
            <Card className="hover:-translate-y-1 transition-transform duration-300">
                <div className="p-3 bg-amber-900/30 w-fit rounded-lg text-amber-400 mb-4">
                    <Users size={24} />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Prescriptive Insights</h3>
                <p className="text-slate-400">Don't just see data. Get generated action plans (emails, code) to fix retention.</p>
            </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-dark-700 py-8 text-center text-slate-600 text-sm">
        <p>&copy; {new Date().getFullYear()} ActivateIQ. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default LandingPage;