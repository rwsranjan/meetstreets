import React, { useState } from 'react';
import { 
  ArrowUpRight, 
  ArrowDownLeft, 
  TrendingUp, 
  Plus, 
  CreditCard, 
  Smartphone, 
  Info,
  History,
  Trophy,
  Zap
} from 'lucide-react';
import { Wallet, Transaction } from '../types.ts';

interface WalletViewProps {
  wallet: Wallet;
  setWallet: React.Dispatch<React.SetStateAction<Wallet>>;
  onBuyCoins: () => void;
}

const WalletView: React.FC<WalletViewProps> = ({ wallet, setWallet, onBuyCoins }) => {
  const [showWithdraw, setShowWithdraw] = useState(false);
  const [withdrawAmount, setWithdrawAmount] = useState('');

  const handleDeposit = () => {
    const amount = 500;
    setWallet(prev => ({
      ...prev,
      balance: prev.balance + amount,
      transactions: [{
        id: `tx-${Date.now()}`,
        type: 'Credit',
        amount,
        reason: 'Added coins via Paytm',
        timestamp: new Date().toISOString()
      }, ...prev.transactions]
    }));
    alert("Simulation: 500 coins added successfully!");
  };

  const handleWithdraw = () => {
    const amount = parseInt(withdrawAmount);
    if (!amount || amount < 1000) {
      alert("Minimum withdrawal limit is 1000 coins.");
      return;
    }
    if (amount > wallet.balance) {
      alert("Insufficient balance!");
      return;
    }

    const fee = amount * 0.05; // 5% marginal fee
    setWallet(prev => ({
      ...prev,
      balance: prev.balance - amount,
      transactions: [{
        id: `tx-${Date.now()}`,
        type: 'Debit',
        amount,
        reason: `Withdrawal (Fee: ${fee} pts)`,
        timestamp: new Date().toISOString()
      }, ...prev.transactions]
    }));
    setShowWithdraw(false);
    setWithdrawAmount('');
    alert(`Withdrawal of ${amount - fee} requested (Fee: ${fee} pts applied).`);
  };

  return (
    <div className="p-4 md:p-8 max-w-4xl mx-auto space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Main Balance Card */}
        <div className="bg-indigo-600 rounded-[2.5rem] p-8 text-white shadow-2xl shadow-indigo-200 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform">
            <TrendingUp className="w-32 h-32" />
          </div>
          <p className="text-white/70 font-semibold mb-2 uppercase tracking-widest text-xs">Total Balance</p>
          <div className="flex items-baseline gap-2 mb-8">
            <h2 className="text-5xl font-black">{wallet.balance}</h2>
            <span className="text-xl font-bold text-white/60">SoulCoins</span>
          </div>
          <div className="flex gap-4">
            <button 
              onClick={onBuyCoins}
              className="flex-1 bg-white text-indigo-600 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-indigo-50 transition-all shadow-lg"
            >
              <Plus className="w-5 h-5" /> Deposit
            </button>
            <button 
              onClick={() => setShowWithdraw(true)}
              className="flex-1 bg-indigo-500 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-indigo-400 transition-all border border-indigo-400"
            >
              <ArrowUpRight className="w-5 h-5" /> Withdraw
            </button>
          </div>
        </div>

        {/* Stats and Info */}
        <div className="space-y-4">
          <div className="bg-white p-6 rounded-3xl border border-slate-100 flex items-center justify-between shadow-sm">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-amber-50 rounded-2xl flex items-center justify-center text-amber-500">
                <Trophy className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-800">Referral Code</p>
                <p className="text-xs text-slate-500">Earn 100 per invite</p>
              </div>
            </div>
            <code className="bg-slate-100 px-3 py-1 rounded-lg font-mono text-indigo-600 font-bold">{wallet.referralCode}</code>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-100 space-y-3 shadow-sm">
            <div className="flex items-center gap-2 text-slate-800 font-bold mb-1">
              <Zap className="w-5 h-5 text-indigo-600" />
              Quick Rules
            </div>
            <ul className="text-xs text-slate-500 space-y-2">
              <li className="flex items-center gap-2"><div className="w-1 h-1 bg-indigo-400 rounded-full" /> No fees on deposits.</li>
              <li className="flex items-center gap-2"><div className="w-1 h-1 bg-indigo-400 rounded-full" /> 5% marginal fee on withdrawals.</li>
              <li className="flex items-center gap-2"><div className="w-1 h-1 bg-indigo-400 rounded-full" /> Minimum withdrawal: 1,000 SoulCoins.</li>
            </ul>
          </div>
        </div>
      </div>

      {showWithdraw && (
        <div className="bg-white p-8 rounded-[2.5rem] border-2 border-indigo-50 shadow-xl space-y-6 animate-in fade-in zoom-in duration-300">
          <h3 className="text-2xl font-black text-slate-900">Withdrawal Request</h3>
          <div className="space-y-4">
            <div className="relative">
              <input 
                type="number" 
                value={withdrawAmount}
                onChange={(e) => setWithdrawAmount(e.target.value)}
                placeholder="Enter amount to withdraw (min 1000)"
                className="w-full pl-6 pr-20 py-5 bg-slate-50 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500 font-bold text-xl"
              />
              <span className="absolute right-6 top-1/2 -translate-y-1/2 font-bold text-slate-400">Coins</span>
            </div>
            <div className="flex items-start gap-3 p-4 bg-amber-50 rounded-2xl border border-amber-100">
              <Info className="w-5 h-5 text-amber-600 mt-0.5 shrink-0" />
              <p className="text-xs text-amber-800 leading-relaxed font-medium">
                You will receive the amount in your linked Paytm/UPI wallet within 24 hours. A marginal platform fee of 5% will be deducted from the total amount.
              </p>
            </div>
            <div className="flex gap-4">
              <button 
                onClick={() => setShowWithdraw(false)}
                className="flex-1 py-4 bg-slate-100 text-slate-600 rounded-2xl font-bold hover:bg-slate-200"
              >
                Cancel
              </button>
              <button 
                onClick={handleWithdraw}
                className="flex-1 py-4 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 shadow-lg shadow-indigo-100"
              >
                Request Withdrawal
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Transaction History */}
      <div className="bg-white rounded-[2.5rem] border border-slate-100 overflow-hidden shadow-sm">
        <div className="p-8 border-b flex items-center justify-between">
          <h3 className="text-xl font-black text-slate-900 flex items-center gap-3">
            <History className="w-6 h-6 text-indigo-600" />
            Transaction History
          </h3>
        </div>
        <div className="divide-y">
          {wallet.transactions.length > 0 ? (
            wallet.transactions.map(tx => (
              <div key={tx.id} className="p-6 flex items-center justify-between hover:bg-slate-50 transition-colors">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${tx.type === 'Credit' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                    {tx.type === 'Credit' ? <ArrowDownLeft /> : <ArrowUpRight />}
                  </div>
                  <div>
                    <p className="font-bold text-slate-800">{tx.reason}</p>
                    <p className="text-xs text-slate-500">{new Date(tx.timestamp).toLocaleString()}</p>
                  </div>
                </div>
                <div className={`text-lg font-black ${tx.type === 'Credit' ? 'text-green-600' : 'text-red-600'}`}>
                  {tx.type === 'Credit' ? '+' : '-'}{tx.amount}
                </div>
              </div>
            ))
          ) : (
            <div className="p-20 text-center text-slate-400">No transactions yet.</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default WalletView;