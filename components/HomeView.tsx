
import React from 'react';
import { 
  Crown, 
  MapPin, 
  Briefcase, 
  ChevronRight, 
  TrendingUp, 
  Users, 
  Zap, 
  Search, 
  Star 
} from 'lucide-react';
import { UserProfile } from '../types.ts';

interface HomeViewProps {
  users: UserProfile[];
  onSelectUser: (u: UserProfile) => void;
}

const HomeView: React.FC<HomeViewProps> = ({ users, onSelectUser }) => {
  const premiumUsers = users.filter(u => u.isPremium);
  const mumbaiUsers = users.filter(u => u.city === 'Mumbai');
  const techUsers = users.filter(u => u.profession.toLowerCase().includes('design') || u.profession.toLowerCase().includes('software'));

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto space-y-16 animate-fade-in">
      {/* Dynamic Hero Section */}
      <section className="relative overflow-hidden rounded-[3rem] bg-slate-900 shadow-2xl">
         <div className="absolute top-0 right-0 w-2/3 h-full overflow-hidden opacity-30">
            <div className="absolute top-[-50%] right-[-10%] w-[120%] h-[200%] rotate-12 street-gradient blur-[120px]"></div>
         </div>
         
         <div className="relative z-10 p-10 md:p-16 flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="space-y-8 max-w-2xl">
               <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-5 py-2 rounded-full text-cyan-300 font-bold text-xs uppercase tracking-widest border border-white/5">
                  <Zap className="w-4 h-4" /> Live Urban Network
               </div>
               <h2 className="text-5xl md:text-7xl font-black text-white leading-[0.9] tracking-tighter">
                  Where the city <br /> <span className="text-cyan-400">meets its best.</span>
               </h2>
               <p className="text-xl text-slate-400 font-medium leading-relaxed">
                  Join verified meetups for coffee, transit company, or business chats and earn <span className="text-orange-400 font-bold">StreetCoins</span> today.
               </p>
               <div className="flex flex-wrap gap-4 pt-4">
                  <button className="px-8 py-5 street-gradient text-white rounded-[2rem] font-black text-lg shadow-2xl shadow-cyan-900/40 hover:scale-105 transition-all flex items-center justify-center gap-3">
                     Explore The Street <ChevronRight className="w-6 h-6" />
                  </button>
                  <div className="flex items-center gap-4 text-slate-400 text-sm font-bold bg-white/5 px-6 py-5 rounded-[2rem] border border-white/5">
                     <Users className="w-5 h-5 text-cyan-500" /> 12.4k active nearby
                  </div>
               </div>
            </div>
            
            <div className="hidden lg:block w-full max-w-sm">
               <div className="p-10 glass-card rounded-[3rem] border border-white/10 space-y-6">
                  <div className="space-y-1">
                     <h4 className="text-white font-black text-2xl uppercase tracking-tighter">Nearby Now</h4>
                     <p className="text-slate-400 text-sm font-medium">Bandra, Mumbai</p>
                  </div>
                  <div className="space-y-3">
                     {users.slice(0, 3).map(u => (
                        <div key={u.id} className="flex items-center gap-3 p-3 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/10 transition-all cursor-pointer">
                           <img src={u.profilePic} className="w-10 h-10 rounded-full object-cover" />
                           <div className="flex-1">
                              <p className="text-white font-bold text-sm">{u.name}</p>
                              <p className="text-slate-500 text-[10px] font-bold uppercase tracking-wider">{u.profession}</p>
                           </div>
                           <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        </div>
                     ))}
                  </div>
               </div>
            </div>
         </div>
      </section>

      {/* Street Cred - Top Users */}
      <section className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
             <h3 className="text-3xl font-black text-slate-900 tracking-tighter flex items-center gap-3"><Crown className="w-8 h-8 text-orange-500" /> Street Cred</h3>
             <p className="text-slate-500 font-semibold">Top verified users with the most successful meetups.</p>
          </div>
          <button className="px-6 py-3 bg-white border border-slate-200 rounded-2xl font-bold text-slate-600 hover:border-cyan-500 hover:text-cyan-600 transition-all">View Leaderboard</button>
        </div>
        <div className="flex gap-8 overflow-x-auto pb-8 scrollbar-hide">
          {premiumUsers.map(u => (
            <ProfileUrbanCard key={u.id} user={u} onSelect={() => onSelectUser(u)} variant="premium" />
          ))}
        </div>
      </section>

      {/* City Hubs */}
      <section className="space-y-10">
        <div className="flex items-center justify-between border-b border-slate-200 pb-6">
           <h3 className="text-3xl font-black text-slate-900 tracking-tighter flex items-center gap-3"><MapPin className="w-8 h-8 text-cyan-600" /> City Pulse: Mumbai</h3>
           <div className="flex items-center gap-2 bg-cyan-50 text-cyan-700 px-4 py-2 rounded-xl font-bold text-sm">
              <TrendingUp className="w-4 h-4" /> 24% activity boost
           </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {mumbaiUsers.map(u => (
            <ProfileUrbanCard key={u.id} user={u} onSelect={() => onSelectUser(u)} />
          ))}
        </div>
      </section>

      {/* Professional Networking */}
      <section className="space-y-10">
        <div className="flex items-center justify-between border-b border-slate-200 pb-6">
           <h3 className="text-3xl font-black text-slate-900 tracking-tighter flex items-center gap-3"><Briefcase className="w-8 h-8 text-cyan-600" /> Industry Meetups</h3>
           <p className="text-slate-500 font-bold text-sm hidden md:block">Connect with top Design & Tech professionals</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {techUsers.map(u => (
            <ProfileUrbanCard key={u.id} user={u} onSelect={() => onSelectUser(u)} />
          ))}
        </div>
      </section>
    </div>
  );
};

const ProfileUrbanCard: React.FC<{ user: UserProfile; onSelect: () => void; variant?: 'standard' | 'premium' }> = ({ user, onSelect, variant = 'standard' }) => (
  <div 
    onClick={onSelect}
    className={`group cursor-pointer shrink-0 ${variant === 'premium' ? 'w-72' : 'w-full'} bg-white rounded-[2.5rem] border border-slate-100 overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500`}
  >
    <div className="relative aspect-[4/5] overflow-hidden">
      <img src={user.profilePic} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
      
      {user.isPremium && (
        <div className="absolute top-4 right-4 bg-orange-500 text-white text-[10px] font-black px-3 py-1.5 rounded-full uppercase tracking-widest shadow-xl flex items-center gap-1">
          <Zap className="w-3 h-3 fill-current" /> Pro
        </div>
      )}
      
      <div className="absolute top-4 left-4">
        <div className="bg-white/90 backdrop-blur-md text-slate-900 text-[9px] font-black px-2 py-1 rounded-lg shadow-sm uppercase tracking-wider border border-white/20">
          {user.avatarCategory}
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent p-6">
         <div className="flex items-center gap-2 mb-1">
            <h4 className="text-2xl font-black text-white">{user.name}</h4>
            <span className="text-cyan-400 font-bold">{user.age}</span>
         </div>
         <p className="text-slate-300 text-sm font-bold flex items-center gap-1"><MapPin className="w-3 h-3 text-cyan-400" /> {user.locality}, {user.city}</p>
      </div>
    </div>
    
    <div className="p-6 bg-white space-y-4">
       <div className="flex items-center justify-between border-b border-slate-50 pb-4">
          <p className="text-xs font-black text-cyan-600 uppercase tracking-tighter leading-none">{user.profession}</p>
          <div className="flex items-center gap-1 text-slate-400 font-bold text-[10px] uppercase">
             <Star className="w-3 h-3 text-orange-400 fill-current" /> {user.stats.qualityRating}
          </div>
       </div>
       <div className="flex items-center justify-between">
          <div className="text-[10px] text-slate-400 font-black uppercase tracking-widest">
             {user.stats.meetsTotal} Meets
          </div>
          <button className="w-10 h-10 street-gradient rounded-xl flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform">
             <Search className="w-4 h-4" />
          </button>
       </div>
    </div>
  </div>
);

export default HomeView;
