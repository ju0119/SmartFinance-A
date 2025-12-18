
import React, { useState } from 'react';
import { User, updateProfile, updatePassword } from 'firebase/auth';
import { User as UserIcon, Lock, Mail, Save, AlertCircle, CheckCircle } from 'lucide-react';
import { isOffline } from '../firebase';

interface SettingsProps {
  user: User;
}

const Settings: React.FC<SettingsProps> = ({ user }) => {
  const [displayName, setDisplayName] = useState(user.displayName || '');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [status, setStatus] = useState<{ type: 'success' | 'error', message: string } | null>(null);
  const [loading, setLoading] = useState(false);

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isOffline) {
      setStatus({ type: 'error', message: '離線模式無法更新帳戶資料。' });
      return;
    }

    setLoading(true);
    setStatus(null);
    try {
      await updateProfile(user, { displayName });
      setStatus({ type: 'success', message: '個人資料已成功更新！' });
    } catch (err: any) {
      setStatus({ type: 'error', message: '更新失敗：' + (err.message || '請稍後再試') });
    } finally {
      setLoading(false);
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      setStatus({ type: 'error', message: '兩次輸入的密碼不一致。' });
      return;
    }

    if (isOffline) {
      setStatus({ type: 'error', message: '離線模式無法變更密碼。' });
      return;
    }

    setLoading(true);
    setStatus(null);
    try {
      await updatePassword(user, newPassword);
      setNewPassword('');
      setConfirmPassword('');
      setStatus({ type: 'success', message: '密碼已成功變更！' });
    } catch (err: any) {
      setStatus({ type: 'error', message: '變更失敗：' + (err.message || '您可能需要重新登入才能執行此操作') });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">帳戶設定</h2>
        <p className="text-slate-500">管理您的個人資訊與安全性設定。</p>
      </div>

      {status && (
        <div className={`p-4 rounded-xl border flex items-center gap-3 ${
          status.type === 'success' ? 'bg-green-50 border-green-100 text-green-700' : 'bg-red-50 border-red-100 text-red-700'
        }`}>
          {status.type === 'success' ? <CheckCircle size={20} /> : <AlertCircle size={20} />}
          <p className="text-sm font-medium">{status.message}</p>
        </div>
      )}

      {/* Profile Section */}
      <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-slate-100 space-y-6">
        <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
          <UserIcon size={20} className="text-indigo-600" />
          個人基本資料
        </h3>
        
        <form onSubmit={handleUpdateProfile} className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">電子郵件 (不可變更)</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
              <input
                type="text"
                disabled
                value={user.email || ''}
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-xl text-slate-400 cursor-not-allowed"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">顯示名稱</label>
            <div className="relative">
              <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input
                type="text"
                required
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                placeholder="請輸入您的姓名"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex items-center gap-2 bg-indigo-600 text-white px-6 py-2.5 rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-md shadow-indigo-100"
          >
            <Save size={18} />
            {loading ? '儲存中...' : '儲存更改'}
          </button>
        </form>
      </div>

      {/* Password Section */}
      <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-slate-100 space-y-6">
        <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
          <Lock size={20} className="text-indigo-600" />
          更改安全性密碼
        </h3>
        
        <form onSubmit={handleChangePassword} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">新密碼</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input
                  type="password"
                  required
                  minLength={6}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                  placeholder="輸入新密碼"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">確認新密碼</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input
                  type="password"
                  required
                  minLength={6}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                  placeholder="再次確認新密碼"
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="bg-slate-900 text-white px-6 py-2.5 rounded-xl font-bold hover:bg-black transition-all shadow-md shadow-slate-100"
          >
            {loading ? '處理中...' : '更新密碼'}
          </button>
        </form>
      </div>

      {/* Account Deletion Area (Placeholder) */}
      <div className="p-8 border-2 border-dashed border-red-100 rounded-3xl flex flex-col items-center justify-center space-y-3 bg-red-50/30">
        <p className="text-red-800 font-bold">危險區域</p>
        <p className="text-xs text-red-600 text-center">刪除帳戶將永久移除所有財務數據且無法恢復。</p>
        <button className="text-sm font-bold text-red-600 border border-red-200 px-4 py-2 rounded-lg hover:bg-red-600 hover:text-white transition-all">
          永久刪除帳戶
        </button>
      </div>
    </div>
  );
};

export default Settings;
