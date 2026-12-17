export interface Expense {
  id: number;
  payer: string;
  item: string;
  amount: number;
  participants: string[];
}

export interface Settlement {
  from: string;
  to: string;
  amount: number;
}

export interface BalanceSummary {
  paid: Record<string, number>;
  share: Record<string, number>;
  net: Record<string, number>;
  totalSpend: number;
  settlements: Settlement[];
}

export const MEMBERS = ['Aarav', 'Diya', 'Kabir', 'Meera', 'Rohan'] as const;

export const DEFAULT_GROUP_NAME = 'Manali Snow & Secret Santa';
export const DEFAULT_BUDGET_CAP = 4500;

export const SAMPLE_EXPENSES: Expense[] = [
  {
    id: 1,
    payer: 'Aarav',
    item: 'Snowview Timber Cabin (2 Nights)',
    amount: 10500,
    participants: ['Aarav', 'Diya', 'Kabir', 'Meera', 'Rohan'],
  },
  {
    id: 2,
    payer: 'Diya',
    item: 'Solang Valley Ski & Snowboarding Gear',
    amount: 6400,
    participants: ['Aarav', 'Diya', 'Kabir', 'Rohan'],
  },
  {
    id: 3,
    payer: 'Kabir',
    item: 'Secret Santa Mystery Gift Boxes',
    amount: 3500,
    participants: ['Aarav', 'Diya', 'Kabir', 'Meera', 'Rohan'],
  },
  {
    id: 4,
    payer: 'Meera',
    item: 'Hot Chocolate & Bonfire Mulled Cider',
    amount: 1850,
    participants: ['Diya', 'Meera', 'Rohan'],
  },
  {
    id: 5,
    payer: 'Rohan',
    item: 'Heated Innova Tempo Traveller',
    amount: 4800,
    participants: ['Aarav', 'Diya', 'Kabir', 'Meera', 'Rohan'],
  },
];
