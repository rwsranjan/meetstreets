
import React, { useState, useEffect, useRef } from 'react';
import { Send, Image, Gift, Smile, MoreHorizontal, ShieldAlert, Video, Phone, CheckCircle, Sparkles } from 'lucide-react';
import { UserProfile, Message, Wallet } from '../types.ts';
import { MOCK_USERS } from '../constants.tsx';
import { getSmartChatSuggestions } from '../geminiService.ts';

interface ChatViewProps {
  currentUser: UserProfile;
  wallet: Wallet;
  setWallet: React.Dispatch<React.SetStateAction<Wallet>>;
}

const ChatView: React.FC<ChatViewProps> = ({ currentUser, wallet, setWallet }) => {
  const [selectedUser, setSelectedUser] = useState<UserProfile>(MOCK_USERS[1]);
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', senderId: selectedUser.id, receiverId: currentUser.id, text: "Hey! Saw your profile, love your photography. Up for a coffee and chat about travel?", timestamp: new Date().toISOString() }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [aiSuggestions, setAiSuggestions] = useState<string[]>([]);
  const [isOfferingCoins, setIsOfferingCoins] = useState(false);
  const [coinOfferAmount, setCoinOfferAmount] = useState(50);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    
    const fetchSuggestions = async () => {
      const history = messages.slice(-5).map(m => m.text);
      const { suggestions } = await getSmartChatSuggestions(history, selectedUser.name);
      setAiSuggestions(suggestions);
    };
    
    if (messages.length > 0) fetchSuggestions();
  }, [messages, selectedUser]);

  const handleSendMessage = (text: string = inputValue) => {
    if (!text.trim()) return;
    const newMsg: Message = {
      id: Date.now().toString(),
      senderId: currentUser.id,
      receiverId: selectedUser.id,
      text: text,
      timestamp: new Date().toISOString()
    };
    setMessages([...messages, newMsg]);
    setInputValue('');
  };

  const handleGiftCoins = () => {
    if (wallet.balance < coinOfferAmount) {
      alert("Insufficient balance!");
      return;
    }
    
    const offerMsg: Message = {
      id: Date.now().toString(),
      senderId: currentUser.id,
      receiverId: selectedUser.id,
      text: `🎁 Offered ${coinOfferAmount} coins for a meetup!`,
      timestamp: new Date().toISOString(),
      isCoinOffer: true,
      coinAmount: coinOfferAmount
    };

    setMessages([...messages, offerMsg]);
    setIsOfferingCoins(false);
    
    // Deduct coins from wallet immediately (escrow)
    setWallet(prev => ({
      ...prev,
      balance: prev.balance - coinOfferAmount,
      transactions: [{
        id: `tx-${Date.now()}`,
        type: 'Debit',
        amount: coinOfferAmount,
        reason: `Gifted for meetup with ${selectedUser.name}`,
        timestamp: new Date().toISOString()
      }, ...prev.transactions]
    }));
  };

  return (
    <div className="flex h-full bg-white overflow-hidden">
      {/* Sidebar - Chat List */}
      <div className="hidden lg:flex flex-col w-80 border-r">
        <div className="p-6 border-b">
          <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Conversations</h2>
        </div>
        <div className="flex-1 overflow-y-auto">
          {MOCK_USERS.map(user => (
            <button 
              key={user.id} 
              onClick={() => setSelectedUser(user)}
              className={`w-full flex items-center gap-4 p-4 hover:bg-slate-50 transition-all border-l-4 ${selectedUser.id === user.id ? 'bg-indigo-50/50 border-indigo-600' : 'border-transparent'}`}
            >
              <div className="relative">
                <img src={user.profilePic} className="w-14 h-14 rounded-full object-cover" />
                <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-white"></div>
              </div>
              <div className="flex-1 text-left">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-slate-900">{user.name}</span>
                  <span className="text-[10px] text-slate-400">12:30 PM</span>
                </div>
                <p className="text-xs text-slate-500 line-clamp-1 truncate">Hey! Saw your profile...</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="h-20 border-b flex items-center justify-between px-6 bg-white/90 backdrop-blur-sm sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <img src={selectedUser.profilePic} className="w-12 h-12 rounded-full object-cover" />
            <div>
              <div className="flex items-center gap-1.5">
                <h3 className="font-bold text-slate-900">{selectedUser.name}</h3>
                {selectedUser.isKycVerified && <CheckCircle className="w-4 h-4 text-indigo-500 fill-indigo-50" />}
              </div>
              <span className="text-xs text-green-500 font-medium">Online</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
             <button className="p-3 text-slate-400 hover:bg-slate-50 hover:text-indigo-600 rounded-2xl transition-all"><Phone className="w-5 h-5" /></button>
             <button className="p-3 text-slate-400 hover:bg-slate-50 hover:text-indigo-600 rounded-2xl transition-all"><Video className="w-5 h-5" /></button>
             <button className="p-3 text-slate-400 hover:bg-red-50 hover:text-red-600 rounded-2xl transition-all"><ShieldAlert className="w-5 h-5" /></button>
          </div>
        </header>

        {/* Message History */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-slate-50/30">
          {messages.map(msg => (
            <div key={msg.id} className={`flex ${msg.senderId === currentUser.id ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] rounded-2xl p-4 shadow-sm border ${
                msg.senderId === currentUser.id 
                  ? 'bg-indigo-600 text-white border-indigo-500' 
                  : 'bg-white text-slate-800 border-slate-100'
              }`}>
                {msg.isCoinOffer ? (
                  <div className="flex flex-col items-center gap-3 py-2">
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                      <Gift className="w-6 h-6 text-white" />
                    </div>
                    <p className="font-bold text-center">{msg.text}</p>
                    {msg.senderId !== currentUser.id && (
                      <button className="bg-white text-indigo-600 px-6 py-2 rounded-xl font-bold text-sm hover:bg-indigo-50">Accept & Book</button>
                    )}
                  </div>
                ) : (
                  <p className="text-sm leading-relaxed">{msg.text}</p>
                )}
                <div className={`text-[10px] mt-1.5 ${msg.senderId === currentUser.id ? 'text-white/60' : 'text-slate-400'}`}>
                  {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            </div>
          ))}
          <div ref={chatEndRef} />
        </div>

        {/* Footer - Input */}
        <footer className="p-4 bg-white border-t space-y-4">
          {aiSuggestions.length > 0 && (
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
              <div className="flex items-center gap-2 bg-indigo-50 px-3 py-1.5 rounded-xl text-indigo-600 shrink-0">
                <Sparkles className="w-4 h-4" />
                <span className="text-xs font-bold uppercase tracking-widest">Suggestions</span>
              </div>
              {aiSuggestions.map((s, idx) => (
                <button 
                  key={idx}
                  onClick={() => handleSendMessage(s)}
                  className="whitespace-nowrap bg-white border border-slate-200 text-slate-600 hover:border-indigo-400 hover:text-indigo-600 px-4 py-1.5 rounded-xl text-xs font-medium transition-all"
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          <div className="flex items-end gap-3">
             <div className="flex gap-1 pb-1">
                <button 
                  onClick={() => setIsOfferingCoins(!isOfferingCoins)}
                  className={`p-2.5 rounded-2xl transition-all ${isOfferingCoins ? 'bg-indigo-100 text-indigo-600' : 'text-slate-400 hover:bg-slate-50'}`}
                >
                  <Gift className="w-6 h-6" />
                </button>
                <button className="p-2.5 text-slate-400 hover:bg-slate-50 rounded-2xl transition-all"><Image className="w-6 h-6" /></button>
             </div>
             
             <div className="flex-1 relative">
                <input 
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Type a message..."
                  className="w-full pl-4 pr-12 py-3 bg-slate-50 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-medium"
                />
                <button className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-indigo-600"><Smile className="w-5 h-5" /></button>
             </div>

             <button 
              onClick={() => handleSendMessage()}
              disabled={!inputValue.trim()}
              className="bg-indigo-600 text-white p-3.5 rounded-2xl disabled:opacity-50 hover:bg-indigo-700 shadow-lg shadow-indigo-100 transition-all"
             >
               <Send className="w-6 h-6" />
             </button>
          </div>

          {isOfferingCoins && (
            <div className="bg-indigo-50 p-4 rounded-2xl border border-indigo-100 space-y-4 animate-in slide-in-from-bottom-2">
              <div className="flex justify-between items-center">
                <h4 className="font-bold text-indigo-900">Offer Coins for Meetup</h4>
                <button onClick={() => setIsOfferingCoins(false)} className="text-slate-400 hover:text-slate-600 font-bold text-sm">Cancel</button>
              </div>
              <div className="flex items-center gap-4">
                <input 
                  type="range" 
                  min="50" max="500" step="10"
                  value={coinOfferAmount}
                  onChange={(e) => setCoinOfferAmount(parseInt(e.target.value))}
                  className="flex-1 h-2 bg-indigo-200 rounded-lg appearance-none cursor-pointer"
                />
                <span className="font-bold text-indigo-600 w-16 text-right">{coinOfferAmount} pts</span>
              </div>
              <button 
                onClick={handleGiftCoins}
                className="w-full py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all"
              >
                Send Offer
              </button>
            </div>
          )}
        </footer>
      </div>
    </div>
  );
};

export default ChatView;
