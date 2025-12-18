
import React, { useState, useEffect } from 'react';
import { 
  Plus, Search, Filter, ArrowUpRight, ArrowDownRight, 
  Calendar, Tag, Download, X, Loader2 
} from 'lucide-react';
import { collection, query, onSnapshot, addDoc, orderBy, limit } from 'firebase/firestore';
import { db, auth, isOffline } from '../firebase';
import { DEMO_TRANSACTIONS, CATEGORIES } from '../constants';
import { Transaction } from '../types';

const Transactions: React.FC = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [newTx, setNewTx] = useState({ 
    amount: '', type: 'expense', category: '餐飲飲食', note: '', date: new Date().toISOString().split('T')[0] 
  });

  useEffect(() => {
    if (isOffline) {
      setTransactions(DEMO_TRANSACTIONS);
      setLoading(false);
      return;
    }

    if (!db || !auth?.currentUser) return;

    const q = query(
      collection(db, `users/${auth.currentUser.uid}/transactions`),
      orderBy('date', 'desc'),
      limit(50)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Transaction));
      setTransactions(data);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleAddTx = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isOffline || !db || !auth?.currentUser) return;

    try {
      await addDoc(collection(db, `users/${auth.currentUser.uid}/transactions`), {
        ...newTx,
        amount: Number(newTx.amount),
        createdAt: Date.now()
      });
      setShowModal(false);
      setNewTx({ amount: '', type: 'expense', category: '餐飲飲食', note: '', date: new Date().toISOString().split('T')[0] });
    } catch (error) {
      alert("儲存失敗，請檢查資料。");
    }
  };

  if (loading) return (
    <div className="flex items-center justify-center h-64 text-slate-400">
      <Loader2 className="animate-spin mr-2" /> 讀取雲端記錄中...
    </div>
  );

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-left-4 duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">財務收支記錄</h2>
          <p className="text-slate-500">所有數據已透過雲端加密存儲。</p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => setShowModal(true)}
            className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-100"
          >
            <Plus size={18} />
            <span>新增收支</span>
          </button>
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 border-b border-slate-100">
              <tr>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">日期 / 備註</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">分類</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider text-right">金額</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {transactions.map((t) => (
                <tr key={t.id} className="hover:bg-slate-50/80 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${t.type === 'income' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                        {t.type === 'income' ? <ArrowUpRight size={20} /> : <ArrowDownRight size={20} />}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-900">{t.note || '未命名記錄'}</p>
                        <p className="text-xs text-slate-500">{t.date}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-600">
                      <Tag size={12} />
                      {t.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <p className={`text-sm font-black ${t.type === 'income' ? 'text-green-600' : 'text-slate-900'}`}>
                      {t.type === 'income' ? '+' : '-'} NT$ {t.amount.toLocaleString()}
                    </p>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Transaction Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
          <div className="bg-white rounded-3xl p-8 w-full max-w-md shadow-2xl animate-in slide-in-from-bottom-8 duration-300">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold">記錄一筆新收支</h3>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-900"><X size={24} /></button>
            </div>
            <form onSubmit={handleAddTx} className="space-y-4">
              <div className="flex bg-slate-100 p-1 rounded-xl">
                <button 
                  type="button" onClick={() => setNewTx({...newTx, type: 'expense'})}
                  className={`flex-1 py-2 rounded-lg font-bold transition-all ${newTx.type === 'expense' ? 'bg-white shadow-sm text-red-600' : 'text-slate-500'}`}
                >支出</button>
                <button 
                  type="button" onClick={() => setNewTx({...newTx, type: 'income'})}
                  className={`flex-1 py-2 rounded-lg font-bold transition-all ${newTx.type === 'income' ? 'bg-white shadow-sm text-green-600' : 'text-slate-500'}`}
                >收入</button>
              </div>
              <div className="space-y-1">
                <label className="text-sm font-semibold">金額 (NT$)</label>
                <input 
                  type="number" required value={newTx.amount} 
                  onChange={e => setNewTx({...newTx, amount: e.target.value})}
                  className="w-full px-4 py-4 bg-slate-50 border-none rounded-xl text-2xl font-black outline-none focus:ring-2 focus:ring-indigo-500" 
                  placeholder="0"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-sm font-semibold">分類</label>
                  <select 
                    value={newTx.category} onChange={e => setNewTx({...newTx, category: e.target.value})}
                    className="w-full px-4 py-3 bg-slate-50 border-none rounded-xl outline-none"
                  >
                    {CATEGORIES.filter(c => c.type === newTx.type).map(c => (
                      <option key={c.id} value={c.name}>{c.name}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-semibold">日期</label>
                  <input 
                    type="date" required value={newTx.date} 
                    onChange={e => setNewTx({...newTx, date: e.target.value})}
                    className="w-full px-4 py-3 bg-slate-50 border-none rounded-xl outline-none"
                  />
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-sm font-semibold">備註</label>
                <input 
                  type="text" value={newTx.note} 
                  onChange={e => setNewTx({...newTx, note: e.target.value})}
                  className="w-full px-4 py-3 bg-slate-50 border-none rounded-xl outline-none" 
                  placeholder="寫點什麼..."
                />
              </div>
              <button type="submit" className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold mt-4 hover:bg-indigo-700 transition-all">儲存記錄</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Transactions;
