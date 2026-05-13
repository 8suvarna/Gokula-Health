import { Cattle, Farmer, MilkEntry, Reminder } from '../types';
import { v4 as uuidv4 } from 'uuid';

const STORAGE_KEYS = {
  FARMERS: 'gokula_farmers',
  CATTLE: 'gokula_cattle',
  MILK_ENTRIES: 'gokula_milk_entries',
  REMINDERS: 'gokula_reminders',
  CURRENT_FARMER: 'gokula_current_farmer',
};

export const db = {
  // Farmers
  getFarmers: (): Farmer[] => JSON.parse(localStorage.getItem(STORAGE_KEYS.FARMERS) || '[]'),
  saveFarmer: (farmer: Omit<Farmer, 'id'>): Farmer => {
    const farmers = db.getFarmers();
    const newFarmer = { ...farmer, id: uuidv4() };
    localStorage.setItem(STORAGE_KEYS.FARMERS, JSON.stringify([...farmers, newFarmer]));
    return newFarmer;
  },
  getCurrentFarmer: (): Farmer | null => {
    const data = localStorage.getItem(STORAGE_KEYS.CURRENT_FARMER);
    return data ? JSON.parse(data) : null;
  },
  setCurrentFarmer: (farmer: Farmer | null) => {
    if (farmer) {
      localStorage.setItem(STORAGE_KEYS.CURRENT_FARMER, JSON.stringify(farmer));
    } else {
      localStorage.removeItem(STORAGE_KEYS.CURRENT_FARMER);
    }
  },

  // Cattle
  getCattle: (): Cattle[] => JSON.parse(localStorage.getItem(STORAGE_KEYS.CATTLE) || '[]'),
  addCattle: (cattle: Omit<Cattle, 'id'>): Cattle => {
    const allCattle = db.getCattle();
    const newCattle = { ...cattle, id: uuidv4() };
    localStorage.setItem(STORAGE_KEYS.CATTLE, JSON.stringify([...allCattle, newCattle]));
    return newCattle;
  },
  updateCattle: (cattle: Cattle): void => {
    const allCattle = db.getCattle();
    const updated = allCattle.map(c => c.id === cattle.id ? cattle : c);
    localStorage.setItem(STORAGE_KEYS.CATTLE, JSON.stringify(updated));
  },
  deleteCattle: (id: string): void => {
    const allCattle = db.getCattle();
    localStorage.setItem(STORAGE_KEYS.CATTLE, JSON.stringify(allCattle.filter(c => c.id !== id)));
    // Also delete associated milk entries
    const milkEntries = db.getMilkEntries();
    localStorage.setItem(STORAGE_KEYS.MILK_ENTRIES, JSON.stringify(milkEntries.filter(m => m.cattleId !== id)));
  },

  // Milk Entries
  getMilkEntries: (): MilkEntry[] => JSON.parse(localStorage.getItem(STORAGE_KEYS.MILK_ENTRIES) || '[]'),
  saveMilkEntry: (entry: Omit<MilkEntry, 'id'>): MilkEntry => {
    const entries = db.getMilkEntries();
    const newEntry = { ...entry, id: uuidv4() };
    localStorage.setItem(STORAGE_KEYS.MILK_ENTRIES, JSON.stringify([...entries, newEntry]));
    return newEntry;
  },

  // Reminders
  getReminders: (): Reminder[] => JSON.parse(localStorage.getItem(STORAGE_KEYS.REMINDERS) || '[]'),
  addReminder: (reminder: Omit<Reminder, 'id'>): Reminder => {
    const reminders = db.getReminders();
    const newReminder = { ...reminder, id: uuidv4() };
    localStorage.setItem(STORAGE_KEYS.REMINDERS, JSON.stringify([...reminders, newReminder]));
    return newReminder;
  },
  toggleReminder: (id: string): void => {
    const reminders = db.getReminders();
    const updated = reminders.map(r => r.id === id ? { ...r, isCompleted: !r.isCompleted } : r);
    localStorage.setItem(STORAGE_KEYS.REMINDERS, JSON.stringify(updated));
  },
  deleteReminder: (id: string): void => {
    const reminders = db.getReminders();
    localStorage.setItem(STORAGE_KEYS.REMINDERS, JSON.stringify(reminders.filter(r => r.id !== id)));
  }
};
