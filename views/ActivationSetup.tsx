import React, { useState } from 'react';
import { Card, Button } from '../components/ui';
import { Target, Clock, CheckCircle, ArrowRight, Zap } from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const ActivationSetup: React.FC = () => {
  const [step, setStep] = useState(1);
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);
  const navigate = useNavigate();

  const templates = [
    { id: 'b2b', name: 'B2B SaaS', desc: 'Team invites, workspace creation, data export' },
    { id: 'dev', name: 'Dev Tool', desc: 'API key generation, first request, docs view' },
    { id: 'content', name: 'Content Platform', desc: 'Post creation, profile publish, share' },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8 py-8">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold text-white">Define Your Activation</h1>
        <p className="text-slate-400">Users who don't activate within the first few days are 4x more likely to churn.</p>
      </div>

      {/* Progress Steps */}
      <div className="flex justify-center items-center gap-4 text-sm font-medium">
        <div className={`flex items-center gap-2 ${step >= 1 ? 'text-brand-400' : 'text-slate-600'}`}>
            <span className="w-6 h-6 rounded-full border border-current flex items-center justify-center">1</span> Type
        </div>
        <div className="w-12 h-px bg-dark-700"></div>
        <div className={`flex items-center gap-2 ${step >= 2 ? 'text-brand-400' : 'text-slate-600'}`}>
            <span className="w-6 h-6 rounded-full border border-current flex items-center justify-center">2</span> Events
        </div>
        <div className="w-12 h-px bg-dark-700"></div>
        <div className={`flex items-center gap-2 ${step >= 3 ? 'text-brand-400' : 'text-slate-600'}`}>
            <span className="w-6 h-6 rounded-full border border-current flex items-center justify-center">3</span> Window
        </div>
      </div>

      <Card className="min-h-[400px] flex flex-col">
        {step === 1 && (
            <motion.div initial={{opacity:0, x: 20}} animate={{opacity:1, x:0}} className="space-y-6 flex-grow">
                <h2 className="text-xl font-semibold text-white">Select a Product Template</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {templates.map(t => (
                        <div 
                            key={t.id}
                            onClick={() => setSelectedTemplate(t.id)}
                            className={`p-6 rounded-xl border-2 cursor-pointer transition-all ${selectedTemplate === t.id ? 'border-brand-500 bg-brand-900/10' : 'border-dark-600 hover:border-dark-500 bg-dark-800'}`}
                        >
                            <Zap className={`mb-4 ${selectedTemplate === t.id ? 'text-brand-400' : 'text-slate-500'}`} />
                            <h3 className="text-white font-bold mb-2">{t.name}</h3>
                            <p className="text-sm text-slate-400">{t.desc}</p>
                        </div>
                    ))}
                </div>
            </motion.div>
        )}

        {step === 2 && (
            <motion.div initial={{opacity:0, x: 20}} animate={{opacity:1, x:0}} className="space-y-6 flex-grow">
                <h2 className="text-xl font-semibold text-white">Define Key Events</h2>
                <p className="text-slate-400 text-sm">What must a user do to see value?</p>
                
                <div className="space-y-4">
                    {['Completed Onboarding', 'Invited Teammate', 'Used Core Feature'].map((ev, i) => (
                        <div key={i} className="flex items-center gap-3 p-4 bg-dark-900 rounded-lg border border-dark-600">
                            <Target className="text-brand-500" size={20} />
                            <input type="text" defaultValue={ev} className="bg-transparent text-white w-full focus:outline-none" />
                        </div>
                    ))}
                    <Button variant="secondary" className="text-xs">+ Add Event</Button>
                </div>
            </motion.div>
        )}

        {step === 3 && (
            <motion.div initial={{opacity:0, x: 20}} animate={{opacity:1, x:0}} className="space-y-6 flex-grow text-center flex flex-col items-center justify-center">
                <div className="p-4 bg-green-500/10 rounded-full mb-4">
                    <CheckCircle className="text-green-500" size={48} />
                </div>
                <h2 className="text-2xl font-bold text-white">Setup Complete</h2>
                <p className="text-slate-400 max-w-md">
                    We will now track these events and alert you when users drop off before completing them.
                </p>
            </motion.div>
        )}

        <div className="pt-8 mt-auto flex justify-between border-t border-dark-700">
            {step > 1 ? (
                <Button variant="secondary" onClick={() => setStep(s => s - 1)}>Back</Button>
            ) : <div></div>}
            
            {step < 3 ? (
                 <Button onClick={() => setStep(s => s + 1)} disabled={step === 1 && !selectedTemplate}>
                    Next Step <ArrowRight size={16} />
                 </Button>
            ) : (
                <Button variant="primary" onClick={() => navigate('/')}>Go to Dashboard</Button>
            )}
        </div>
      </Card>
    </div>
  );
};

export default ActivationSetup;