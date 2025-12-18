
export type TransactionType = 'income' | 'expense';

export interface BankAccount {
  id: string;
  name: string;
  balance: number;
  type: string;
  color: string;
  createdAt: number;
}

export interface Transaction {
  id: string;
  accountId: string;
  amount: number;
  type: TransactionType;
  category: string;
  note: string;
  date: string;
  createdAt: number;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  type: TransactionType;
}

export interface AIAdvice {
  summary: string;
  suggestions: string[];
  healthScore: number;
}

export interface AppState {
  isDemoMode: boolean;
  user: any | null;
}
