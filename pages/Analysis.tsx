
import React, { useState, useEffect } from 'react';
import { Sparkles, BrainCircuit, Activity, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { collection, getDocs, query, orderBy, limit } from 'firebase/firestore';
import { db, auth, isOffline } from '../firebase';
import { getFinancialAdvice } from '../geminiService';
import { DEMO_ACCOUNTS, DEMO_TRANSACTIONS } from '../constants';
import { AIAdvice, BankAccount, Transaction } from '../types';

const Analysis: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [advice, setAdvice] = useState<AIAdvice | null>(null);

  useEffect(() => {
    const fetchAndAnalyze = async () => {
      setLoading(true);
      let activeAccounts: BankAccount[] = DEMO_ACCOUNTS;
      let activeTransactions: Transaction[] = DEMO_TRANSACTIONS;

      if (!isOffline && db && auth?.currentUser) {
        // Fetch Real Data
        const accSnap = await getDocs(collection(db, `users/${auth.currentUser.uid}/accounts`));
        const txSnap = await getDocs(query(collection(db, `users/${auth.currentUser.uid}/transactions`), orderBy('date', 'desc'), limit(20)));
        
        activeAccounts = accSnap.docs.map(d => ({ id: d.id, ...d.data() } as BankAccount));
        activeTransactions = txSnap.docs.map(d => ({ id: d.id, ...d.data() } as Transaction));
      }

      const result = await getFinancialAdvice(activeAccounts, activeTransactions);
      setAdvice(result);
      setLoading(false);
    };

    fetchAndAnalyze();
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] space-y-4">
        <div className="relative">
          <div className="w-16 h-16 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
          <BrainCircuit className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-indigo-600" size={24} />
        </div>
        <div className="text-center">
          <p className="text-lg font-bold text-slate-900">AI 正在深度診斷您的雲端數據...</p>
          <p className="text-slate-500 italic">這可能需要 3-5 秒時間來處理大數據</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-indigo-600 text-white rounded-lg">
          <Sparkles size={24} />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-900">智慧財務診斷</h2>
          <p className="text-slate-500">基於真實雲端收支動向生成的 AI 報表</p>
        </div>
      </div>

      {advice && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex flex-col items-center justify-center space-y-4 relative overflow-hidden">
             <div className="absolute top-0 right-0 p-4 opacity-5"><Activity size={120} /></div>
             <div className="relative">
               <svg className="w-32 h-32 transform -rotate-90">
                 <circle cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-slate-100" />
                 <circle 
                   cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="8" fill="transparent" 
                   strokeDasharray={364.4}
                   strokeDashoffset={364.4 - (364.4 * advice.healthScore) / 100}
                   className="text-indigo-600 transition-all duration-1000 ease-out" 
                 />
               </svg>
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                 <span className="text-3xl font-bold text-slate-900">{advice.healthScore}</span>
                 <p className="text-[10px] text-slate-500 uppercase tracking-wider font-bold">健康指數</p>
               </div>
             </div>
             <p className="text-sm font-medium text-slate-600 text-center">
               您的財務狀況目前處於 <span className="text-indigo-600 font-bold">{advice.healthScore >= 80 ? '優秀' : advice.healthScore >= 60 ? '良好' : '待加強'}</span> 狀態
             </p>
          </div>

          <div className="md:col-span-2 bg-white p-8 rounded-3xl shadow-sm border border-slate-100 space-y-4">
            <h4 className="text-lg font-bold text-slate-900 flex items-center gap-2"><BrainCircuit size={20} className="text-indigo-600" />顧問總結</h4>
            <p className="text-slate-600 leading-relaxed text-sm md:text-base">{advice.summary}</p>
          </div>

          <div className="md:col-span-3 bg-gradient-to-br from-indigo-600 to-violet-700 p-8 rounded-3xl shadow-xl text-white space-y-6">
            <h4 className="text-xl font-bold flex items-center gap-2"><CheckCircle2 size={24} />下一步行動建議</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {advice.suggestions.map((suggestion, idx) => (
                <div key={idx} className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/10">
                   <p className="text-sm leading-relaxed font-medium">{suggestion}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Analysis;
