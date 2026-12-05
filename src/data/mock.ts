import type { Plan, Tx } from '../types';

// Static screens: everything below is sample data. Replace with store / API data later.
export const TODAY = '2026-12-05';

export const MOCK_USER = { name: 'Demo user', email: 'demo@example.com' };

export const MOCK_PLAN: Plan = {
  months: 3,
  start: '2026-10',
  income: 30000,
  items: [
    { id: 'sav-emergency', name: 'Emergency fund', type: 'sav', amt: 3000 },
    { id: 'exp-rent', name: 'Rent', type: 'exp', amt: 8000 },
    { id: 'exp-food', name: 'Food', type: 'exp', amt: 6000 },
    { id: 'exp-transport', name: 'Transport', type: 'exp', amt: 1500 },
    { id: 'exp-bills', name: 'Bills', type: 'exp', amt: 2500 },
  ],
};

export const MOCK_TX: Tx[] = [
  { id: 't1', date: '2026-10-01', cat: 'exp-rent', note: 'October rent', amt: 8000 },
  { id: 't2', date: '2026-10-05', cat: 'sav-emergency', note: 'Monthly transfer', amt: 3000 },
  { id: 't3', date: '2026-10-09', cat: 'exp-food', note: 'Groceries', amt: 2100 },
  { id: 't4', date: '2026-10-18', cat: 'exp-food', note: 'Dinner out', amt: 1800 },
  { id: 't5', date: '2026-10-20', cat: 'exp-transport', note: 'Metro card', amt: 700 },
  { id: 't6', date: '2026-10-25', cat: 'exp-bills', note: 'Electricity', amt: 2300 },
  { id: 't7', date: '2026-11-01', cat: 'exp-rent', note: 'November rent', amt: 8000 },
  { id: 't8', date: '2026-11-05', cat: 'sav-emergency', note: 'Monthly transfer', amt: 3000 },
  { id: 't9', date: '2026-11-10', cat: 'exp-food', note: 'Groceries', amt: 3000 },
  { id: 't10', date: '2026-11-21', cat: 'exp-food', note: 'Festival shopping', amt: 3300 },
  { id: 't11', date: '2026-11-15', cat: 'exp-transport', note: 'Cab rides', amt: 1400 },
  { id: 't12', date: '2026-11-27', cat: 'exp-bills', note: 'Electricity and internet', amt: 2500 },
  { id: 't13', date: '2026-12-01', cat: 'exp-rent', note: 'December rent', amt: 8000 },
  { id: 't14', date: '2026-12-02', cat: 'sav-emergency', note: 'Monthly transfer', amt: 3000 },
  { id: 't15', date: '2026-12-02', cat: 'exp-food', note: 'Groceries', amt: 1250 },
  { id: 't16', date: '2026-12-03', cat: 'exp-bills', note: 'Electricity', amt: 1200 },
  { id: 't17', date: '2026-12-04', cat: 'exp-food', note: 'Swiggy dinner', amt: 320 },
  { id: 't18', date: '2026-12-04', cat: 'exp-transport', note: 'Auto', amt: 60 },
];
