import React from 'react';
import { Card, Badge, Button } from '../components/ui';
import { AlertCircle, Mail, MoreHorizontal, Download } from 'lucide-react';
import { useApp } from '../context/AppContext';

const ChurnRisk: React.FC = () => {
  const { users, searchQuery, sendEmail, exportUsers } = useApp();

  // Filter and sort users
  const filteredUsers = users.filter(user => 
    user.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    user.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const sortedUsers = [...filteredUsers].sort((a, b) => 
    (a.churnRisk === 'High' ? -1 : 1)
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
            <h1 className="text-3xl font-bold text-white tracking-tight">Churn Risk Detection</h1>
            <p className="text-slate-400 mt-1">Users signaling disengagement or incomplete activation.</p>
        </div>
        <div className="flex gap-2">
            <Button variant="secondary" className="text-sm" onClick={exportUsers}>
                <Download size={16} /> Export List
            </Button>
        </div>
      </div>

      <Card className="overflow-hidden p-0">
        <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-400">
                <thead className="bg-dark-900 text-slate-200 uppercase font-semibold tracking-wider text-xs">
                    <tr>
                        <th className="px-6 py-4">User</th>
                        <th className="px-6 py-4">Risk Level</th>
                        <th className="px-6 py-4">Activation Score</th>
                        <th className="px-6 py-4">Last Active</th>
                        <th className="px-6 py-4">Actions</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-dark-700">
                    {sortedUsers.length > 0 ? sortedUsers.map((user) => (
                        <tr key={user.id} className="hover:bg-dark-700/50 transition-colors">
                            <td className="px-6 py-4">
                                <div className="font-medium text-white">{user.name}</div>
                                <div className="text-xs">{user.email}</div>
                            </td>
                            <td className="px-6 py-4">
                                <Badge color={user.churnRisk === 'High' ? 'red' : user.churnRisk === 'Medium' ? 'yellow' : 'green'}>
                                    {user.churnRisk}
                                </Badge>
                            </td>
                            <td className="px-6 py-4">
                                <div className="flex items-center gap-2">
                                    <div className="w-16 h-2 bg-dark-600 rounded-full overflow-hidden">
                                        <div 
                                            className={`h-full ${user.activationScore > 70 ? 'bg-emerald-500' : user.activationScore > 30 ? 'bg-amber-500' : 'bg-red-500'}`} 
                                            style={{ width: `${user.activationScore}%` }}
                                        />
                                    </div>
                                    <span className="text-xs font-mono">{user.activationScore}%</span>
                                </div>
                            </td>
                            <td className="px-6 py-4">
                                {user.lastActive}
                            </td>
                            <td className="px-6 py-4">
                                <div className="flex items-center gap-2">
                                    <button 
                                        className="p-2 hover:bg-brand-600/20 text-brand-400 rounded-md transition-colors" 
                                        title="Send Email"
                                        onClick={() => sendEmail(user.id)}
                                    >
                                        <Mail size={16} />
                                    </button>
                                    <button className="p-2 hover:bg-dark-600 text-slate-400 rounded-md transition-colors">
                                        <MoreHorizontal size={16} />
                                    </button>
                                </div>
                            </td>
                        </tr>
                    )) : (
                        <tr>
                            <td colSpan={5} className="px-6 py-8 text-center text-slate-500">
                                No users found matching "{searchQuery}"
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
      </Card>
    </div>
  );
};

export default ChurnRisk;