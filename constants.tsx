
import React from 'react';
import { 
  Utensils, Car, ShoppingBag, Home, Heart, Lightbulb, 
  Briefcase, TrendingUp, Wallet, Coffee, Plane, Gift,
  Smartphone, Book, Shield
} from 'lucide-react';
import { BankAccount, Transaction } from './types';

export const CATEGORIES = [
  { id: 'c1', name: '餐飲飲食', icon: <Utensils size={18} />, type: 'expense', color: 'bg-orange-100 text-orange-600' },
  { id: 'c2', name: '交通通訊', icon: <Car size={18} />, type: 'expense', color: 'bg-blue-100 text-blue-600' },
  { id: 'c3', name: '日常購物', icon: <ShoppingBag size={18} />, type: 'expense', color: 'bg-pink-100 text-pink-600' },
  { id: 'c4', name: '居住房屋', icon: <Home size={18} />, type: 'expense', color: 'bg-indigo-100 text-indigo-600' },
  { id: 'c5', name: '休閒娛樂', icon: <Coffee size={18} />, type: 'expense', color: 'bg-purple-100 text-purple-600' },
  { id: 'c6', name: '醫療健康', icon: <Heart size={18} />, type: 'expense', color: 'bg-red-100 text-red-600' },
  { id: 'c7', name: '薪資收入', icon: <Briefcase size={18} />, type: 'income', color: 'bg-green-100 text-green-600' },
  { id: 'c8', name: '投資理財', icon: <TrendingUp size={18} />, type: 'income', color: 'bg-emerald-100 text-emerald-600' },
  { id: 'c9', name: '獎金津貼', icon: <Gift size={18} />, type: 'income', color: 'bg-yellow-100 text-yellow-600' },
];

// Added explicit BankAccount[] type to ensure consistency with types.ts
export const DEMO_ACCOUNTS: BankAccount[] = [
  { id: 'a1', name: '國泰世華', balance: 52000, type: 'Savings', color: '#006633', createdAt: Date.now() },
  { id: 'a2', name: '中國信託', balance: 12500, type: 'Checking', color: '#D42E24', createdAt: Date.now() - 86400000 },
  { id: 'a3', name: '現金錢包', balance: 3200, type: 'Cash', color: '#4B5563', createdAt: Date.now() - 172800000 },
];

// Added explicit Transaction[] type to fix "Type 'string' is not assignable to type 'TransactionType'" error in Analysis.tsx
export const DEMO_TRANSACTIONS: Transaction[] = [
  { id: 't1', accountId: 'a1', amount: 45000, type: 'income', category: '薪資收入', note: '12月薪資', date: '2024-12-05', createdAt: Date.now() },
  { id: 't2', accountId: 'a2', amount: 150, type: 'expense', category: '餐飲飲食', note: '午餐', date: '2024-12-06', createdAt: Date.now() },
  { id: 't3', accountId: 'a3', amount: 80, type: 'expense', category: '交通通訊', note: '捷運', date: '2024-12-06', createdAt: Date.now() },
];
