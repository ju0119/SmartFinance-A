
import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, Wallet, ArrowUpRight, Plus, Loader2 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { collection, query, onSnapshot, orderBy, limit } from 'firebase/firestore';
import { db, auth, isOffline } from '../firebase';
import { DEMO_ACCOUNTS, DEMO_TRANSACTIONS } from '../constants';
import { BankAccount, Transaction } from '../types';
import { Link } from 'react-router-dom';

const Dashboard: React.FC = () => {
  const [accounts, setAccounts] = useState<BankAccount[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isOffline) {
      setAccounts(DEMO_ACCOUNTS);
      setTransactions(DEMO_TRANSACTIONS);
      setLoading(false);
      return;
    }

    if (!db || !auth?.currentUser) return;

    // Listen to Accounts
    const qAcc = query(collection(db, `users/${auth.currentUser.uid}/accounts`));
    const unsubAcc = onSnapshot(qAcc, (snap) => {
      setAccounts(snap.docs.map(d => ({ id: d.id, ...d.data() } as BankAccount)));
    });

    // Listen to Transactions
    const qTx = query(
      collection(db, `users/${auth.currentUser.uid}/transactions`),
      orderBy('date', 'desc'),
      limit(5)
    );
    const unsubTx = onSnapshot(qTx, (snap) => {
      setTransactions(snap.docs.map(d => ({ id: d.id, ...d.data() } as Transaction)));
      setLoading(false);
    });

    return () => { unsubAcc(); unsubTx(); };
  }, []);

  const totalBalance = accounts.reduce((acc, curr) => acc + curr.balance, 0);
  const monthlyIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((acc, curr) => acc + curr.amount, 0);
  const monthlyExpense = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, curr) => acc + curr.amount, 0);

  // Simplified chart data based on loaded transactions
  const chartData = [
    { name: '目前概況', 收入: monthlyIncome, 支出: monthlyExpense },
  ];

  if (loading) return (
    <div className="flex flex-col items-center justify-center h-screen space-y-4">
      <Loader2 className="animate-spin text-indigo-600" size={40} />
      <p className="text-slate-500 font-medium">正在從雲端同步您的財務數據...</p>
    </div>
  );

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">財務總覽</h2>
          <p className="text-slate-500">歡迎回來，這是您最新的雲端資產報告。</p>
        </div>
        <Link 
          to="/transactions"
          className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200"
        >
          <Plus size={18} />
          <span>新增記錄</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600">
              <Wallet size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500">雲端總資產</p>
              <h3 className="text-2xl font-bold text-slate-900">NT$ {totalBalance.toLocaleString()}</h3>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center text-green-600">
              <TrendingUp size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500">累計收入</p>
              <h3 className="text-2xl font-bold text-slate-900 text-green-600">+ NT$ {monthlyIncome.toLocaleString()}</h3>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center text-red-600">
              <TrendingDown size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500">累計支出</p>
              <h3 className="text-2xl font-bold text-slate-900 text-red-600">- NT$ {monthlyExpense.toLocaleString()}</h3>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h4 className="font-bold text-slate-900 mb-6">收支分析</h4>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip cursor={{fill: '#f8fafc'}} contentStyle={{borderRadius: '12px', border: 'none'}} />
                <Bar dataKey="收入" fill="#10b981" radius={[4, 4, 0, 0]} barSize={40} />
                <Bar dataKey="支出" fill="#ef4444" radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex justify-between items-center mb-6">
            <h4 className="font-bold text-slate-900">最新活動</h4>
            <Link to="/transactions" className="text-indigo-600 text-xs font-semibold hover:underline">查看全部</Link>
          </div>
          <div className="space-y-4">
            {transactions.length === 0 ? (
              <p className="text-center py-8 text-slate-400 text-sm italic">尚無雲端交易記錄</p>
            ) : transactions.map(t => (
              <div key={t.id} className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${t.type === 'income' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                    <ArrowUpRight size={18} className={t.type === 'expense' ? 'rotate-90' : ''} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900 truncate max-w-[120px]">{t.category}</p>
                    <p className="text-xs text-slate-500">{t.date}</p>
                  </div>
                </div>
                <p className={`text-sm font-bold ${t.type === 'income' ? 'text-green-600' : 'text-slate-900'}`}>
                  {t.type === 'income' ? '+' : '-'} {t.amount}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
