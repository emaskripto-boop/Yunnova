/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { User } from 'lucide-react';
import Header from './components/Header';
import Banner from './components/Banner';
import CategoryMenu from './components/CategoryMenu';
import GameGrid from './components/GameGrid';
import BottomNav from './components/BottomNav';
import AuthModal from './components/AuthModal';
import GameDetailModal from './components/GameDetailModal';
import ProfileView from './components/ProfileView';
import { auth, db } from './lib/firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { collection, getDocs, doc, getDoc } from 'firebase/firestore';
import type { Game, UserProfile } from './types';

export default function App() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [activeCategory, setActiveCategory] = useState('hots');
  const [activeTab, setActiveTab] = useState('beranda');
  const [games, setGames] = useState<Game[]>([]);
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        // Fetch user profile from Firestore
        const userDoc = await getDoc(doc(db, 'users', firebaseUser.uid));
        if (userDoc.exists()) {
          setUser(userDoc.data() as UserProfile);
        } else {
          setUser({
            uid: firebaseUser.uid,
            email: firebaseUser.email,
            displayName: firebaseUser.displayName,
            balance: 0,
          });
        }
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const fetchGames = async () => {
      const querySnapshot = await getDocs(collection(db, 'games'));
      const gamesList: Game[] = [];
      querySnapshot.forEach((doc) => {
        gamesList.push({ id: doc.id, ...doc.data() } as Game);
      });
      
      // If DB is empty, use mock data for initial showcase
      if (gamesList.length === 0) {
        const mockGames: Game[] = [
          { id: '1', name: 'Mahjong Ways', image: '/src/assets/images/mahjong_ways_icon_1779015026312.png', category: 'hots', provider: 'Pragmatic Play', rtp: 98.5, description: 'Game slot bertema mahjong tradisional dengan fitur scatter berganda.' },
          { id: '2', name: 'Starlight Princess', image: '/src/assets/images/starlight_princess_icon_1779015041261.png', category: 'hots', provider: 'Pragmatic Play', rtp: 97.8, description: 'Petualangan putri bintang dengan multiplikator besar.' },
          { id: '3', name: 'Gates of Olympus', image: '/src/assets/images/gates_of_olympus_icon_1779015057839.png', category: 'hots', provider: 'Pragmatic Play', rtp: 99.1, description: 'Kekuatan Dewa Zeus yang memberikan petir kemenangan.' },
          { id: '4', name: 'Sweet Bonanza', image: '/src/assets/images/sweet_bonanza_icon_1779015074471.png', category: 'slots', provider: 'Pragmatic Play', rtp: 96.5, description: 'Dunia permen manis dengan penawaran free spins.' },
          { id: '5', name: 'Mahjong Ways 2', image: '/src/assets/images/mahjong_ways_2_icon_1779016272716.png', category: 'slots', provider: 'PG Soft', rtp: 98.8, description: 'Sekuel dari Mahjong Ways yang fenomenal.' },
          { id: '6', name: 'Wild West Gold', image: '/src/assets/images/wild_west_gold_icon_1779016291965.png', category: 'slots', provider: 'Pragmatic Play', rtp: 95.5, description: 'Berburu emas di dunia koboi barat.' },
          { id: '7', name: 'Aztec Gems', image: '/src/assets/images/aztec_gems_icon_1779016308458.png', category: 'slots', provider: 'Pragmatic Play', rtp: 94.2, description: 'Permata kuno Aztec dengan multiplier otomatis.' },
          { id: '8', name: 'Joker Jewels', image: '/src/assets/images/joker_jewels_icon_1779016323966.png', category: 'slots', provider: 'Pragmatic Play', rtp: 96.1, description: 'Slot klasik dengan sentuhan joker yang ceria.' },
        ];
        setGames(mockGames);
      } else {
        setGames(gamesList);
      }
    };

    fetchGames();

    // Simulation for Live RTP updates
    const interval = setInterval(() => {
      setGames(prevGames => 
        prevGames.map(game => ({
          ...game,
          rtp: Math.min(99.9, Math.max(90, (game.rtp || 96) + (Math.random() * 0.4 - 0.2)))
        }))
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const handleOpenAuth = (mode: 'login' | 'register') => {
    setAuthMode(mode);
    setShowAuthModal(true);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0f0f0f] flex items-center justify-center">
        <motion.div 
          animate={{ scale: [1, 1.2, 1], rotate: [0, 180, 360] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="w-12 h-12 border-4 border-yellow-500 border-t-transparent rounded-full"
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0f0f0f] text-gray-100 font-sans pb-24">
      <div className="max-w-xl mx-auto min-h-screen bg-[#1a1a1a] shadow-2xl relative">
        <Header user={user} onAuthClick={handleOpenAuth} />
        
        <main className="px-4 pt-4 space-y-6">
          {activeTab === 'beranda' && (
            <>
              <Banner />
              <CategoryMenu active={activeCategory} onSelect={setActiveCategory} />
              <GameGrid games={games} activeCategory={activeCategory} onGameSelect={setSelectedGame} />
            </>
          )}

          {activeTab === 'saya' && (
            user ? (
              <ProfileView user={user} />
            ) : (
              <div className="py-20 text-center space-y-6">
                <div className="w-20 h-20 bg-gray-800 rounded-[2rem] flex items-center justify-center mx-auto opacity-50">
                  <User className="w-10 h-10 text-gray-500" />
                </div>
                <div>
                   <h3 className="text-xl font-bold text-white uppercase tracking-tighter">Akses Terbatas</h3>
                   <p className="text-sm text-gray-600 font-bold uppercase tracking-widest mt-1">Silakan masuk untuk melihat profil</p>
                </div>
                <button 
                  onClick={() => handleOpenAuth('login')}
                  className="bg-yellow-500 text-black px-8 py-3 rounded-2xl font-black uppercase tracking-widest shadow-xl shadow-yellow-500/20"
                >
                  Masuk Sekarang
                </button>
              </div>
            )
          )}

          {(activeTab !== 'beranda' && activeTab !== 'saya') && (
            <div className="py-20 text-center">
              <p className="text-gray-500 font-bold italic">Fitur {activeTab} akan segera hadir...</p>
            </div>
          )}
        </main>

        <BottomNav active={activeTab} onSelect={setActiveTab} />

        <AnimatePresence>
          {showAuthModal && (
            <AuthModal 
              mode={authMode} 
              onClose={() => setShowAuthModal(false)} 
              onSwitchMode={(mode) => setAuthMode(mode)}
            />
          )}
          {selectedGame && (
            <GameDetailModal 
              game={selectedGame} 
              onClose={() => setSelectedGame(null)} 
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

