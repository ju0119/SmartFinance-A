
import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  CreditCard, 
  ArrowLeftRight, 
  BarChart3, 
  Settings as SettingsIcon,
  LogOut,
  Wallet
} from 'lucide-react';
import { auth } from '../firebase';
import { signOut } from 'firebase/auth';

const Sidebar: React.FC = () => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    if (auth) {
      await signOut(auth);
    }
    navigate('/login');
  };

  const navItems = [
    { to: '/', icon: <LayoutDashboard size={20} />, label: '儀表板' },
    { to: '/accounts', icon: <CreditCard size={20} />, label: '銀行帳戶' },
    { to: '/transactions', icon: <ArrowLeftRight size={20} />, label: '財務記錄' },
    { to: '/analysis', icon: <BarChart3 size={20} />, label: 'AI 報表' },
    { to: '/settings', icon: <SettingsIcon size={20} />, label: '帳戶設定' },
  ];

  return (
    <div className="hidden md:flex flex-col w-64 bg-white border-r border-slate-200 fixed h-full z-30">
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white">
          <Wallet size={24} />
        </div>
        <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
          SmartFinance
        </h1>
      </div>

      <nav className="flex-1 px-4 mt-4">
        <ul className="space-y-2">
          {navItems.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                className={({ isActive }) => `
                  flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200
                  ${isActive 
                    ? 'bg-indigo-50 text-indigo-700 font-semibold' 
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}
                `}
              >
                {item.icon}
                <span>{item.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="p-4 border-t border-slate-100">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 w-full rounded-lg text-slate-600 hover:bg-red-50 hover:text-red-600 transition-all duration-200"
        >
          <LogOut size={20} />
          <span>登出系統</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
