
import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Filter, 
  ArrowUpRight, 
  ArrowDownRight,
  Calendar,
  Tag,
  Download
} from 'lucide-react';
import { DEMO_TRANSACTIONS, CATEGORIES } from '../constants';
import { Transaction } from '../types';

const Transactions: React.FC = () => {
  const [transactions] = useState<Transaction[]>(DEMO_TRANSACTIONS);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-left-4 duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">財務收支記錄</h2>
          <p className="text-slate-500">追蹤每一筆資金流向，掌握開支細節。</p>
        </div>
        <div className="flex gap-2">
           <button className="flex items-center gap-2 bg-white border border-slate-200 text-slate-700 px-4 py-2 rounded-lg hover:bg-slate-50 transition-colors">
            <Download size={18} />
            <span className="md:inline hidden">匯出報表</span>
          </button>
          <button className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-100">
            <Plus size={18} />
            <span>新增收支</span>
          </button>
        </div>
      </div>

      {/* Filters bar */}
      <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex flex-wrap items-center gap-4">
        <div className="flex-1 min-w-[200px] relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="搜尋備註、分類..." 
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border-none rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
        
        <div className="flex items-center gap-2">
          <button className="px-4 py-2 text-sm bg-slate-50 text-slate-600 rounded-xl hover:bg-slate-100 flex items-center gap-2 font-medium">
            <Filter size={16} />
            篩選
          </button>
          <button className="px-4 py-2 text-sm bg-slate-50 text-slate-600 rounded-xl hover:bg-slate-100 flex items-center gap-2 font-medium">
            <Calendar size={16} />
            時間範圍
          </button>
        </div>
      </div>

      {/* Transaction Table */}
      <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 border-b border-slate-100">
              <tr>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">日期 / 備註</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">分類</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">帳戶</th>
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
                  <td className="px-6 py-4">
                    <p className="text-sm text-slate-600">國泰世華 (..1234)</p>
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
        
        {transactions.length === 0 && (
          <div className="py-20 text-center">
            <p className="text-slate-400 font-medium">尚無收支記錄</p>
            <button className="text-indigo-600 font-bold mt-2 hover:underline">立即新增第一筆</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Transactions;
