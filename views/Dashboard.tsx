import React from 'react';
import { Card, Badge, InfoTooltip } from '../components/ui';
import { FUNNEL_DATA } from '../constants';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';
import { ArrowUpRight, ArrowDownRight, Activity, Users, Clock, AlertTriangle, DollarSign } from 'lucide-react';
import { useApp } from '../context/AppContext';

const Dashboard: React.FC = () => {
  const { metrics, dateRange } = useApp();
  // Chart Colors
  const activeColor = "#3b82f6";
  const dropoffColor = "#ef4444";

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Dashboard</h1>
          <p className="text-slate-400 mt-1">Real-time activation overview for <strong>{dateRange}</strong>.</p>
        </div>
      </div>

      {/* Top Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((metric, idx) => {
           const Icon = metric.isRevenue ? DollarSign : idx === 0 ? Activity : idx === 2 ? Clock : AlertTriangle;
           
           // Special styling for Revenue at Risk (The differentiator)
           const isRevenueRisk = metric.isRevenue;
           const cardBorder = isRevenueRisk ? 'border-red-500/30' : '';
           const iconBg = isRevenueRisk ? 'bg-red-500/10 text-red-500' : 'bg-brand-900/30 text-brand-400';

           return (
            <Card key={idx} className={`relative overflow-hidden ${cardBorder}`}>
                <div className="flex justify-between items-start">
                    <div className={`p-2 rounded-lg ${iconBg}`}>
                        <Icon size={20} />
                    </div>
                    <Badge color={metric.trend === 'up' ? 'green' : 'red'}>
                        <span className="flex items-center gap-1">
                            {metric.change}
                            {metric.trend === 'up' ? <ArrowUpRight size={12}/> : <ArrowDownRight size={12}/>}
                        </span>
                    </Badge>
                </div>
                <div className="mt-4">
                    <div className="flex items-center">
                        <h4 className="text-slate-400 text-sm font-medium">{metric.label}</h4>
                        {metric.tooltip && <InfoTooltip content={metric.tooltip} />}
                    </div>
                    <p className={`text-2xl font-bold mt-1 ${isRevenueRisk ? 'text-white' : 'text-white'}`}>
                        {metric.value}
                    </p>
                    {isRevenueRisk && <p className="text-xs text-red-400 mt-1 font-medium">Potential lost MRR</p>}
                </div>
            </Card>
           )
        })}
      </div>

      {/* Main Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Activation Funnel */}
        <Card title="Activation Funnel" className="lg:col-span-2 min-h-[400px]">
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={FUNNEL_DATA} layout="vertical" margin={{ left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" horizontal={false} />
                <XAxis type="number" stroke="#94a3b8" />
                <YAxis dataKey="name" type="category" width={120} stroke="#f8fafc" fontSize={12} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#fff' }}
                  cursor={{fill: '#334155', opacity: 0.4}}
                />
                <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                    {FUNNEL_DATA.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={index === FUNNEL_DATA.length - 1 ? '#10b981' : activeColor} opacity={0.8} />
                    ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 p-4 bg-brand-900/20 border border-brand-500/20 rounded-lg flex items-center gap-3">
             <div className="text-brand-400"><Activity size={18} /></div>
             <p className="text-sm text-brand-100">
               <strong>Insight:</strong> Biggest drop-off (46%) happens between "Created Workspace" and "Invited Teammate".
             </p>
          </div>
        </Card>

        {/* Retention Trend (Mocked as area chart) */}
        <Card title="Retention Trend (Week 1)" className="min-h-[400px]">
            <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={[
                        {day: 'M', val: 90}, {day: 'T', val: 82}, {day: 'W', val: 75}, 
                        {day: 'T', val: 72}, {day: 'F', val: 68}, {day: 'S', val: 65}, {day: 'S', val: 64}
                    ]}>
                        <defs>
                            <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                        <XAxis dataKey="day" stroke="#94a3b8" />
                        <YAxis stroke="#94a3b8" />
                        <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#fff' }} />
                        <Area type="monotone" dataKey="val" stroke="#3b82f6" fillOpacity={1} fill="url(#colorVal)" />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
            <p className="text-xs text-slate-500 mt-2 text-center">Percentage of users retained after signup day</p>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;