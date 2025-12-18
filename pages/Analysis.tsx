
import React, { useState, useEffect } from 'react';
import { Sparkles, BrainCircuit, Activity, CheckCircle2, AlertCircle } from 'lucide-react';
import { getFinancialAdvice } from '../geminiService';
import { DEMO_ACCOUNTS, DEMO_TRANSACTIONS } from '../constants';
import { AIAdvice } from '../types';

const Analysis: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [advice, setAdvice] = useState<AIAdvice | null>(null);

  useEffect(() => {
    const fetchAnalysis = async () => {
      setLoading(true);
      const result = await getFinancialAdvice(DEMO_ACCOUNTS, DEMO_TRANSACTIONS);
      setAdvice(result);
      setLoading(false);
    };

    fetchAnalysis();
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] space-y-4">
        <div className="relative">
          <div className="w-16 h-16 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
          <BrainCircuit className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-indigo-600" size={24} />
        </div>
        <div className="text-center">
          <p className="text-lg font-bold text-slate-900">AI 正在分析您的財務數據...</p>
          <p className="text-slate-500">這可能需要幾秒鐘時間</p>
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
          <p className="text-slate-500">基於 Gemini-3-Pro 的深度邏輯分析與個人化建議</p>
        </div>
      </div>

      {advice && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Health Score Card */}
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex flex-col items-center justify-center space-y-4 relative overflow-hidden">
             <div className="absolute top-0 right-0 p-4 opacity-5">
                <Activity size={120} />
             </div>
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

          {/* Analysis Summary */}
          <div className="md:col-span-2 bg-white p-8 rounded-3xl shadow-sm border border-slate-100 space-y-4">
            <h4 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <BrainCircuit size={20} className="text-indigo-600" />
              顧問總結
            </h4>
            <p className="text-slate-600 leading-relaxed text-sm md:text-base">
              {advice.summary}
            </p>
            <div className="flex items-center gap-4 pt-4 border-t border-slate-50">
               <div className="flex -space-x-2">
                 {[1,2,3].map(i => (
                   <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center">
                     <span className="text-[10px]">✨</span>
                   </div>
                 ))}
               </div>
               <span className="text-xs text-slate-400">AI 已根據最近 20 筆收支動向完成分析</span>
            </div>
          </div>

          {/* Action Suggestions */}
          <div className="md:col-span-3 bg-gradient-to-br from-indigo-600 to-violet-700 p-8 rounded-3xl shadow-xl text-white space-y-6">
            <div className="flex items-center justify-between">
              <h4 className="text-xl font-bold flex items-center gap-2">
                <CheckCircle2 size={24} />
                下一步行動建議
              </h4>
              <div className="px-3 py-1 bg-white/20 rounded-full text-xs backdrop-blur-sm">
                關鍵優化項
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {advice.suggestions.map((suggestion, idx) => (
                <div key={idx} className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/10 hover:bg-white/20 transition-all cursor-default">
                   <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center mb-4 font-bold">
                     {idx + 1}
                   </div>
                   <p className="text-sm leading-relaxed font-medium">
                     {suggestion}
                   </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {process.env.API_KEY === undefined && (
        <div className="bg-amber-50 border border-amber-200 p-6 rounded-2xl flex items-start gap-4">
          <AlertCircle className="text-amber-600 shrink-0" />
          <div>
            <h5 className="font-bold text-amber-900">未偵測到 API 金鑰</h5>
            <p className="text-sm text-amber-800">
              目前正以「展示模式」運行，分析結果為預設值。請在 Github Secrets 中設定 API_KEY 以啟用真實的 AI 邏輯分析功能。
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Analysis;
