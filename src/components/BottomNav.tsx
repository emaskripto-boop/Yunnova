import { Home, Wallet, Users, Megaphone, User } from 'lucide-react';
import { cn } from '../lib/utils';

const NAV_ITEMS = [
  { id: 'beranda', name: 'Beranda', icon: Home },
  { id: 'deposit', name: 'Deposit', icon: Wallet },
  { id: 'agen', name: 'Agen', icon: Users },
  { id: 'promosi', name: 'Promosi', icon: Megaphone },
  { id: 'saya', name: 'Saya', icon: User },
];

interface BottomNavProps {
  active: string;
  onSelect: (id: string) => void;
}

export default function BottomNav({ active, onSelect }: BottomNavProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50">
      <div className="max-w-xl mx-auto px-4 pb-4">
        <div className="bg-[#1a1a1a]/90 backdrop-blur-xl border border-white/10 rounded-3xl p-2 flex justify-around shadow-2xl shadow-black">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = active === item.id;

            return (
              <button
                key={item.id}
                onClick={() => onSelect(item.id)}
                className="flex flex-col items-center gap-1.5 p-2 px-4 transition-all relative group"
              >
                {isActive && (
                  <div className="absolute inset-0 bg-yellow-500/10 rounded-2xl scale-110 blur-sm" />
                )}
                <Icon className={cn(
                  "w-6 h-6 transition-transform duration-300",
                  isActive ? "text-yellow-500 scale-110" : "text-gray-500 group-hover:text-gray-300"
                )} />
                <span className={cn(
                  "text-[10px] font-bold uppercase tracking-wider transition-colors",
                  isActive ? "text-yellow-500" : "text-gray-600 group-hover:text-gray-400"
                )}>
                  {item.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
