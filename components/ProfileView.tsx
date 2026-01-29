import React, { useState } from 'react';
import { 
  User, 
  Settings, 
  ShieldCheck, 
  MapPin, 
  Award,
  Edit2,
  Check,
  Zap,
  Star,
  Activity,
  Award as AwardIcon
} from 'lucide-react';
import { UserProfile, SubscriptionTier } from '../types.ts';

interface ProfileViewProps {
  user: UserProfile;
  tier: SubscriptionTier;
  setTier: (tier: SubscriptionTier) => void;
  onUpdate: (updatedUser: UserProfile) => void;
}

const ProfileView: React.FC<ProfileViewProps> = ({ user, tier, setTier, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedUser, setEditedUser] = useState(user);

  const handleSave = () => {
    onUpdate(editedUser);
    setIsEditing(false);
    const stored = localStorage.getItem('meetstreet_db');
    if (stored) {
      const db = JSON.parse(stored);
      db.users = db.users.map((u: UserProfile) => u.id === editedUser.id ? editedUser : u);
      localStorage.setItem('meetstreet_db', JSON.stringify(db));
    }
  };

  return (
    <div className="p-4 md:p-12 max-w-5xl mx-auto space-y-12 pb-24 animate-in fade-in duration-700">
      {/* Profile Header */}
      <div className="bg-white rounded-[3.5rem] border border-slate-100 p-10 shadow-2xl shadow-slate-200/50 flex flex-col md:flex-row gap-12 relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-32 h-32 street-gradient opacity-5 rounded-bl-[100%] transition-all group-hover:w-48 group-hover:h-48"></div>
        
        <button 
          onClick={() => isEditing ? handleSave() : setIsEditing(true)}
          className={`absolute top-10 right-10 p-4 rounded-2xl transition-all shadow-xl z-20 hover:scale-110 ${isEditing ? 'reward-gradient text-white' : 'bg-slate-900 text-white'}`}
        >
          {isEditing ? <Check className="w-6 h-6" /> : <Edit2 className="w-5 h-5" />}
        </button>

        <div className="shrink-0 relative">
          <img src={user.profilePic} className="w-56 h-56 rounded-[3.5rem] object-cover ring-[12px] ring-slate-50 shadow-2xl" />
          <div className="absolute -bottom-2 -right-2 bg-white p-3 rounded-2xl shadow-xl border border-slate-100">
             <Zap className="w-6 h-6 text-orange-500 fill-orange-500" />
          </div>
        </div>

        <div className="flex-1 space-y-6 pt-4">
          <div className="space-y-2 text-center md:text-left">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
              {isEditing ? (
                <input 
                  className="text-5xl font-black text-slate-900 bg-slate-50 border-0 rounded-2xl px-6 py-2 w-full outline-none focus:ring-4 focus:ring-cyan-100"
                  value={editedUser.name}
                  onChange={e => setEditedUser({...editedUser, name: e.target.value})}
                />
              ) : (
                <h1 className="text-5xl font-black text-slate-900 tracking-tighter">{user.name}, {user.age}</h1>
              )}
            </div>
            <div className="flex items-center justify-center md:justify-start gap-2 text-slate-400 font-bold uppercase text-[10px] tracking-[0.2em]">
              <MapPin className="w-4 h-4 text-cyan-600" /> {user.locality}, {user.city}
            </div>
          </div>

          <div className="flex flex-wrap justify-center md:justify-start gap-3">
            <span className="bg-slate-900 text-white text-[10px] font-black px-4 py-1.5 rounded-full flex items-center gap-2 uppercase tracking-widest">
              <AwardIcon className="w-3 h-3 text-orange-400" /> {tier} Member
            </span>
            {user.isPoliceVerified && (
              <span className="bg-cyan-50 text-cyan-700 text-[10px] font-black px-4 py-1.5 rounded-full flex items-center gap-2 uppercase tracking-widest border border-cyan-100">
                <ShieldCheck className="w-3 h-3" /> Police Verified
              </span>
            )}
          </div>

          <div className="relative">
            {isEditing ? (
              <textarea 
                className="w-full bg-slate-50 border-0 rounded-2xl p-6 text-slate-700 font-medium leading-relaxed outline-none focus:ring-4 focus:ring-cyan-100"
                rows={3}
                value={editedUser.whyOnApp}
                onChange={e => setEditedUser({...editedUser, whyOnApp: e.target.value as any})}
              />
            ) : (
              <p className="text-slate-500 font-semibold leading-relaxed text-lg max-w-xl italic">"{user.whyOnApp}"</p>
            )}
          </div>

          <div className="flex flex-wrap justify-center md:justify-start gap-2">
            {user.interests.map(i => (
              <span key={i} className="px-5 py-2.5 bg-slate-50 text-slate-600 text-[10px] font-black rounded-xl border border-slate-100 uppercase tracking-widest hover:bg-cyan-50 hover:text-cyan-600 transition-colors">
                #{i}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <StreetStatCard icon={<Activity className="text-cyan-600" />} label="Total Meets" value={user.stats.meetsTotal.toString()} />
        <StreetStatCard icon={<Star className="text-orange-500" />} label="Street Rating" value={`${user.stats.qualityRating}/5`} />
        <StreetStatCard icon={<Zap className="text-emerald-500" />} label="Points Earned" value="1,240" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="bg-white rounded-[3rem] p-10 border border-slate-100 shadow-sm space-y-8">
          <h4 className="text-2xl font-black text-slate-900 tracking-tighter uppercase">Urban Identity</h4>
          <div className="space-y-5">
            <EditableStreetRow label="Profession" value={editedUser.profession} isEditing={isEditing} onChange={v => setEditedUser({...editedUser, profession: v})} />
            <EditableStreetRow label="Education" value={editedUser.education || 'N/A'} isEditing={isEditing} onChange={v => setEditedUser({...editedUser, education: v})} />
            <EditableStreetRow label="Urban Goal" value={editedUser.datingGoal} isEditing={isEditing} onChange={v => setEditedUser({...editedUser, datingGoal: v as any})} />
          </div>
        </div>

        <div className="bg-white rounded-[3rem] p-10 border border-slate-100 shadow-sm space-y-8">
          <h4 className="text-2xl font-black text-slate-900 tracking-tighter uppercase">Street Values</h4>
          <div className="space-y-5">
            <EditableStreetRow label="Kids" value={editedUser.values.wantsKids} isEditing={isEditing} onChange={v => setEditedUser({...editedUser, values: {...editedUser.values, wantsKids: v}})} />
            <EditableStreetRow label="Spirituality" value={editedUser.values.religiousBeliefs} isEditing={isEditing} onChange={v => setEditedUser({...editedUser, values: {...editedUser.values, religiousBeliefs: v}})} />
            <EditableStreetRow label="Urban Health" value={editedUser.values.exerciseHabits} isEditing={isEditing} onChange={v => setEditedUser({...editedUser, values: {...editedUser.values, exerciseHabits: v}})} />
          </div>
        </div>
      </div>
    </div>
  );
};

const StreetStatCard: React.FC<{ icon: React.ReactNode; label: string; value: string }> = ({ icon, label, value }) => (
  <div className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-xl shadow-slate-100 flex items-center gap-6 group hover:scale-[1.05] transition-all duration-300">
    <div className="p-5 bg-slate-50 rounded-[2rem] shadow-inner group-hover:street-gradient group-hover:text-white transition-all">{icon}</div>
    <div className="space-y-1">
      <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">{label}</p>
      <p className="text-3xl font-black text-slate-900 tracking-tighter">{value}</p>
    </div>
  </div>
);

const EditableStreetRow: React.FC<{ label: string; value: string; isEditing: boolean; onChange: (v: string) => void }> = ({ label, value, isEditing, onChange }) => (
  <div className="flex items-center justify-between py-4 border-b border-slate-50 last:border-0 group">
    <span className="text-slate-400 font-black uppercase tracking-[0.2em] text-[10px]">{label}</span>
    {isEditing ? (
      <input className="bg-slate-50 border-2 border-slate-50 rounded-xl px-4 py-2 text-slate-900 font-bold text-right outline-none focus:border-cyan-500" value={value} onChange={e => onChange(e.target.value)} />
    ) : (
      <span className="text-slate-900 font-extrabold text-sm tracking-tight">{value}</span>
    )}
  </div>
);

export default ProfileView;