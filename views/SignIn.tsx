import React, { useState } from 'react';
import { Card, Button } from '../components/ui';
import { Zap, Mail, Lock, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';

const SignIn: React.FC = () => {
  const { login } = useApp();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API network delay
    setTimeout(() => {
        login(email);
        navigate('/dashboard');
    }, 800);
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative p-4">
      <div className="relative z-10 w-full max-w-md">
        <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-2 text-brand-500 mb-4">
                <Zap size={40} fill="currentColor" />
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">Welcome Back</h1>
            <p className="text-slate-400">Sign in to manage your activation metrics.</p>
        </div>

        <Card className="border-t-4 border-t-brand-500">
            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300">Email Address</label>
                    <div className="relative">
                        <Mail size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                        <input 
                            type="email" 
                            required
                            placeholder="founder@startup.io"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full bg-dark-900 border border-dark-700 rounded-lg py-2.5 pl-10 pr-4 text-white focus:outline-none focus:border-brand-500 transition-colors"
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300">Password</label>
                    <div className="relative">
                        <Lock size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                        <input 
                            type="password" 
                            required
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full bg-dark-900 border border-dark-700 rounded-lg py-2.5 pl-10 pr-4 text-white focus:outline-none focus:border-brand-500 transition-colors"
                        />
                    </div>
                </div>

                <Button 
                    type="submit" 
                    disabled={isLoading} 
                    className="w-full justify-center py-3"
                >
                    {isLoading ? 'Signing in...' : (
                        <>Sign In <ArrowRight size={18} /></>
                    )}
                </Button>

                <div className="text-center">
                    <button type="button" onClick={() => navigate('/')} className="text-sm text-slate-500 hover:text-brand-400 transition-colors">
                        ← Back to Home
                    </button>
                </div>
            </form>
        </Card>
        
        <p className="text-center mt-6 text-sm text-slate-500">
            Don't have an account? <span className="text-brand-400 cursor-pointer hover:underline">Request Access</span>
        </p>
      </div>
    </div>
  );
};

export default SignIn;