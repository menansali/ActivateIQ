import React, { useState } from 'react';
import { Card, Button, Badge, Modal } from '../components/ui';
import { Lightbulb, AlertOctagon, TrendingUp, CheckCircle2, Copy, Terminal, Mail } from 'lucide-react';
import { ActionPlaybook } from '../types';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';

const InsightsFeed: React.FC = () => {
  const { insights, resolveInsight, addNotification } = useApp();
  const [selectedPlaybook, setSelectedPlaybook] = useState<ActionPlaybook | null>(null);
  const [activeInsightId, setActiveInsightId] = useState<string | null>(null);

  const handleCopy = () => {
    navigator.clipboard.writeText(selectedPlaybook?.content || "");
    addNotification('success', 'Playbook content copied to clipboard.');
  };

  const handleDeploy = () => {
     if (activeInsightId) {
        resolveInsight(activeInsightId);
        setSelectedPlaybook(null);
        setActiveInsightId(null);
     }
  };

  const openPlaybook = (insightId: string, playbook?: ActionPlaybook) => {
    if (playbook) {
        setSelectedPlaybook(playbook);
        setActiveInsightId(insightId);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white tracking-tight">Insights Feed</h1>
        <p className="text-slate-400 mt-1">AI-driven patterns detected in your user behavior.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        <AnimatePresence>
        {insights.map((insight) => {
            const isRisk = insight.type === 'risk';
            const isOpp = insight.type === 'opportunity';
            const Icon = isRisk ? AlertOctagon : isOpp ? TrendingUp : Lightbulb;
            const colorClass = isRisk ? 'text-red-400' : isOpp ? 'text-blue-400' : 'text-amber-400';
            const badgeColor = isRisk ? 'red' : isOpp ? 'blue' : 'yellow';

            return (
                <motion.div
                    key={insight.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9, height: 0 }}
                    layout
                    className="h-full"
                >
                    <Card className="flex flex-col h-full border-t-4 border-t-transparent hover:border-t-brand-500 transition-all">
                        <div className="flex justify-between items-start mb-4">
                            <div className={`p-2 rounded-lg bg-dark-900 ${colorClass}`}>
                                <Icon size={24} />
                            </div>
                            <Badge color={badgeColor}>{insight.impact} Impact</Badge>
                        </div>
                        
                        <h3 className="text-xl font-semibold text-white mb-2">{insight.title}</h3>
                        <p className="text-slate-400 mb-6 flex-grow">{insight.description}</p>
                        
                        <div className="bg-dark-900/50 p-4 rounded-lg border border-dark-600">
                            <h4 className="text-xs text-slate-500 uppercase font-bold tracking-wider mb-2">Recommended Action</h4>
                            <p className="text-sm text-slate-200 mb-3">{insight.action}</p>
                            <Button 
                            variant="secondary" 
                            className="w-full justify-center text-sm"
                            onClick={() => openPlaybook(insight.id, insight.playbook)}
                            disabled={!insight.playbook}
                            >
                                <CheckCircle2 size={16} /> Implement Fix
                            </Button>
                        </div>
                    </Card>
                </motion.div>
            );
        })}
        </AnimatePresence>

        {/* Upsell / Placeholder Card */}
        <Card className="flex flex-col items-center justify-center text-center border-dashed border-dark-600 bg-transparent">
            <div className="p-4 bg-brand-900/20 rounded-full mb-4">
                <Lightbulb size={32} className="text-brand-500" />
            </div>
            <h3 className="text-lg font-medium text-white">Analyzing data...</h3>
            <p className="text-slate-400 text-sm mt-2 max-w-xs">
                We need ~48h more data to generate the next batch of behavioral correlations.
            </p>
        </Card>
      </div>

      {/* Playbook Modal */}
      <Modal 
        isOpen={!!selectedPlaybook} 
        onClose={() => setSelectedPlaybook(null)}
        title={selectedPlaybook?.title || 'Action Playbook'}
      >
        <div className="space-y-4">
          <div className="flex items-center gap-2 p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-lg">
             <div className="text-emerald-400 font-bold text-lg">{selectedPlaybook?.estimatedRecovery}</div>
             <div className="text-emerald-200 text-sm">Estimated Revenue Recovery</div>
          </div>

          <p className="text-slate-300 text-sm">
            Use the template below to address this specific issue. 
            {selectedPlaybook?.type === 'email' ? ' Customize the fields before sending.' : ' Copy into your codebase.'}
          </p>

          <div className="relative">
            <div className="absolute top-2 right-2">
              <button onClick={handleCopy} className="p-1 hover:bg-white/10 rounded text-slate-400 hover:text-white transition-colors">
                <Copy size={16} />
              </button>
            </div>
            <pre className="w-full h-64 p-4 bg-dark-900 rounded-lg border border-dark-700 text-sm text-slate-300 font-mono overflow-auto whitespace-pre-wrap">
              {selectedPlaybook?.content}
            </pre>
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <Button variant="secondary" onClick={() => setSelectedPlaybook(null)}>Cancel</Button>
            <Button variant="primary" onClick={handleDeploy}>
                {selectedPlaybook?.type === 'email' ? <Mail size={16}/> : <Terminal size={16}/>}
                {selectedPlaybook?.type === 'email' ? 'Open Email Client' : 'Mark as Deployed'}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default InsightsFeed;