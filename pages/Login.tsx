
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth, isOffline } from '../firebase';
import { Mail, Lock, Wallet, ArrowRight } from 'lucide-react';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isOffline) {
       navigate('/');
       return;
    }
    
    if (!auth) return;

    setLoading(true);
    setError('');
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate('/');
    } catch (err: any) {
      setError('登入失敗：' + (err.message || '請檢查信箱與密碼'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-white">
      {/* Left side: Branding */}
      <div className="hidden md:flex md:w-1/2 bg-indigo-600 p-12 flex-col justify-between text-white">
        <div className="flex items-center gap-3">
          <Wallet size={32} />
          <span className="text-2xl font-bold">SmartFinance AI</span>
        </div>
        
        <div className="space-y-6">
          <h2 className="text-5xl font-extrabold leading-tight">
            掌控您的財富，<br />
            預見智慧未來。
          </h2>
          <p className="text-indigo-100 text-lg max-w-md">
            整合 Gemini AI 技術，為您提供最精準的理財建議與自動化報表。
          </p>
        </div>

        <div className="flex items-center gap-4 text-sm text-indigo-200">
          <span>© 2024 SmartFinance AI Inc.</span>
        </div>
      </div>

      {/* Right side: Form */}
      <div className="flex-1 flex items-center justify-center p-8 md:p-24 bg-slate-50 md:bg-white">
        <div className="w-full max-w-md space-y-8">
          <div className="md:hidden flex items-center gap-2 mb-8 text-indigo-600">
            <Wallet size={28} />
            <span className="text-xl font-bold">SmartFinance AI</span>
          </div>

          <div>
            <h3 className="text-3xl font-bold text-slate-900">歡迎回來</h3>
            <p className="text-slate-500 mt-2">請輸入您的帳號密碼以開始管理財務</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            {error && (
              <div className="p-4 bg-red-50 text-red-600 rounded-xl text-sm border border-red-100">
                {error}
              </div>
            )}

            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">電子郵件</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 transition-all outline-none"
                  placeholder="name@example.com"
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between">
                <label className="text-sm font-semibold text-slate-700">密碼</label>
                <a href="#" className="text-xs text-indigo-600 font-semibold hover:underline">忘記密碼？</a>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 transition-all outline-none"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100 flex items-center justify-center gap-2"
            >
              {loading ? '登入中...' : (
                <>
                  登入系統
                  <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>

          <p className="text-center text-slate-500 text-sm">
            還沒有帳號嗎？ <Link to="/register" className="text-indigo-600 font-bold hover:underline">立即註冊</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
