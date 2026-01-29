
import React, { useState } from 'react';
import { Search, MapPin, SlidersHorizontal, ShieldCheck, Heart, MessageCircle, Star, Users, Crown, Zap } from 'lucide-react';
import { AGE_BANDS } from '../constants.tsx';
import { SubscriptionTier, UserProfile } from '../types.ts';

interface DiscoveryViewProps {
  tier: SubscriptionTier;
  users: UserProfile[];
}

const DiscoveryView: React.FC<DiscoveryViewProps> = ({ tier, users }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedAgeBand, setSelectedAgeBand] = useState<string>('All');
  const [location, setLocation] = useState('Mumbai');

  const filteredUsers = users.filter(u => {
    const matchesSearch = u.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         u.interests.some(i => i.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesAge = selectedAgeBand === 'All' || u.ageBand === selectedAgeBand;
    const matchesLoc = u.city.toLowerCase().includes(location.toLowerCase()) || u.locality.toLowerCase().includes(location.toLowerCase());
    return matchesSearch && matchesAge && matchesLoc;
  });

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto space-y-16 pb-24 animate-fade-in">
      {/* Search & Location Bar */}
      <div className="sticky top-0 z-20 pt-4 pb-2 bg-slate-50/80 backdrop-blur-md">
        <div className="flex flex-col md:flex-row md:items-center gap-4 bg-white p-4 rounded-[2.5rem] border border-slate-200 shadow-xl shadow-slate-200/50">
          <div className="flex-1 flex items-center gap-4 px-4 bg-slate-50 rounded-2xl border border-slate-100 focus-within:ring-2 focus-within:ring-cyan-500 transition-all">
             <MapPin className="text-cyan-600 w-5 h-5" />
             <input 
                type="text" 
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full py-4 bg-transparent outline-none font-bold text-slate-900 text-sm" 
                placeholder="Current Street..."
             />
          </div>
          
          <div className="flex-1 flex items-center gap-4 px-4 bg-slate-50 rounded-2xl border border-slate-100 focus-within:ring-2 focus-within:ring-cyan-500 transition-all">
             <Search className="text-slate-400 w-5 h-5" />
             <input 
                type="text" 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full py-4 bg-transparent outline-none font-bold text-slate-900 text-sm" 
                placeholder="Find Interests (Jazz, Startup...)"
             />
          </div>

          <button className="street-gradient text-white p-4 rounded-2xl hover:scale-105 transition-all shadow-lg">
             <SlidersHorizontal className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Categories / Age Filters */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
           <h3 className="text-xl font-black text-slate-900 uppercase tracking-widest">Neighborhood Filter</h3>
           <div className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">{filteredUsers.length} Souls Nearby</div>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
          {['All', ...AGE_BANDS].map(band => (
            <button 
              key={band}
              onClick={() => setSelectedAgeBand(band)}
              className={`whitespace-nowrap px-8 py-3 rounded-2xl font-black text-sm uppercase tracking-tighter transition-all border-2 ${selectedAgeBand === band ? 'street-gradient border-cyan-600 text-white shadow-lg' : 'bg-white border-slate-100 text-slate-500 hover:border-cyan-200'}`}
            >
              {band}
            </button>
          ))}
        </div>
      </div>

      {/* Result Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
        {filteredUsers.map(user => (
          <ProfileCard key={user.id} user={user} tier={tier} />
        ))}
      </div>
      
      {filteredUsers.length === 0 && (
        <div className="text-center py-32 bg-white rounded-[3rem] border-4 border-dashed border-slate-100 space-y-6">
          <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mx-auto text-slate-200">
             <Users className="w-12 h-12" />
          </div>
          <div className="space-y-2">
             <h3 className="text-3xl font-black text-slate-900 tracking-tighter">Quiet Street...</h3>
             <p className="text-slate-500 font-semibold">Try broadening your search or switching locations.</p>
          </div>
        </div>
      )}
    </div>
  );
};

const ProfileCard: React.FC<{ user: UserProfile, tier: SubscriptionTier }> = ({ user, tier }) => (
  <div className="group bg-white rounded-[2.5rem] border border-slate-100 overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
    <div className="relative aspect-[3.5/4.5]">
      <img src={user.profilePic} alt={user.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
      
      <div className="absolute top-4 left-4 flex flex-col gap-2">
        {user.isKycVerified && (
           <div className="bg-emerald-500/90 backdrop-blur-md text-white text-[9px] font-black px-2 py-1 rounded-full uppercase tracking-widest shadow-lg">Verified</div>
        )}
      </div>

      {user.isPremium && (
         <div className="absolute top-4 right-4 bg-orange-500/90 backdrop-blur-md text-white text-[9px] font-black px-3 py-1.5 rounded-full uppercase tracking-widest shadow-lg">Premium</div>
      )}

      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent p-6 text-white">
        <div className="flex items-center gap-2 mb-1">
           <h3 className="text-2xl font-black tracking-tighter">{user.name}</h3>
           <span className="text-cyan-400 font-bold">{user.age}</span>
        </div>
        <p className="text-xs text-slate-300 font-bold flex items-center gap-1 uppercase tracking-widest"><MapPin className="w-3 h-3 text-cyan-500" /> {user.locality}</p>
      </div>
    </div>
    
    <div className="p-6 space-y-5">
      <div className="flex items-center justify-between border-b border-slate-50 pb-4">
        <div className="flex items-center gap-1.5 text-cyan-600 font-black text-[10px] uppercase tracking-tighter">
          <Star className="w-3.5 h-3.5 fill-current" /> {user.stats.qualityRating}
        </div>
        <div className="text-[10px] text-slate-400 font-black uppercase tracking-widest">
          {user.stats.meetsTotal} Successful Meets
        </div>
      </div>

      <p className="text-xs font-bold text-slate-600 line-clamp-2 leading-relaxed italic">
        "Available for coffee & professional networking in {user.city}."
      </p>

      <button className="w-full py-4 street-gradient text-white rounded-2xl font-black text-sm uppercase tracking-widest hover:shadow-xl shadow-cyan-100 transition-all flex items-center justify-center gap-2">
        <MessageCircle className="w-4 h-4" /> Start Conversation
      </button>
    </div>
  </div>
);

export default DiscoveryView;
