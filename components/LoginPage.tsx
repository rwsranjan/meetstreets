
import React, { useState } from 'react';
import { Mail, Lock, ArrowRight, ShieldCheck, Zap, Globe, Map } from 'lucide-react';

interface LoginPageProps {
  onLogin: (email: string) => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('user@meetstreet.com');
  const [password, setPassword] = useState('urbanpass123');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(email);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row animate-in fade-in duration-700">
      {/* Left side: Brand/Hero */}
      <div className="flex-1 bg-slate-900 flex flex-col justify-center p-12 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 pointer-events-none">
           <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-cyan-500/20 via-transparent to-transparent"></div>
           <Map className="absolute bottom-[-10%] left-[-10%] w-[120%] h-[120%] text-white/5 rotate-12" />
        </div>
        
        <div className="relative z-10 space-y-10 max-w-lg">
          <div className="w-20 h-20 street-gradient rounded-[2rem] flex items-center justify-center text-white font-black text-4xl shadow-2xl shadow-cyan-900 animate-pulse">M</div>
          <h1 className="text-7xl font-black leading-[0.85] tracking-tighter">
             Meet the <span className="text-cyan-400">Street.</span> <br /> 
             Change the <span className="text-orange-400 italic">Story.</span>
          </h1>
          <p className="text-2xl text-slate-400 font-medium leading-relaxed">Enter the urban social layer where every connection is an opportunity and every meeting is rewarded.</p>
          
          <div className="grid grid-cols-2 gap-8 pt-8">
             <div className="space-y-2">
                <p className="text-4xl font-black text-white tracking-tighter">12k+</p>
                <p className="text-slate-500 font-bold uppercase text-xs tracking-widest">Active Members</p>
             </div>
             <div className="space-y-2">
                <p className="text-4xl font-black text-white tracking-tighter">₹1.2M</p>
                <p className="text-slate-500 font-bold uppercase text-xs tracking-widest">Coins Redeemed</p>
             </div>
          </div>
        </div>
      </div>

      {/* Right side: Form */}
      <div className="flex-1 flex items-center justify-center p-8 bg-white lg:rounded-l-[4rem] shadow-[-20px_0_60px_-15px_rgba(0,0,0,0.1)] z-10">
        <div className="w-full max-w-md space-y-12 animate-in slide-in-from-right duration-700">
          <div className="space-y-3">
            <h2 className="text-5xl font-black text-slate-900 tracking-tighter">Join In.</h2>
            <p className="text-slate-500 text-lg font-semibold leading-relaxed">Sign in with your Meetstreet Profile or social account.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="space-y-5">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300" />
                  <input 
                    type="email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-14 pr-6 py-5 bg-slate-50 border-2 border-slate-50 rounded-[2rem] focus:border-cyan-500 focus:bg-white focus:outline-none transition-all font-bold text-slate-800"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Password</label>
                <div className="relative">
                  <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300" />
                  <input 
                    type="password" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-14 pr-6 py-5 bg-slate-50 border-2 border-slate-50 rounded-[2rem] focus:border-cyan-500 focus:bg-white focus:outline-none transition-all font-bold text-slate-800"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs font-black uppercase tracking-widest">
              <label className="flex items-center gap-3 cursor-pointer text-slate-400 hover:text-cyan-600 transition-colors">
                <input type="checkbox" defaultChecked className="w-5 h-5 rounded-lg border-slate-200 text-cyan-600 focus:ring-cyan-500 transition-all" /> Keep me active
              </label>
              <button type="button" className="text-cyan-600 hover:text-orange-500 transition-colors">Recover Account</button>
            </div>

            <button type="submit" className="w-full py-6 street-gradient text-white rounded-[2rem] font-black text-xl hover:scale-[1.02] transition-all flex items-center justify-center gap-4 shadow-2xl shadow-cyan-100">
              Enter Meetstreet <ArrowRight className="w-6 h-6" />
            </button>
          </form>

          <div className="relative py-4">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t-2 border-slate-50"></div></div>
            <div className="relative flex justify-center"><span className="bg-white px-6 text-[10px] font-black text-slate-300 uppercase tracking-[0.3em]">Quick Connect</span></div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <button type="button" onClick={handleSubmit} className="py-5 px-6 bg-slate-50 rounded-[2rem] flex items-center justify-center gap-4 font-black text-slate-600 hover:bg-slate-100 transition-all border-2 border-transparent hover:border-slate-200">
              <img src="https://www.google.com/favicon.ico" className="w-5 h-5" /> Google
            </button>
            <button type="button" onClick={handleSubmit} className="py-5 px-6 bg-slate-50 rounded-[2rem] flex items-center justify-center gap-4 font-black text-slate-600 hover:bg-slate-100 transition-all border-2 border-transparent hover:border-slate-200">
              <img src="https://www.apple.com/favicon.ico" className="w-5 h-5" /> Apple
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
