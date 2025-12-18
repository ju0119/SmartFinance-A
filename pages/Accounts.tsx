
import React, { useState } from 'react';
import { Plus, CreditCard, Trash2, Edit3, MoreVertical, Wallet } from 'lucide-react';
import { DEMO_ACCOUNTS } from '../constants';
import { BankAccount } from '../types';

const Accounts: React.FC = () => {
  const [accounts, setAccounts] = useState<BankAccount[]>(DEMO_ACCOUNTS);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">銀行帳戶管理</h2>
          <p className="text-slate-500">管理您的銀行存款、信用卡與現金資產。</p>
        </div>
        <button className="flex items-center gap-2 bg-slate-900 text-white px-4 py-2 rounded-lg hover:bg-black transition-colors">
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
              <button className="text-slate-400 hover:text-slate-900 transition-colors">
                <MoreVertical size={20} />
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

            <div className="absolute bottom-6 right-6 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <button className="p-2 bg-slate-50 text-slate-600 rounded-lg hover:bg-indigo-50 hover:text-indigo-600 transition-colors">
                <Edit3 size={16} />
              </button>
              <button className="p-2 bg-slate-50 text-slate-600 rounded-lg hover:bg-red-50 hover:text-red-600 transition-colors">
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}

        {/* Empty State / Add Card */}
        <div className="border-2 border-dashed border-slate-200 p-6 rounded-3xl flex flex-col items-center justify-center space-y-3 text-slate-400 hover:border-indigo-300 hover:text-indigo-500 transition-all cursor-pointer bg-slate-50/50">
          <div className="w-12 h-12 rounded-full border-2 border-current flex items-center justify-center">
            <Plus size={24} />
          </div>
          <span className="font-semibold text-sm">新增其他金融帳戶</span>
        </div>
      </div>

      {/* Asset Summary */}
      <div className="bg-indigo-900 rounded-3xl p-8 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <Wallet size={160} />
        </div>
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div>
            <h4 className="text-indigo-200 font-bold mb-2">流動性分析</h4>
            <p className="text-2xl font-bold max-w-md leading-tight">
              您的資金主要分佈於 <span className="text-white underline decoration-indigo-400">儲蓄帳戶</span>，具有良好的抗風險能力。
            </p>
          </div>
          <div className="flex gap-4">
            <div className="bg-white/10 backdrop-blur-md px-6 py-4 rounded-2xl border border-white/10 text-center">
              <p className="text-xs text-indigo-300 font-bold mb-1">活期比率</p>
              <p className="text-xl font-bold">82%</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md px-6 py-4 rounded-2xl border border-white/10 text-center">
              <p className="text-xs text-indigo-300 font-bold mb-1">投資配置</p>
              <p className="text-xl font-bold">18%</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Accounts;
