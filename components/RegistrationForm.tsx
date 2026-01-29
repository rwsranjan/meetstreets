import React, { useState } from 'react';
import { UserProfile, AgeBand, DatingGoal, AvatarCategory, Gender } from '../types.ts';
import { ArrowRight, ArrowLeft, Camera, ShieldCheck } from 'lucide-react';

interface RegistrationFormProps {
  onComplete: (profile: UserProfile) => void;
}

const RegistrationForm: React.FC<RegistrationFormProps> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<Partial<UserProfile>>({
    id: Math.random().toString(36).substring(7),
    interests: [],
    values: {
      wantsKids: 'Not sure',
      religiousBeliefs: 'Spiritual',
      exerciseHabits: 'Occasionally',
      eatingHabits: 'Omnivore'
    },
    profession: 'Enthusiast',
    isPremium: false,
    stats: { meetsThisMonth: 0, meetsTotal: 0, qualityRating: 5.0 },
    isKycVerified: false,
    isPoliceVerified: false,
    showAge: true,
    profilePic: 'https://picsum.photos/seed/newuser/400/600'
  });

  const next = () => setStep(step + 1);
  const prev = () => setStep(step - 1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onComplete(formData as UserProfile);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="max-w-xl w-full bg-white rounded-[2.5rem] shadow-2xl p-8 md:p-12 space-y-8 animate-in fade-in zoom-in duration-300">
        <div className="flex justify-between items-center">
          <div className="w-12 h-1 bg-indigo-100 rounded-full flex-1 mr-2"><div className="h-full bg-indigo-600 rounded-full transition-all" style={{width: `${(step/4)*100}%`}}></div></div>
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Step {step} of 4</span>
        </div>

        {step === 1 && (
          <div className="space-y-6">
            <h2 className="text-3xl font-black text-slate-900">The Basics</h2>
            <div className="space-y-4">
              <input type="text" placeholder="Full Name" className="w-full p-4 bg-slate-50 border-0 rounded-2xl focus:ring-2 focus:ring-indigo-500" onChange={e => setFormData({...formData, name: e.target.value})} />
              <div className="flex gap-4">
                <input type="number" placeholder="Age" className="flex-1 p-4 bg-slate-50 border-0 rounded-2xl focus:ring-2 focus:ring-indigo-500" onChange={e => setFormData({...formData, age: parseInt(e.target.value)})} />
                <select className="flex-1 p-4 bg-slate-50 border-0 rounded-2xl focus:ring-2 focus:ring-indigo-500" onChange={e => setFormData({...formData, gender: e.target.value as Gender})}>
                  <option value="">Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <input type="text" placeholder="City" className="w-full p-4 bg-slate-50 border-0 rounded-2xl focus:ring-2 focus:ring-indigo-500" onChange={e => setFormData({...formData, city: e.target.value})} />
            </div>
            <button onClick={next} className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-indigo-700">Next <ArrowRight /></button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <h2 className="text-3xl font-black text-slate-900">Appearance & Goals</h2>
            <div className="space-y-4">
              <input type="number" placeholder="Height (cm)" className="w-full p-4 bg-slate-50 border-0 rounded-2xl focus:ring-2 focus:ring-indigo-500" onChange={e => setFormData({...formData, height: parseInt(e.target.value)})} />
              <select className="w-full p-4 bg-slate-50 border-0 rounded-2xl focus:ring-2 focus:ring-indigo-500" onChange={e => setFormData({...formData, datingGoal: e.target.value as DatingGoal})}>
                <option value="">Dating Goal</option>
                <option value="Long-term relationship">Long-term relationship</option>
                <option value="Something casual">Something casual</option>
                <option value="Looking for marriage">Looking for marriage</option>
              </select>
              <select className="w-full p-4 bg-slate-50 border-0 rounded-2xl focus:ring-2 focus:ring-indigo-500" onChange={e => setFormData({...formData, avatarCategory: e.target.value as AvatarCategory})}>
                <option value="">Avatar Category</option>
                <option value="Lone Traveller - Business">Lone Traveller - Business</option>
                <option value="Lone Traveller - Leisure">Lone Traveller - Leisure</option>
                <option value="Lone Traveller - Spiritual">Lone Traveller - Spiritual</option>
              </select>
            </div>
            <div className="flex gap-4">
              <button onClick={prev} className="flex-1 py-4 bg-slate-100 text-slate-600 rounded-2xl font-bold">Back</button>
              <button onClick={next} className="flex-2 py-4 bg-indigo-600 text-white rounded-2xl font-bold">Next</button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <h2 className="text-3xl font-black text-slate-900">Your Interests</h2>
            <p className="text-slate-500">Comma separated interests (e.g. Travel, Coffee, Jazz)</p>
            <input 
              type="text" 
              className="w-full p-4 bg-slate-50 border-0 rounded-2xl focus:ring-2 focus:ring-indigo-500" 
              onChange={e => setFormData({...formData, interests: e.target.value.split(',').map(i => i.trim())})} 
            />
            <div className="flex gap-4">
              <button onClick={prev} className="flex-1 py-4 bg-slate-100 text-slate-600 rounded-2xl font-bold">Back</button>
              <button onClick={next} className="flex-2 py-4 bg-indigo-600 text-white rounded-2xl font-bold">Next</button>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-6">
            <h2 className="text-3xl font-black text-slate-900">Verification</h2>
            <div className="p-6 bg-indigo-50 rounded-2xl border border-indigo-100 flex items-center gap-4">
              <ShieldCheck className="w-10 h-10 text-indigo-600" />
              <div className="text-sm">
                <p className="font-bold text-indigo-900">KYC Required for Withdrawals</p>
                <p className="text-indigo-700">You can skip this now and complete it later in profile.</p>
              </div>
            </div>
            <button onClick={handleSubmit} className="w-full py-5 bg-slate-900 text-white rounded-2xl font-bold hover:scale-105 transition-all shadow-xl">Complete Registration</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default RegistrationForm;