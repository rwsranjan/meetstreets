
export type Gender = 'Male' | 'Female' | 'Non-binary' | 'Other' | 'Prefer not to say';
export type SubscriptionTier = 'Free' | 'Regular' | 'Premium';
export type AvatarCategory = 'Lone Traveller - Business' | 'Lone Traveller - Leisure' | 'Lone Traveller - Spiritual' | 'Local Buddy' | 'Hobby Enthusiast';
export type AgeBand = '18-25' | '26-30' | '31-40' | '41-50' | '50+';
export type DatingGoal = 'Long-term relationship' | 'Something casual' | 'Not sure' | 'Looking for marriage';

export interface UserProfile {
  id: string;
  name: string;
  age: number;
  ageBand: AgeBand;
  showAge: boolean;
  city: string;
  locality: string;
  gender: Gender;
  // Added missing properties required by HomeView
  profession: string;
  isPremium: boolean;
  education?: string;
  height?: number;
  ethnicBackground?: string;
  datingGoal: DatingGoal;
  values: {
    wantsKids: string;
    religiousBeliefs: string;
    exerciseHabits: string;
    eatingHabits: string;
  };
  interests: string[];
  avatarCategory: AvatarCategory;
  profilePic: string;
  videoUrl?: string;
  whyOnApp: 'Offering company' | 'Looking for company' | 'Both';
  isKycVerified: boolean;
  isPoliceVerified: boolean;
  stats: {
    meetsThisMonth: number;
    meetsTotal: number;
    qualityRating: number;
  };
}

export interface Wallet {
  balance: number;
  referralCode: string;
  transactions: Transaction[];
}

export interface Transaction {
  id: string;
  type: 'Credit' | 'Debit';
  amount: number;
  reason: string;
  timestamp: string;
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  text: string;
  timestamp: string;
  isCoinOffer?: boolean;
  coinAmount?: number;
}
