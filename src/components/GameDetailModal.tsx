import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Play, Info, Star, ShieldCheck, Flame } from 'lucide-react';
import type { Game } from '../types';

interface GameDetailModalProps {
  game: Game;
  onClose: () => void;
}

export default function GameDetailModal({ game, onClose }: GameDetailModalProps) {
  const [isSpinning, setIsSpinning] = useState(false);

  const handlePlayDemo = () => {
    setIsSpinning(true);
    setTimeout(() => {
      setIsSpinning(false);
      alert('Demo Mode: Anda mendapatkan Jackpot Virtual! Daftarkan akun untuk bermain sungguhan.');
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/80 backdrop-blur-md" 
      />
      
      <motion.div
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className="relative w-full max-w-lg bg-[#1a1a1a] border-t sm:border border-gray-800 rounded-t-[2.5rem] sm:rounded-[2.5rem] p-6 sm:p-8 shadow-2xl overflow-hidden"
      >
        {/* Glow effect */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-1 bg-gradient-to-r from-transparent via-yellow-500 to-transparent" />

        <button 
          onClick={onClose}
          className="absolute top-6 right-6 p-2 text-gray-500 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex flex-col sm:flex-row gap-6 mb-8">
          <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-3xl overflow-hidden shadow-2xl border-4 border-gray-800 shrink-0 mx-auto sm:mx-0">
             <img 
               src={game.image} 
               alt={game.name} 
               className="w-full h-full object-cover"
               referrerPolicy="no-referrer"
             />
          </div>
          
          <div className="flex-1 text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start gap-2 mb-2">
              <span className="px-2 py-0.5 bg-yellow-500/10 text-yellow-500 text-[10px] font-black rounded border border-yellow-500/20 uppercase tracking-tighter">
                Highly Recommended
              </span>
              <div className="flex text-yellow-500">
                <Star className="w-3 h-3 fill-yellow-500" />
                <Star className="w-3 h-3 fill-yellow-500" />
                <Star className="w-3 h-3 fill-yellow-500" />
                <Star className="w-3 h-3 fill-yellow-500" />
                <Star className="w-3 h-3 fill-yellow-500" />
              </div>
            </div>
            
            <h2 className="text-3xl font-black text-white uppercase tracking-tighter leading-none mb-1">
              {game.name}
            </h2>
            <p className="text-gray-500 font-bold uppercase text-xs tracking-widest mb-4">
              Provider: {game.provider || 'Pragmatic Play'}
            </p>

            <div className="flex items-center justify-center sm:justify-start gap-6">
              <div className="text-center sm:text-left">
                <p className="text-[10px] text-gray-600 font-bold uppercase tracking-widest">Live RTP</p>
                <p className="text-xl font-black text-green-500">{game.rtp || 98.5}%</p>
              </div>
              <div className="w-px h-8 bg-gray-800" />
              <div className="text-center sm:text-left">
                <p className="text-[10px] text-gray-600 font-bold uppercase tracking-widest">Volatility</p>
                <p className="text-xl font-black text-orange-500">HIGH</p>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-gray-900/50 rounded-2xl p-4 border border-gray-800">
            <div className="flex items-center gap-2 mb-2">
              <Info className="w-4 h-4 text-yellow-500" />
              <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Tentang Game</h4>
            </div>
            <p className="text-sm text-gray-300 leading-relaxed">
              {game.description || 'Nikmati sensasi bermain slot kelas dunia dengan peluang kemenangan (RTP) tertinggi. Nikmati fitur scatter, free spin, dan multiplikator tak terbatas.'}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
             <div className="flex items-center gap-3 bg-gray-900/30 p-3 rounded-xl border border-gray-800/50">
               <ShieldCheck className="w-5 h-5 text-blue-400" />
               <span className="text-[10px] font-bold text-gray-400 uppercase leading-tight">Terlindungi & Aman</span>
             </div>
             <div className="flex items-center gap-3 bg-gray-900/30 p-3 rounded-xl border border-gray-800/50">
               <Flame className="w-5 h-5 text-red-500" />
               <span className="text-[10px] font-bold text-gray-400 uppercase leading-tight">Paling Ramai</span>
             </div>
          </div>

          <button
            onClick={handlePlayDemo}
            disabled={isSpinning}
            className="w-full relative group h-16 bg-yellow-500 hover:bg-yellow-600 disabled:opacity-50 rounded-2xl overflow-hidden transition-all shadow-xl shadow-yellow-500/20"
          >
            <AnimatePresence mode="wait">
              {isSpinning ? (
                 <motion.div 
                   key="spinning"
                   initial={{ opacity: 0 }}
                   animate={{ opacity: 1 }}
                   exit={{ opacity: 0 }}
                   className="absolute inset-0 flex items-center justify-center bg-yellow-600"
                 >
                    <motion.div 
                      animate={{ rotate: 360 }}
                      transition={{ repeat: Infinity, duration: 0.5, ease: "linear" }}
                      className="w-8 h-8 border-4 border-black border-t-transparent rounded-full"
                    />
                 </motion.div>
              ) : (
                <motion.div 
                  key="content"
                  className="flex items-center justify-center gap-3 h-full"
                >
                  <Play className="w-6 h-6 text-black fill-black" />
                  <span className="text-black font-black uppercase tracking-widest text-lg">Main Sekarang</span>
                </motion.div>
              )}
            </AnimatePresence>
          </button>
        </div>
      </motion.div>
    </div>
  );
}
