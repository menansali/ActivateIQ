import React, { useState, useRef } from 'react';
import { Card, Button, Badge } from '../components/ui';
import { User, Mail, Camera, Save, X, CreditCard, Shield, MapPin, Globe } from 'lucide-react';
import { useApp } from '../context/AppContext';

const UserProfile: React.FC = () => {
  const { userProfile, updateUserProfile } = useApp();
  const [isEditing, setIsEditing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Local state for editing form
  const [tempUser, setTempUser] = useState(userProfile);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setTempUser({ ...tempUser, avatarUrl: result });
        // If not in full edit mode, save image immediately for better UX
        if (!isEditing) {
            updateUserProfile({ ...userProfile, avatarUrl: result });
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    updateUserProfile(tempUser);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setTempUser(userProfile);
    setIsEditing(false);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white tracking-tight">User Profile</h1>
        <p className="text-slate-400 mt-1">Manage your account settings and subscription.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Avatar & Quick Stats */}
        <div className="space-y-6">
            <Card className="flex flex-col items-center text-center">
                <div className="relative group">
                    <div className="w-32 h-32 rounded-full overflow-hidden bg-dark-700 border-4 border-dark-600 mb-4 flex items-center justify-center">
                        {tempUser.avatarUrl ? (
                            <img src={tempUser.avatarUrl} alt="Profile" className="w-full h-full object-cover" />
                        ) : (
                            <User size={64} className="text-slate-500" />
                        )}
                    </div>
                    <button 
                        onClick={() => fileInputRef.current?.click()}
                        className="absolute bottom-4 right-0 p-2 bg-brand-600 rounded-full text-white shadow-lg hover:bg-brand-500 transition-colors"
                    >
                        <Camera size={16} />
                    </button>
                    <input 
                        type="file" 
                        ref={fileInputRef} 
                        className="hidden" 
                        accept="image/*"
                        onChange={handleImageUpload} 
                    />
                </div>
                
                <h2 className="text-xl font-bold text-white">{tempUser.name}</h2>
                <p className="text-slate-400 text-sm mb-4">{tempUser.role}</p>
                
                <div className="flex gap-2 mb-6">
                    <Badge color="blue">{tempUser.subscription.plan}</Badge>
                    <Badge color="green">{tempUser.subscription.status}</Badge>
                </div>

                <div className="w-full pt-6 border-t border-dark-700 flex justify-between text-sm">
                    <div className="text-center w-1/2 border-r border-dark-700">
                        <div className="font-bold text-white text-lg">12</div>
                        <div className="text-slate-500">Team Members</div>
                    </div>
                    <div className="text-center w-1/2">
                        <div className="font-bold text-white text-lg">89%</div>
                        <div className="text-slate-500">Activation Rate</div>
                    </div>
                </div>
            </Card>

            <Card title="Subscription">
                <div className="space-y-4">
                    <div className="flex items-center justify-between p-3 bg-dark-900/50 rounded-lg border border-dark-700">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-brand-900/20 text-brand-400 rounded-lg">
                                <CreditCard size={20} />
                            </div>
                            <div>
                                <div className="text-sm font-medium text-white">{tempUser.subscription.plan}</div>
                                <div className="text-xs text-slate-400">{tempUser.subscription.amount}</div>
                            </div>
                        </div>
                        <Button variant="secondary" className="text-xs py-1 px-2 h-auto">Upgrade</Button>
                    </div>
                    <div className="text-xs text-slate-500 flex justify-between">
                        <span>Next billing date:</span>
                        <span className="text-slate-300">{tempUser.subscription.nextBilling}</span>
                    </div>
                </div>
            </Card>
        </div>

        {/* Right Column: Edit Details */}
        <div className="lg:col-span-2">
            <Card title="Account Details" className="h-full">
                <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-400">Full Name</label>
                            <div className="relative">
                                <User size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                                <input 
                                    type="text" 
                                    disabled={!isEditing}
                                    value={tempUser.name}
                                    onChange={(e) => setTempUser({...tempUser, name: e.target.value})}
                                    className={`w-full bg-dark-900 border ${isEditing ? 'border-brand-500/50 focus:border-brand-500' : 'border-dark-700'} rounded-lg py-2 pl-10 pr-4 text-white focus:outline-none transition-colors`}
                                />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-400">Email Address</label>
                            <div className="relative">
                                <Mail size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                                <input 
                                    type="email" 
                                    disabled={!isEditing}
                                    value={tempUser.email}
                                    onChange={(e) => setTempUser({...tempUser, email: e.target.value})}
                                    className={`w-full bg-dark-900 border ${isEditing ? 'border-brand-500/50 focus:border-brand-500' : 'border-dark-700'} rounded-lg py-2 pl-10 pr-4 text-white focus:outline-none transition-colors`}
                                />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-400">Role</label>
                            <div className="relative">
                                <Shield size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                                <input 
                                    type="text" 
                                    disabled={!isEditing}
                                    value={tempUser.role}
                                    onChange={(e) => setTempUser({...tempUser, role: e.target.value})}
                                    className={`w-full bg-dark-900 border ${isEditing ? 'border-brand-500/50 focus:border-brand-500' : 'border-dark-700'} rounded-lg py-2 pl-10 pr-4 text-white focus:outline-none transition-colors`}
                                />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-400">Location</label>
                            <div className="relative">
                                <MapPin size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                                <input 
                                    type="text" 
                                    disabled={!isEditing}
                                    value={tempUser.location}
                                    onChange={(e) => setTempUser({...tempUser, location: e.target.value})}
                                    className={`w-full bg-dark-900 border ${isEditing ? 'border-brand-500/50 focus:border-brand-500' : 'border-dark-700'} rounded-lg py-2 pl-10 pr-4 text-white focus:outline-none transition-colors`}
                                />
                            </div>
                        </div>
                        <div className="space-y-2 md:col-span-2">
                            <label className="text-sm font-medium text-slate-400">Website</label>
                            <div className="relative">
                                <Globe size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                                <input 
                                    type="text" 
                                    disabled={!isEditing}
                                    value={tempUser.website}
                                    onChange={(e) => setTempUser({...tempUser, website: e.target.value})}
                                    className={`w-full bg-dark-900 border ${isEditing ? 'border-brand-500/50 focus:border-brand-500' : 'border-dark-700'} rounded-lg py-2 pl-10 pr-4 text-white focus:outline-none transition-colors`}
                                />
                            </div>
                        </div>
                         <div className="space-y-2 md:col-span-2">
                            <label className="text-sm font-medium text-slate-400">Bio</label>
                            <textarea 
                                disabled={!isEditing}
                                value={tempUser.bio}
                                onChange={(e) => setTempUser({...tempUser, bio: e.target.value})}
                                rows={4}
                                className={`w-full bg-dark-900 border ${isEditing ? 'border-brand-500/50 focus:border-brand-500' : 'border-dark-700'} rounded-lg p-3 text-white focus:outline-none transition-colors resize-none`}
                            />
                        </div>
                    </div>

                    <div className="flex justify-end gap-3 pt-6 border-t border-dark-700">
                        {isEditing ? (
                            <>
                                <Button variant="secondary" onClick={handleCancel}>
                                    <X size={16} /> Cancel
                                </Button>
                                <Button variant="primary" onClick={handleSave}>
                                    <Save size={16} /> Save Changes
                                </Button>
                            </>
                        ) : (
                            <Button variant="secondary" onClick={() => setIsEditing(true)}>
                                Edit Profile
                            </Button>
                        )}
                    </div>
                </div>
            </Card>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;