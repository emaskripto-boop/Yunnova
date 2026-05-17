import { motion } from 'motion/react';
import { IMAGES } from '../constants';

export default function Banner() {
  return (
    <div className="relative w-full aspect-[21/9] rounded-2xl overflow-hidden shadow-2xl group">
      <img 
        src={IMAGES.BANNER} 
        alt="Promo Banner" 
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-4">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 0.2 }}
        >
          <span className="px-2 py-0.5 bg-yellow-500 text-black text-[10px] font-bold rounded uppercase tracking-wider mb-2 inline-block">
            Promo Terbatas
          </span>
          <h2 className="text-xl font-bold text-white leading-tight">Welcome Bonus 200%</h2>
          <p className="text-gray-300 text-xs">Daftar sekarang dan klaim bonusmu!</p>
        </motion.div>
      </div>
      
      <div className="absolute top-2 right-2 flex gap-1">
        <div className="w-1.5 h-1.5 bg-yellow-500 rounded-full" />
        <div className="w-1.5 h-1.5 bg-gray-500 rounded-full" />
        <div className="w-1.5 h-1.5 bg-gray-500 rounded-full" />
      </div>
    </div>
  );
}
