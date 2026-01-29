
import React from 'react';
import { ArrowLeft, FileText, Globe, Scale, Map, Shield } from 'lucide-react';

interface StaticPageProps {
  type: 'privacy' | 'terms' | 'sitemap';
  onBack: () => void;
}

const StaticPage: React.FC<StaticPageProps> = ({ type, onBack }) => {
  const content = {
    privacy: {
      title: 'Urban Privacy Policy',
      icon: <Shield className="w-12 h-12 text-cyan-600" />,
      text: 'Meetstreet is built on trust. We use bank-level AES-256 encryption to secure your ID verification. Your precise street coordinates are never shared—only your general locality is visible to help you find nearby souls.'
    },
    terms: {
      title: 'Street Rules (Terms)',
      icon: <Scale className="w-12 h-12 text-cyan-600" />,
      text: 'By entering Meetstreet, you agree to the Urban Code of Conduct. Mutual respect is mandatory. Abusive behavior results in immediate street-ban. StreetCoin rewards are escrowed until meetup completion to ensure fairness for both parties.'
    },
    sitemap: {
      title: 'Street Map (Sitemap)',
      icon: <Map className="w-12 h-12 text-cyan-600" />,
      text: 'Urban Hub, Discover Souls, Private Chat, Urban Wallet, Coin Station, Profile Center, Verification Hub, Street Support.'
    }
  };

  const page = content[type];

  return (
    <div className="min-h-full bg-white animate-in slide-in-from-bottom-8 duration-700">
      <div className="max-w-4xl mx-auto p-8 md:p-20 space-y-16 pb-32">
        <button onClick={onBack} className="flex items-center gap-3 text-cyan-600 font-black uppercase text-xs tracking-widest hover:translate-x-[-4px] transition-all">
          <ArrowLeft className="w-4 h-4" /> Return to Street
        </button>
        
        <div className="flex flex-col md:flex-row items-center gap-10 border-b border-slate-100 pb-16">
          <div className="p-8 bg-cyan-50 rounded-[3rem] shadow-inner">{page.icon}</div>
          <h1 className="text-7xl font-black text-slate-900 tracking-tighter leading-none">{page.title}</h1>
        </div>

        <div className="space-y-12">
           <p className="text-2xl text-slate-600 leading-relaxed font-semibold">{page.text}</p>
           
           <div className="grid gap-10 pt-8">
             {[1,2,3].map(i => (
               <div key={i} className="p-10 bg-slate-50 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-4">
                  <h4 className="text-xl font-black text-slate-900 tracking-tighter uppercase">Article {i}.0 of {type}</h4>
                  <p className="text-slate-500 font-medium leading-relaxed">Meetstreet facilitates connections but does not take responsibility for offline interactions. Users are encouraged to meet in well-lit public street locations (Cafes, Plazas, Transit Hubs) for maximum safety and reward verification.</p>
               </div>
             ))}
           </div>
        </div>

        <footer className="pt-16 text-center text-slate-400 font-black uppercase text-[10px] tracking-[0.4em] border-t border-slate-100">
           © 2024 Meetstreet Global Urban Hub • Version 2.0.4
        </footer>
      </div>
    </div>
  );
};

export default StaticPage;
