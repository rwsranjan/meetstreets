import React, { useState } from 'react';
import { 
  ArrowLeft, 
  CreditCard, 
  Smartphone, 
  ShieldCheck, 
  Zap, 
  CheckCircle2, 
  Info,
  ChevronRight,
  TrendingDown,
  Coins
} from 'lucide-react';
import { Wallet } from '../types.ts';

interface PaymentPageProps {
  wallet: Wallet;
  setWallet: React.Dispatch<React.SetStateAction<Wallet>>;
  coinPacks: any[];
  onBack: () => void;
}

const PaymentPage: React.FC<PaymentPageProps> = ({ wallet, setWallet, coinPacks, onBack }) => {
  const [tab, setTab] = useState<'buy' | 'sell'>('buy');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleTransaction = (amount: number, isBuy: boolean) => {
    setLoading(true);
    setTimeout(() => {
      setWallet(prev => ({
        ...prev,
        balance: isBuy ? prev.balance + amount : prev.balance - amount,
        transactions: [{
          id: `tx-${Date.now()}`,
          type: isBuy ? 'Credit' : 'Debit',
          amount: amount,
          reason: isBuy ? `StreetCoin Pack Purchase` : `Withdrawal to Paytm`,
          timestamp: new Date().toISOString()
        }, ...prev.transactions]
      }));
      setLoading(false);
      setSuccess(true);
    }, 1500);
  };

  if (success) return (
    <div className="min-h-full flex items-center justify-center p-8 bg-white animate-in zoom-in duration-500">
      <div className="text-center space-y-8 max-w-sm">
        <div className="w-24 h-24 street-gradient rounded-[2rem] flex items-center justify-center mx-auto text-white shadow-2xl shadow-cyan-200">
          <CheckCircle2 className="w-14 h-14" />
        </div>
        <div className="space-y-2">
           <h2 className="text-4xl font-black text-slate-900 tracking-tighter">Done & Dusted!</h2>
           <p className="text-slate-500 font-semibold leading-relaxed">Your Urban Wallet has been credited. Ready to hit the street?</p>
        </div>
        <button onClick={onBack} className="w-full py-5 street-gradient text-white rounded-[2rem] font-black text-lg shadow-xl">Back to Wallet</button>
      </div>
    </div>
  );

  return (
    <div className="p-4 md:p-12 max-w-5xl mx-auto space-y-12 pb-24 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
         <div className="space-y-1">
            <h2 className="text-5xl font-black text-slate-900 tracking-tighter">Coin Station.</h2>
            <p className="text-slate-500 font-bold uppercase text-xs tracking-[0.2em]">Fuel your street networking</p>
         </div>
         <button onClick={onBack} className="self-start px-6 py-3 bg-white border border-slate-200 rounded-2xl text-slate-600 hover:text-cyan-600 transition-all font-black uppercase text-[10px] tracking-widest flex items-center gap-2 shadow-sm"><ArrowLeft className="w-4 h-4" /> Back to Profile</button>
      </div>

      <div className="flex p-2 bg-slate-100 rounded-[2rem] shadow-inner max-w-md">
        <button onClick={() => setTab('buy')} className={`flex-1 py-4 rounded-[1.5rem] font-black uppercase text-[10px] tracking-widest transition-all ${tab === 'buy' ? 'bg-white text-cyan-600 shadow-xl' : 'text-slate-400 hover:text-slate-600'}`}>Load Coins</button>
        <button onClick={() => setTab('sell')} className={`flex-1 py-4 rounded-[1.5rem] font-black uppercase text-[10px] tracking-widest transition-all ${tab === 'sell' ? 'bg-white text-cyan-600 shadow-xl' : 'text-slate-400 hover:text-slate-600'}`}>Cashing Out</button>
      </div>

      {tab === 'buy' ? (
        <div className="space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {coinPacks.map(pack => (
              <div key={pack.id} className={`p-10 bg-white rounded-[3rem] border-2 transition-all flex flex-col items-center gap-6 text-center group ${pack.popular ? 'border-cyan-600 shadow-2xl scale-105 z-10' : 'border-slate-50 hover:border-cyan-100 shadow-sm'}`}>
                {pack.popular && (
                   <span className="bg-orange-500 text-white text-[9px] font-black px-4 py-2 rounded-full uppercase tracking-[0.2em] mb-2 shadow-lg">Most Active Pack</span>
                )}
                <div className={`w-20 h-20 rounded-[2rem] flex items-center justify-center text-cyan-600 transition-transform group-hover:rotate-12 ${pack.popular ? 'bg-cyan-50' : 'bg-slate-50'}`}>
                  <Coins className="w-10 h-10" />
                </div>
                <div className="space-y-1">
                   <h4 className="text-4xl font-black text-slate-900 tracking-tighter">{pack.coins}</h4>
                   <p className="text-slate-400 font-black uppercase text-[10px] tracking-widest">StreetCoins</p>
                </div>
                <p className="text-3xl font-black text-cyan-600">₹{pack.price}</p>
                <button 
                  onClick={() => handleTransaction(pack.coins, true)}
                  disabled={loading}
                  className={`w-full py-5 rounded-[2rem] font-black uppercase text-xs tracking-widest transition-all ${pack.popular ? 'street-gradient text-white shadow-xl shadow-cyan-100 hover:scale-105' : 'bg-slate-900 text-white hover:bg-cyan-600'}`}
                >
                  {loading ? 'Processing...' : 'Secure Buy'}
                </button>
              </div>
            ))}
          </div>

          <div className="bg-slate-900 text-white p-10 rounded-[3rem] flex flex-col md:flex-row items-center gap-8 relative overflow-hidden">
             <div className="absolute top-0 right-0 p-10 opacity-10 rotate-12"><Zap className="w-48 h-48" /></div>
             <div className="p-5 bg-white/10 rounded-3xl backdrop-blur-md">
                <Info className="w-8 h-8 text-cyan-400" />
             </div>
             <div className="space-y-2 relative z-10 text-center md:text-left flex-1">
                <h4 className="text-2xl font-black tracking-tight">How StreetCoins Work?</h4>
                <p className="text-slate-400 font-medium text-sm leading-relaxed max-w-2xl">Offer coins to confirm a meetup. Once both parties check-in at the street location, coins are transferred. No fees for buying. Only 5% marginal fee on withdrawal to support the platform.</p>
             </div>
          </div>
        </div>
      ) : (
        <div className="max-w-2xl mx-auto space-y-10 animate-in slide-in-from-bottom-8 duration-500">
          <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-2xl space-y-10">
             <div className="flex items-center justify-between">
                <div className="space-y-1">
                   <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Ready for Payout</p>
                   <h3 className="text-5xl font-black text-slate-900 tracking-tighter">{wallet.balance} <span className="text-lg text-slate-300 font-bold uppercase">StreetCoins</span></h3>
                </div>
                <div className="w-16 h-16 bg-orange-50 rounded-[1.5rem] flex items-center justify-center text-orange-600"><TrendingDown className="w-8 h-8" /></div>
             </div>

             <div className="space-y-4">
                <label className="text-[10px] font-black text-slate-700 uppercase tracking-widest ml-1">Transfer Amount</label>
                <div className="relative">
                   <input type="number" placeholder="Min 1,000" className="w-full p-6 bg-slate-50 rounded-[2rem] border-2 border-slate-50 focus:border-cyan-500 focus:outline-none font-black text-2xl text-slate-900" />
                   <span className="absolute right-6 top-1/2 -translate-y-1/2 font-black text-slate-400 text-sm uppercase">Coins</span>
                </div>
             </div>

             <div className="space-y-4">
                <label className="text-[10px] font-black text-slate-700 uppercase tracking-widest ml-1">Connect Wallet</label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                   <button className="flex items-center justify-between p-5 border-2 border-cyan-600 rounded-[2rem] bg-cyan-50 group">
                      <div className="flex items-center gap-4">
                         <Smartphone className="w-6 h-6 text-cyan-600" />
                         <span className="font-black text-cyan-900 uppercase text-xs tracking-widest">Paytm Wallet</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-cyan-300 group-hover:translate-x-1 transition-transform" />
                   </button>
                   <button className="flex items-center justify-between p-5 border-2 border-slate-50 rounded-[2rem] bg-slate-50 group hover:border-slate-200 transition-all">
                      <div className="flex items-center gap-4">
                         <CreditCard className="w-6 h-6 text-slate-400" />
                         <span className="font-black text-slate-500 uppercase text-xs tracking-widest">Bank Transfer</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-200" />
                   </button>
                </div>
             </div>

             <button 
                onClick={() => handleTransaction(1000, false)}
                disabled={loading || wallet.balance < 1000}
                className="w-full py-6 street-gradient text-white rounded-[2rem] font-black text-xl hover:scale-[1.02] shadow-2xl shadow-cyan-100 disabled:opacity-50 transition-all flex items-center justify-center gap-4"
             >
                {loading ? 'Street Payment Processing...' : 'Withdraw to Paytm'}
             </button>
          </div>

          <div className="flex items-center justify-center gap-4 text-slate-400 text-[10px] font-black uppercase tracking-[0.2em]">
             <ShieldCheck className="w-5 h-5 text-emerald-500" /> AES-256 Encrypted Withdrawals
          </div>
        </div>
      )}
    </div>
  );
};

export default PaymentPage;