
import { UserProfile, AgeBand, DatingGoal, AvatarCategory } from './types.ts';

export const AGE_BANDS: AgeBand[] = ['18-25', '26-30', '31-40', '41-50', '50+'];
export const DATING_GOALS: DatingGoal[] = ['Long-term relationship', 'Something casual', 'Not sure', 'Looking for marriage'];
export const AVATAR_CATEGORIES: AvatarCategory[] = ['Lone Traveller - Business', 'Lone Traveller - Leisure', 'Lone Traveller - Spiritual', 'Local Buddy', 'Hobby Enthusiast'];

export const MOCK_USERS: UserProfile[] = [
  {
    id: '1',
    name: 'Aarav Sharma',
    age: 27,
    ageBand: '26-30',
    showAge: true,
    city: 'Mumbai',
    locality: 'Bandra',
    gender: 'Male',
    profession: 'Software Architect',
    isPremium: true,
    education: 'MBA in Marketing',
    height: 180,
    ethnicBackground: 'South Asian',
    datingGoal: 'Long-term relationship',
    values: {
      wantsKids: 'Someday',
      religiousBeliefs: 'Spiritual',
      exerciseHabits: 'Daily',
      eatingHabits: 'Vegetarian'
    },
    interests: ['Photography', 'Travel', 'Jazz', 'Coding'],
    avatarCategory: 'Lone Traveller - Business',
    profilePic: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=400',
    whyOnApp: 'Looking for company',
    isKycVerified: true,
    isPoliceVerified: true,
    stats: { meetsThisMonth: 4, meetsTotal: 24, qualityRating: 4.8 }
  },
  {
    id: '2',
    name: 'Priya Iyer',
    age: 24,
    ageBand: '18-25',
    showAge: true,
    city: 'Bangalore',
    locality: 'Indiranagar',
    gender: 'Female',
    profession: 'UI/UX Designer',
    isPremium: false,
    education: 'B.Tech Computer Science',
    height: 165,
    ethnicBackground: 'South Asian',
    datingGoal: 'Something casual',
    values: {
      wantsKids: 'Not sure',
      religiousBeliefs: 'Atheist',
      exerciseHabits: 'Yoga thrice a week',
      eatingHabits: 'Non-vegetarian'
    },
    interests: ['Hiking', 'Blockchain', 'Indie Movies', 'Baking'],
    avatarCategory: 'Lone Traveller - Leisure',
    profilePic: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400',
    whyOnApp: 'Offering company',
    isKycVerified: true,
    isPoliceVerified: false,
    stats: { meetsThisMonth: 2, meetsTotal: 12, qualityRating: 4.5 }
  },
  {
    id: '3',
    name: 'Rohan Gupta',
    age: 32,
    ageBand: '31-40',
    showAge: true,
    city: 'Delhi',
    locality: 'Hauz Khas',
    gender: 'Male',
    profession: 'Architect',
    isPremium: true,
    education: 'Architect',
    height: 175,
    datingGoal: 'Looking for marriage',
    values: {
      wantsKids: 'Yes',
      religiousBeliefs: 'Hindu',
      exerciseHabits: 'Gym daily',
      eatingHabits: 'Vegan'
    },
    interests: ['History', 'Architecture', 'Cooking', 'Classical Music'],
    avatarCategory: 'Lone Traveller - Spiritual',
    profilePic: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400',
    whyOnApp: 'Both',
    isKycVerified: false,
    isPoliceVerified: false,
    stats: { meetsThisMonth: 1, meetsTotal: 5, qualityRating: 4.2 }
  }
];
