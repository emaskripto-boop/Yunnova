import { motion } from 'motion/react';
import { Play } from 'lucide-react';
import type { Game } from '../types';

interface GameGridProps {
  games: Game[];
  activeCategory: string;
}

export default function GameGrid({ games, activeCategory }: GameGridProps) {
  const filteredGames = activeCategory === 'hots' 
    ? games 
    : games.filter(g => g.category === activeCategory);

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
      {filteredGames.map((game, index) => (
        <motion.div
          key={game.id}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: index * 0.05 }}
          whileHover={{ y: -5 }}
          className="bg-gray-800/40 rounded-2xl overflow-hidden border border-gray-700/50 group"
        >
          <div className="aspect-square relative overflow-hidden">
            <img 
              src={game.image} 
              alt={game.name} 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <div className="w-10 h-10 bg-yellow-500 rounded-full flex items-center justify-center text-black">
                <Play className="w-6 h-6 fill-black" />
              </div>
            </div>
            <div className="absolute top-2 left-2 px-2 py-0.5 bg-black/60 backdrop-blur-md rounded text-[10px] font-bold text-yellow-500 border border-yellow-500/30 uppercase tracking-tighter">
              Win Rate 98%
            </div>
          </div>
          <div className="p-3">
            <h3 className="text-xs font-bold text-white truncate group-hover:text-yellow-500 transition-colors uppercase tracking-tight">
              {game.name}
            </h3>
            <p className="text-[10px] text-gray-500 font-medium">Provider Pragmatic</p>
          </div>
        </motion.div>
      ))}
      
      {filteredGames.length === 0 && (
        <div className="col-span-full py-12 text-center text-gray-600">
          <p className="text-sm italic">Belum ada game di kategori ini...</p>
        </div>
      )}
    </div>
  );
}
