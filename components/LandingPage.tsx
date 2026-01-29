
import React from 'react';
import { ShieldCheck, Zap, Heart, Coffee, Navigation, Users, ArrowRight, Map, MapPin, Star, Smartphone } from 'lucide-react';

interface LandingPageProps {
  onLogin: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onLogin }) => {
  return (
    <div className="min-h-screen bg-slate-50 overflow-x-hidden selection:bg-cyan-200">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-100 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 street-gradient rounded-xl flex items-center justify-center text-white font-black text-xl shadow-lg">M</div>
            <span className="text-xl font-black tracking-tighter text-slate-900">Meetstreet</span>
          </div>
          <div className="flex items-center gap-6">
            <button onClick={onLogin} className="hidden md:block text-sm font-bold text-slate-600 hover:text-cyan-600 transition-colors">Safety</button>
            <button onClick={onLogin} className="hidden md:block text-sm font-bold text-slate-600 hover:text-cyan-600 transition-colors">Stories</button>
            <button onClick={onLogin} className="px-6 py-2.5 street-gradient text-white rounded-xl font-bold text-sm shadow-lg shadow-cyan-100 hover:scale-105 transition-all">Enter Street</button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-white">
        <div className="absolute top-0 right-0 w-full h-full pointer-events-none opacity-20">
          <Map className="absolute -top-1/4 -right-1/4 w-[150%] h-[150%] text-slate-200 rotate-12" />
        </div>
        
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
          <div className="space-y-10 animate-in slide-in-from-left duration-700">
            <div className="inline-flex items-center gap-2 bg-cyan-50 text-cyan-700 px-6 py-2.5 rounded-full font-black text-xs uppercase tracking-widest border border-cyan-100">
              <Zap className="w-4 h-4 fill-current" /> Live in Mumbai & Bangalore
            </div>
            
            <h1 className="text-6xl md:text-8xl font-black text-slate-900 tracking-tighter leading-[0.85]">
              Urban Meetups. <br /> 
              <span className="text-cyan-600">Rewarding</span> <br /> 
              Connections.
            </h1>
            
            <p className="text-xl md:text-2xl text-slate-500 max-w-lg font-medium leading-relaxed">
              The premier social layer where shared coffee, movie dates, and travel company are rewarded with <span className="text-orange-500 font-bold">StreetCoins</span>.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-5 pt-4">
              <button 
                onClick={onLogin}
                className="w-full sm:w-auto px-10 py-5 street-gradient text-white rounded-[2rem] text-xl font-black shadow-2xl shadow-cyan-200 hover:scale-105 transition-all flex items-center justify-center gap-3"
              >
                Join the Street <ArrowRight className="w-6 h-6" />
              </button>
              <button onClick={onLogin} className="w-full sm:w-auto px-10 py-5 bg-slate-900 text-white rounded-[2rem] text-xl font-black hover:bg-slate-800 transition-all">
                Download App
              </button>
            </div>

            <div className="flex items-center gap-6 pt-6 grayscale opacity-60">
               <img src="https://www.google.com/favicon.ico" className="w-8 h-8" />
               <img src="https://www.facebook.com/favicon.ico" className="w-8 h-8" />
               <img src="https://www.apple.com/favicon.ico" className="w-8 h-8" />
               <span className="text-xs font-bold text-slate-400 uppercase tracking-widest border-l pl-6">Trust Partners</span>
            </div>
          </div>

          <div className="relative hidden lg:block animate-in zoom-in duration-1000 delay-300">
            <div className="relative z-10 bg-white rounded-[3rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.15)] overflow-hidden border border-slate-100 scale-105">
               <img src="https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?auto=format&fit=crop&q=80&w=800" className="w-full h-[600px] object-cover" />
               <div className="absolute inset-x-0 bottom-0 p-8 bg-gradient-to-t from-black/80 to-transparent">
                  <div className="flex items-center justify-between">
                     <div className="space-y-1">
                        <h4 className="text-white text-2xl font-black">Coffee in Bandra</h4>
                        <p className="text-cyan-300 text-sm font-bold flex items-center gap-2"><MapPin className="w-4 h-4" /> Near Starbucks Reserve</p>
                     </div>
                     <div className="bg-orange-500 text-white px-4 py-2 rounded-xl font-black text-sm shadow-xl">+500 Coins</div>
                  </div>
               </div>
            </div>
            <div className="absolute -top-12 -left-12 w-32 h-32 bg-cyan-400 rounded-[2rem] -rotate-12 -z-10 shadow-2xl animate-bounce delay-500"></div>
            <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-orange-400 rounded-full -z-10 blur-3xl opacity-30"></div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="max-w-7xl mx-auto px-6 py-32">
        <div className="text-center mb-20 space-y-4">
           <h2 className="text-5xl font-black text-slate-900 tracking-tighter">Your City, Reimagined.</h2>
           <p className="text-slate-500 font-bold uppercase text-xs tracking-[0.3em]">Built for the modern urbanite</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <FeatureCard 
            icon={<Coffee className="w-12 h-12" />} 
            title="Coffee & Chats" 
            desc="Find interesting professionals to share a table and ideas. Every meetup adds to your Street Cred." 
          />
          <FeatureCard 
            icon={<Navigation className="w-12 h-12" />} 
            title="Transit Company" 
            desc="Traveling across the city? Match with verified travelers for a safer, shared journey." 
          />
          <FeatureCard 
            icon={<ShieldCheck className="w-12 h-12" />} 
            title="Urban Safety" 
            desc="Verified ID, optional Police check, and community reporting ensures a gold-standard safety net." 
          />
        </div>
      </section>

      {/* Reward Section */}
      <section className="bg-slate-900 py-32 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full street-gradient opacity-10 blur-[100px]"></div>
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-16 relative z-10">
          <div className="flex-1 space-y-8">
            <h2 className="text-6xl font-black tracking-tighter leading-none">Turn Time <br /> into <span className="text-orange-400 italic">Currency.</span></h2>
            <p className="text-xl text-slate-400 font-medium leading-relaxed max-w-xl">
              Depositing is free. Earned points can be withdrawn to your linked Paytm or bank account with a minimal platform fee. Your social life is now an asset.
            </p>
            <div className="flex gap-4">
              <div className="p-6 bg-white/5 rounded-3xl border border-white/10">
                 <p className="text-3xl font-black text-white">50k+</p>
                 <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Transactions</p>
              </div>
              <div className="p-6 bg-white/5 rounded-3xl border border-white/10">
                 <p className="text-3xl font-black text-white">₹1.2M</p>
                 <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Rewards Paid</p>
              </div>
            </div>
          </div>
          <div className="flex-1 bg-white/5 p-12 rounded-[3.5rem] border border-white/10 backdrop-blur-xl space-y-8 shadow-2xl">
             <div className="flex items-center justify-between">
                <span className="text-sm font-black text-orange-400 uppercase tracking-widest">Street Wallet</span>
                <Smartphone className="text-white/20" />
             </div>
             <div className="space-y-1">
                <p className="text-6xl font-black text-white tracking-tighter">1,250 <span className="text-lg text-white/40 uppercase">Coins</span></p>
                <p className="text-slate-400 font-bold uppercase text-[10px] tracking-widest">Ready to withdraw</p>
             </div>
             <button onClick={onLogin} className="w-full py-5 reward-gradient rounded-2xl font-black text-lg shadow-2xl hover:scale-105 transition-all">Withdraw to Paytm</button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-100 py-24 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12">
          <div className="col-span-2 md:col-span-1 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 street-gradient rounded-xl flex items-center justify-center text-white font-black text-xl">M</div>
              <span className="text-xl font-black tracking-tighter text-slate-900">Meetstreet</span>
            </div>
            <p className="text-slate-500 font-medium text-sm leading-relaxed">Redefining urban socialization through shared value and trust.</p>
          </div>
          <FooterColumn title="The Platform" links={['Discovery', 'Safety', 'Rewards', 'Pro Membership']} />
          <FooterColumn title="Company" links={['About Us', 'Careers', 'Contact', 'Blog']} />
          <FooterColumn title="Legal" links={['Privacy Policy', 'Terms of Use', 'Cookies', 'Sitemap']} />
        </div>
        <div className="max-w-7xl mx-auto pt-16 mt-16 border-t border-slate-50 flex flex-col md:flex-row items-center justify-between gap-6">
           <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">© 2024 Meetstreet Urban Hub</p>
           <div className="flex gap-6">
              {[1,2,3,4].map(i => <div key={i} className="w-5 h-5 bg-slate-100 rounded-full hover:bg-cyan-100 transition-colors cursor-pointer"></div>)}
           </div>
        </div>
      </footer>
    </div>
  );
};

const FeatureCard: React.FC<{ icon: React.ReactNode; title: string; desc: string }> = ({ icon, title, desc }) => (
  <div className="p-10 bg-white rounded-[3rem] border border-slate-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 space-y-8">
    <div className="w-20 h-20 street-gradient text-white rounded-[2rem] flex items-center justify-center shadow-xl shadow-cyan-100">
      {icon}
    </div>
    <div className="space-y-4">
      <h3 className="text-3xl font-black text-slate-900 tracking-tighter">{title}</h3>
      <p className="text-slate-500 font-medium leading-relaxed">{desc}</p>
    </div>
  </div>
);

const FooterColumn: React.FC<{ title: string; links: string[] }> = ({ title, links }) => (
  <div className="space-y-6">
    <h4 className="text-slate-900 font-black text-xs uppercase tracking-[0.2em]">{title}</h4>
    <ul className="space-y-3">
      {links.map(l => (
        <li key={l}><a href="#" className="text-slate-500 hover:text-cyan-600 font-bold text-sm transition-colors">{l}</a></li>
      ))}
    </ul>
  </div>
);

export default LandingPage;
