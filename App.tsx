import React, { useState, useEffect } from 'react';
import { 
  MessageSquare, 
  Wallet as WalletIcon, 
  User as UserIcon, 
  Compass,
  Menu,
  X,
  Bell,
  Trophy,
  Home,
  ShieldCheck,
  CreditCard,
  FileText,
  MapPin,
  TrendingUp
} from 'lucide-react';
import { UserProfile, SubscriptionTier, Wallet } from './types.ts';
import HomeView from './components/HomeView.tsx';
import DiscoveryView from './components/DiscoveryView.tsx';
import ChatView from './components/ChatView.tsx';
import WalletView from './components/WalletView.tsx';
import ProfileView from './components/ProfileView.tsx';
import LoginPage from './components/LoginPage.tsx';
import LandingPage from './components/LandingPage.tsx';
import PaymentPage from './components/PaymentPage.tsx';
import StaticPage from './components/StaticPage.tsx';
import GamificationView from './components/GamificationView.tsx';

type View = 'home' | 'discovery' | 'messages' | 'wallet' | 'profile' | 'gamification' | 'payment' | 'privacy' | 'terms' | 'sitemap';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [currentView, setCurrentView] = useState<View>('home');
  const [db, setDb] = useState<{ users: UserProfile[]; coinPacks: any[] }>({ users: [], coinPacks: [] });
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [wallet, setWallet] = useState<Wallet>({
    balance: 500,
    referralCode: 'STREET-' + Math.random().toString(36).substring(7).toUpperCase(),
    transactions: [{ id: 't1', type: 'Credit', amount: 500, reason: 'Welcome Bonus', timestamp: new Date().toISOString() }]
  });
  const [tier, setTier] = useState<SubscriptionTier>('Free');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      const storedData = localStorage.getItem('meetstreet_db');
      if (storedData) {
        const parsed = JSON.parse(storedData);
        setDb(parsed);
        if (parsed.users && parsed.users.length > 0) {
          setCurrentUser(parsed.users[0]);
        }
      } else {
        try {
          const response = await fetch('./data.json');
          if (!response.ok) throw new Error("Failed to fetch data.json");
          const json = await response.json();
          setDb(json);
          if (json.users && json.users.length > 0) {
            setCurrentUser(json.users[0]);
          }
          localStorage.setItem('meetstreet_db', JSON.stringify(json));
        } catch (error) {
          console.error("Failed to load data.json", error);
        }
      }
    };
    loadData();
  }, []);

  const handleLogin = (email: string) => {
    setIsAuthenticated(true);
    setShowLogin(false);
    setCurrentView('home');
  };

  const handleUpdateUser = (updated: UserProfile) => {
    setCurrentUser(updated);
    const updatedUsers = db.users.map(u => u.id === updated.id ? updated : u);
    const newDb = { ...db, users: updatedUsers };
    setDb(newDb);
    localStorage.setItem('meetstreet_db', JSON.stringify(newDb));
  };

  if (!isAuthenticated) {
    if (showLogin) return <LoginPage onLogin={handleLogin} />;
    return <LandingPage onLogin={() => setShowLogin(true)} />;
  }

  if (!currentUser) return (
    <div className="h-screen w-full flex items-center justify-center bg-white">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-600"></div>
    </div>
  );

  const renderContent = () => {
    switch (currentView) {
      case 'home': return <HomeView users={db.users} onSelectUser={() => setCurrentView('discovery')} />;
      case 'discovery': return <DiscoveryView tier={tier} users={db.users} />;
      case 'messages': return <ChatView currentUser={currentUser} wallet={wallet} setWallet={setWallet} />;
      case 'wallet': return <WalletView wallet={wallet} setWallet={setWallet} onBuyCoins={() => setCurrentView('payment')} />;
      case 'payment': return <PaymentPage wallet={wallet} setWallet={setWallet} coinPacks={db.coinPacks} onBack={() => setCurrentView('wallet')} />;
      case 'profile': return <ProfileView user={currentUser} tier={tier} setTier={setTier} onUpdate={handleUpdateUser} />;
      case 'gamification': return <GamificationView challenges={[]} />;
      case 'privacy': return <StaticPage type="privacy" onBack={() => setCurrentView('home')} />;
      case 'terms': return <StaticPage type="terms" onBack={() => setCurrentView('home')} />;
      case 'sitemap': return <StaticPage type="sitemap" onBack={() => setCurrentView('home')} />;
      default: return <HomeView users={db.users} onSelectUser={() => setCurrentView('discovery')} />;
    }
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-[#F8FAFC] animate-fade-in">
      <header className="h-20 flex items-center justify-between px-6 md:px-12 border-b bg-white/95 backdrop-blur-lg sticky top-0 z-40">
        <div className="flex items-center gap-3 cursor-pointer group" onClick={() => setCurrentView('home')}>
          <div className="w-12 h-12 street-gradient rounded-2xl flex items-center justify-center text-white font-black text-2xl shadow-xl shadow-cyan-200 group-hover:scale-110 transition-transform">M</div>
          <span className="text-2xl font-black tracking-tighter text-slate-900 hidden sm:block">Meetstreet</span>
        </div>

        <div className="flex items-center gap-6">
          <div className="hidden sm:flex items-center gap-2 bg-slate-50 px-4 py-2 rounded-2xl border border-slate-100">
            <TrendingUp className="w-4 h-4 text-emerald-500" />
            <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Street Activity +12%</span>
          </div>
          <div className="flex items-center gap-2 bg-cyan-50 px-5 py-2.5 rounded-2xl border border-cyan-100 cursor-pointer hover:bg-cyan-100 transition-all shadow-sm" onClick={() => setCurrentView('wallet')}>
            <WalletIcon className="w-5 h-5 text-cyan-600" />
            <span className="font-black text-cyan-700 text-base">{wallet.balance}</span>
          </div>
          <button className="md:hidden p-2 text-slate-600" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
          </button>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside className="hidden md:flex flex-col w-72 border-r bg-white p-6 gap-3 shrink-0">
          <NavItem active={currentView === 'home'} onClick={() => setCurrentView('home')} icon={<Home className="w-6 h-6" />} label="Home Dashboard" />
          <NavItem active={currentView === 'discovery'} onClick={() => setCurrentView('discovery')} icon={<Compass className="w-6 h-6" />} label="Discovery Hub" />
          <NavItem active={currentView === 'messages'} onClick={() => setCurrentView('messages')} icon={<MessageSquare className="w-6 h-6" />} label="Street Chats" />
          <NavItem active={currentView === 'wallet' || currentView === 'payment'} onClick={() => setCurrentView('wallet')} icon={<WalletIcon className="w-6 h-6" />} label="Urban Wallet" />
          <NavItem active={currentView === 'profile'} onClick={() => setCurrentView('profile')} icon={<UserIcon className="w-6 h-6" />} label="My Identity" />
          
          <div className="mt-auto space-y-2 p-4 bg-slate-50 rounded-[2rem]">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-3 px-2">Resources</p>
            <button onClick={() => setCurrentView('privacy')} className="w-full text-left text-xs font-bold text-slate-500 hover:text-cyan-600 px-3 py-2 flex items-center gap-2 transition-colors"><FileText className="w-4 h-4" /> Privacy</button>
            <button onClick={() => setCurrentView('terms')} className="w-full text-left text-xs font-bold text-slate-500 hover:text-cyan-600 px-3 py-2 flex items-center gap-2 transition-colors"><ShieldCheck className="w-4 h-4" /> Terms</button>
            <button onClick={() => setCurrentView('sitemap')} className="w-full text-left text-xs font-bold text-slate-500 hover:text-cyan-600 px-3 py-2 flex items-center gap-2 transition-colors"><MapPin className="w-4 h-4" /> Sitemap</button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto scroll-smooth bg-slate-50 relative">
          {renderContent()}
        </main>
      </div>
      
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-white p-8 flex flex-col gap-8 animate-in slide-in-from-right duration-400">
          <div className="flex justify-between items-center">
             <div className="w-14 h-14 street-gradient rounded-2xl flex items-center justify-center text-white font-black text-3xl shadow-2xl">M</div>
             <button onClick={() => setIsMobileMenuOpen(false)} className="p-3 bg-slate-100 rounded-2xl"><X className="w-8 h-8 text-slate-900" /></button>
          </div>
          <div className="flex flex-col gap-4 mt-8">
             <MobileNavItem active={currentView === 'home'} onClick={() => { setCurrentView('home'); setIsMobileMenuOpen(false); }} icon={<Home className="w-8 h-8" />} label="Home" />
             <MobileNavItem active={currentView === 'discovery'} onClick={() => { setCurrentView('discovery'); setIsMobileMenuOpen(false); }} icon={<Compass className="w-8 h-8" />} label="Explore" />
             <MobileNavItem active={currentView === 'messages'} onClick={() => { setCurrentView('messages'); setIsMobileMenuOpen(false); }} icon={<MessageSquare className="w-8 h-8" />} label="Messages" />
             <MobileNavItem active={currentView === 'wallet'} onClick={() => { setCurrentView('wallet'); setIsMobileMenuOpen(false); }} icon={<WalletIcon className="w-8 h-8" />} label="Wallet" />
             <MobileNavItem active={currentView === 'profile'} onClick={() => { setCurrentView('profile'); setIsMobileMenuOpen(false); }} icon={<UserIcon className="w-8 h-8" />} label="Profile" />
          </div>
        </div>
      )}
    </div>
  );
};

const NavItem: React.FC<{ active: boolean; onClick: () => void; icon: React.ReactNode; label: string }> = ({ active, onClick, icon, label }) => (
  <button 
    onClick={onClick}
    className={`flex items-center gap-4 px-6 py-4 rounded-[1.5rem] transition-all duration-300 group ${active ? 'street-gradient text-white shadow-xl shadow-cyan-100 scale-[1.02]' : 'text-slate-500 hover:bg-slate-50 hover:text-cyan-600'}`}
  >
    <span className={`${active ? 'text-white' : 'text-slate-400 group-hover:text-cyan-500 transition-colors'}`}>{icon}</span>
    <span className="font-bold text-base tracking-tight">{label}</span>
  </button>
);

const MobileNavItem: React.FC<{ active: boolean; onClick: () => void; icon: React.ReactNode; label: string }> = ({ active, onClick, icon, label }) => (
  <button 
    onClick={onClick}
    className={`flex items-center gap-6 px-8 py-6 rounded-[2rem] text-2xl font-black transition-all ${active ? 'street-gradient text-white shadow-2xl' : 'text-slate-600 bg-slate-50'}`}
  >
    {icon} {label}
  </button>
);

export default App;