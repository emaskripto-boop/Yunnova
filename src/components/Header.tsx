import { motion } from 'motion/react';
import { User, LogIn, UserPlus } from 'lucide-react';
import type { UserProfile } from '../types';

interface HeaderProps {
  user: UserProfile | null;
  onAuthClick: (mode: 'login' | 'register') => void;
}

export default function Header({ user, onAuthClick }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 bg-[#1a1a1a]/80 backdrop-blur-md px-4 py-3 flex items-center justify-between border-b border-gray-800">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-yellow-500 rounded-lg flex items-center justify-center">
          <span className="text-black font-black text-xl italic">G</span>
        </div>
        <h1 className="text-xl font-bold tracking-tight text-white italic">GAMER<span className="text-yellow-500">PORTAL</span></h1>
      </div>

      <div className="flex gap-2">
        {user ? (
          <div className="flex items-center gap-3 bg-gray-800/50 px-3 py-1.5 rounded-full border border-gray-700">
            <div className="text-right">
              <p className="text-[10px] text-gray-400 uppercase font-bold tracking-wider">Saldo</p>
              <p className="text-xs font-mono text-yellow-400">Rp {user.balance.toLocaleString()}</p>
            </div>
            <div className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center overflow-hidden border border-gray-600">
              <User className="w-5 h-5 text-gray-400" />
            </div>
          </div>
        ) : (
          <div className="flex gap-2">
            <button 
              onClick={() => onAuthClick('login')}
              className="flex items-center gap-1.5 px-4 py-1.5 bg-gray-800 hover:bg-gray-700 text-white rounded-full text-sm font-medium transition-colors"
            >
              <LogIn className="w-4 h-4" />
              Masuk
            </button>
            <button 
              onClick={() => onAuthClick('register')}
              className="flex items-center gap-1.5 px-4 py-1.5 bg-yellow-500 hover:bg-yellow-600 text-black rounded-full text-sm font-bold transition-colors shadow-lg shadow-yellow-500/20"
            >
              <UserPlus className="w-4 h-4" />
              Daftar
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
