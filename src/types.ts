export interface Farmer {
  id: string;
  name: string;
  phone: string;
  email: string;
  password: string;
  photoUri: string;
}

export interface Cattle {
  id: string;
  name: string;
  breed: string;
  age: number;
  gender: 'Cow' | 'Bull';
  weight: number;
  healthStatus: 'Healthy' | 'Sick' | 'Under Treatment' | 'Pregnant';
  photoUri: string;
}

export interface MilkEntry {
  id: string;
  cattleId: string;
  date: string; // ISO format
  morningMilk: number;
  eveningMilk: number;
  totalMilk: number;
}

export interface Reminder {
  id: string;
  title: string;
  date: string;
  time: string;
  notes: string;
  isCompleted: boolean;
  type?: 'Vaccination' | 'Medicine' | 'Checkup' | 'General';
}

export type Screen = 
  | 'SPLASH'
  | 'LOGIN'
  | 'REGISTER'
  | 'DASHBOARD'
  | 'CATTLE_LIST'
  | 'ADD_CATTLE'
  | 'EDIT_CATTLE'
  | 'CATTLE_DETAIL'
  | 'ADD_MILK'
  | 'MILK_HISTORY'
  | 'REMINDERS'
  | 'ANALYTICS'
  | 'PROFILE'
  | 'SETTINGS'
  | 'PRIVACY_POLICY'
  | 'HELP_SUPPORT';
