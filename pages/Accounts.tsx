
import React, { useState, useEffect } from 'react';
import { Plus, CreditCard, Trash2, Edit3, MoreVertical, Wallet, X, Loader2 } from 'lucide-react';
import { collection, query, onSnapshot, addDoc, deleteDoc, doc, serverTimestamp } from 'firebase/firestore';
import { db, auth, isOffline } from '../firebase';
import { DEMO_ACCOUNTS } from '../constants';
import { BankAccount } from '../types';

const Accounts: React.FC = () => {
  const [accounts, setAccounts] = useState<BankAccount[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [newAcc, setNewAcc] = useState({ name: '', balance: '', type: 'Savings', color: '#6366f1' });

  useEffect(() => {
    if (isOffline) {
      setAccounts(DEMO_ACCOUNTS);
      setLoading(false);
      return;
    }

    if (!db || !auth?.currentUser) return;

    const q = query(collection(db, `users/${auth.currentUser.uid}/accounts`));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as BankAccount));
      setAccounts(data);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleAddAccount = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isOffline || !db || !auth?.currentUser) return;

    try {
      await addDoc(collection(db, `users/${auth.currentUser.uid}/accounts`), {
        name: newAcc.name,
        balance: Number(newAcc.balance),
        type: newAcc.type,
        color: newAcc.color,
        createdAt: Date.now()
      });
      setShowModal(false);
      setNewAcc({ name: '', balance: '', type: 'Savings', color: '#6366f1' });
    } catch (error) {
      alert("新增失敗，請檢查資料格式。");
    }
  };

  const handleDelete = async (id: string) => {
    if (isOffline || !db || !auth?.currentUser) return;
    if (window.confirm("確定要刪除此帳戶嗎？相關資料將無法找回。")) {
      await deleteDoc(doc(db, `users/${auth.currentUser.uid}/accounts`, id));
    }
  };

  if (loading) return (
    <div className="flex items-center justify-center h-64 text-slate-400">
      <Loader2 className="animate-spin mr-2" /> 載入資產數據中...
    </div>
  );

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">銀行帳戶管理</h2>
          <p className="text-slate-500">雲端即時同步您的所有資產狀況。</p>
        </div>
        <button 
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-100"
        >
          <Plus size={18} />
          <span>新增帳戶</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {accounts.map(account => (
          <div key={account.id} className="group relative bg-white p-6 rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-all duration-300">
            <div className="flex justify-between items-start mb-6">
              <div 
                className="w-12 h-12 rounded-2xl flex items-center justify-center text-white"
                style={{ backgroundColor: account.color }}
              >
                <CreditCard size={24} />
              </div>
              <button 
                onClick={() => handleDelete(account.id)}
                className="text-slate-400 hover:text-red-500 transition-colors"
              >
                <Trash2 size={18} />
              </button>
            </div>

            <div className="space-y-1">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">{account.type}</p>
              <h3 className="text-xl font-bold text-slate-900">{account.name}</h3>
            </div>

            <div className="mt-8">
              <p className="text-xs text-slate-500">當前餘額</p>
              <p className="text-2xl font-black text-slate-900">
                NT$ {account.balance.toLocaleString()}
              </p>
            </div>
          </div>
        ))}

        <div 
          onClick={() => setShowModal(true)}
          className="border-2 border-dashed border-slate-200 p-6 rounded-3xl flex flex-col items-center justify-center space-y-3 text-slate-400 hover:border-indigo-300 hover:text-indigo-500 transition-all cursor-pointer bg-slate-50/50"
        >
          <div className="w-12 h-12 rounded-full border-2 border-current flex items-center justify-center">
            <Plus size={24} />
          </div>
          <span className="font-semibold text-sm">新增其他金融帳戶</span>
        </div>
      </div>

      {/* Add Account Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
          <div className="bg-white rounded-3xl p-8 w-full max-w-md shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold">建立新帳戶</h3>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-900"><X size={24} /></button>
            </div>
            <form onSubmit={handleAddAccount} className="space-y-4">
              <div className="space-y-1">
                <label className="text-sm font-semibold">帳戶名稱</label>
                <input 
                  type="text" required value={newAcc.name} 
                  onChange={e => setNewAcc({...newAcc, name: e.target.value})}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none" 
                  placeholder="例如：台銀活存"
                />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-semibold">初始餘額</label>
                <input 
                  type="number" required value={newAcc.balance} 
                  onChange={e => setNewAcc({...newAcc, balance: e.target.value})}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none" 
                  placeholder="0.00"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-sm font-semibold">類型</label>
                  <select 
                    value={newAcc.type} onChange={e => setNewAcc({...newAcc, type: e.target.value})}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl outline-none"
                  >
                    <option value="Savings">儲蓄</option>
                    <option value="Checking">活期</option>
                    <option value="Credit">信用卡</option>
                    <option value="Cash">現金</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-semibold">主題顏色</label>
                  <input 
                    type="color" value={newAcc.color} 
                    onChange={e => setNewAcc({...newAcc, color: e.target.value})}
                    className="w-full h-[52px] p-1 bg-slate-50 border border-slate-100 rounded-xl outline-none cursor-pointer"
                  />
                </div>
              </div>
              <button type="submit" className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold mt-4 hover:bg-indigo-700 shadow-lg shadow-indigo-100 transition-all">確認新增</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Accounts;
