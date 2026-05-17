import { motion } from 'motion/react';
import { CATEGORIES } from '../constants';
import * as Icons from 'lucide-react';
import { cn } from '../lib/utils';

interface CategoryMenuProps {
  active: string;
  onSelect: (id: string) => void;
}

export default function CategoryMenu({ active, onSelect }: CategoryMenuProps) {
  return (
    <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide -mx-2 px-2">
      {CATEGORIES.map((cat) => {
        const Icon = (Icons as any)[cat.icon];
        const isActive = active === cat.id;

        return (
          <button
            key={cat.id}
            onClick={() => onSelect(cat.id)}
            className="flex flex-col items-center gap-2 group min-w-[64px]"
          >
            <div className={cn(
               "w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300 relative overflow-hidden",
               isActive 
                 ? "bg-yellow-500 text-black shadow-lg shadow-yellow-500/20" 
                 : "bg-gray-800 text-gray-400 group-hover:bg-gray-700"
            )}>
              {isActive && (
                <motion.div 
                  layoutId="active-cat"
                  className="absolute inset-0 bg-yellow-500"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
              <Icon className={cn("w-6 h-6 relative z-10", isActive && "text-black")} />
            </div>
            <span className={cn(
              "text-[11px] font-bold uppercase tracking-wider transition-colors",
              isActive ? "text-yellow-500" : "text-gray-500 group-hover:text-gray-300"
            )}>
              {cat.name}
            </span>
          </button>
        );
      })}
    </div>
  );
}
