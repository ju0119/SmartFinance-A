
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { auth, isOffline } from '../firebase';
import { Mail, Lock, User, Wallet, ArrowRight } from 'lucide-react';

const Register: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isOffline) {
       setError('離線模式不支援新帳號註冊');
       return;
    }

    if (!auth) return;

    setLoading(true);
    setError('');
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(userCredential.user, { displayName: name });
      navigate('/');
    } catch (err: any) {
      setError('註冊失敗：' + (err.message || '請檢查資訊格式'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-white">
      <div className="hidden lg:flex lg:w-1/2 bg-slate-900 p-12 flex-col justify-between text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <div className="absolute top-0 -left-10 w-64 h-64 bg-indigo-600 rounded-full blur-[100px]"></div>
          <div className="absolute bottom-0 -right-10 w-96 h-96 bg-violet-600 rounded-full blur-[120px]"></div>
        </div>
        
        <div className="flex items-center gap-3 relative z-10">
          <Wallet size={32} className="text-indigo-500" />
          <span className="text-2xl font-bold">SmartFinance AI</span>
        </div>
        
        <div className="space-y-6 relative z-10">
          <h2 className="text-5xl font-extrabold leading-tight">
            簡單、聰明、<br />
            成就更好的生活。
          </h2>
          <p className="text-slate-400 text-lg max-w-md">
            只需幾秒鐘，開啟您的智慧理財之旅。我們保護您的數據，協助您達成財務目標。
          </p>
        </div>

        <div className="relative z-10 flex items-center gap-4 text-sm text-slate-500">
          <span>隱私優先 · AI 驅動 · 雲端同步</span>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-8 md:p-24">
        <div className="w-full max-w-md space-y-8">
          <div>
            <h3 className="text-3xl font-bold text-slate-900">建立新帳號</h3>
            <p className="text-slate-500 mt-2">加入 SmartFinance AI，開始精準理財</p>
          </div>

          <form onSubmit={handleRegister} className="space-y-6">
            {error && (
              <div className="p-4 bg-red-50 text-red-600 rounded-xl text-sm border border-red-100">
                {error}
              </div>
            )}

            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">真實姓名</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 transition-all outline-none"
                  placeholder="您的姓名"
                />
              </div>
            </div>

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
              <label className="text-sm font-semibold text-slate-700">設定密碼</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 transition-all outline-none"
                  placeholder="至少 6 位字元"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-slate-900 text-white py-3 rounded-xl font-bold hover:bg-black transition-all shadow-lg shadow-slate-200 flex items-center justify-center gap-2"
            >
              {loading ? '註冊中...' : (
                <>
                  完成註冊
                  <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>

          <p className="text-center text-slate-500 text-sm">
            已經有帳號了嗎？ <Link to="/login" className="text-indigo-600 font-bold hover:underline">返回登入</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
