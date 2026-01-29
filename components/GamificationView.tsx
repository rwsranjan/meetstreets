
import React from 'react';
import { Trophy, Star, Zap, CheckCircle, Gift, ArrowRight } from 'lucide-react';

interface Challenge {
  id: string;
  title: string;
  reward: number;
  target: number;
  current: number;
  desc: string;
}

const GamificationView: React.FC<{ challenges: Challenge[] }> = ({ challenges }) => {
  return (
    <div className="p-4 md:p-8 max-w-4xl mx-auto space-y-8">
      <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white relative overflow-hidden">
        <div className="relative z-10 space-y-2">
          <h2 className="text-3xl font-black">SoulSync Challenges</h2>
          <p className="text-slate-400 font-medium">Complete tasks to earn bonus SoulCoins!</p>
        </div>
        <Trophy className="absolute top-1/2 right-8 -translate-y-1/2 w-32 h-32 text-indigo-500/20" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <AchievementBadge icon={<Star className="text-amber-500" />} label="Early Adopter" date="Joined 2024" />
        <AchievementBadge icon={<Zap className="text-indigo-500" />} label="Top Verifier" date="KYC Done" />
        <AchievementBadge icon={<CheckCircle className="text-green-500" />} label="Coffee Hero" date="5 Meets" />
      </div>

      <div className="space-y-4">
        <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
          <Gift className="w-5 h-5 text-indigo-600" /> Active Challenges
        </h3>
        <div className="grid gap-4">
          {challenges.map(challenge => (
            <div key={challenge.id} className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex-1 space-y-2 text-center md:text-left">
                <h4 className="font-black text-slate-900 text-lg">{challenge.title}</h4>
                <p className="text-sm text-slate-500">{challenge.desc}</p>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className="bg-indigo-600 h-full" style={{ width: `${(challenge.current/challenge.target)*100}%` }}></div>
                </div>
                <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                  <span>Progress: {challenge.current}/{challenge.target}</span>
                  <span>{Math.round((challenge.current/challenge.target)*100)}%</span>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-center bg-indigo-50 px-6 py-3 rounded-2xl border border-indigo-100">
                  <p className="text-xs font-bold text-indigo-600 uppercase">Reward</p>
                  <p className="text-xl font-black text-indigo-700">{challenge.reward} pts</p>
                </div>
                <button className="p-4 bg-slate-900 text-white rounded-2xl hover:scale-110 transition-all"><ArrowRight /></button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const AchievementBadge: React.FC<{ icon: React.ReactNode; label: string; date: string }> = ({ icon, label, date }) => (
  <div className="bg-white p-6 rounded-[2rem] border border-slate-100 flex flex-col items-center text-center gap-3 shadow-sm">
    <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center text-2xl shadow-inner">{icon}</div>
    <div>
      <h4 className="font-bold text-slate-900">{label}</h4>
      <p className="text-xs text-slate-400 font-medium">{date}</p>
    </div>
  </div>
);

export default GamificationView;
