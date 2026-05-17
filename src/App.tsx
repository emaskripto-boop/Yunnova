/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Header from './components/Header';
import Banner from './components/Banner';
import CategoryMenu from './components/CategoryMenu';
import GameGrid from './components/GameGrid';
import BottomNav from './components/BottomNav';
import AuthModal from './components/AuthModal';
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
  const [games, setGames] = useState<Game[]>([]);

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
          { id: '1', name: 'Mahjong Ways', image: '/src/assets/images/mahjong_ways_icon_1779015026312.png', category: 'hots' },
          { id: '2', name: 'Starlight Princess', image: '/src/assets/images/starlight_princess_icon_1779015041261.png', category: 'hots' },
          { id: '3', name: 'Gates of Olympus', image: '/src/assets/images/gates_of_olympus_icon_1779015057839.png', category: 'hots' },
          { id: '4', name: 'Sweet Bonanza', image: '/src/assets/images/sweet_bonanza_icon_1779015074471.png', category: 'slots' },
        ];
        setGames(mockGames);
      } else {
        setGames(gamesList);
      }
    };

    fetchGames();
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
          <Banner />
          <CategoryMenu active={activeCategory} onSelect={setActiveCategory} />
          <GameGrid games={games} activeCategory={activeCategory} />
        </main>

        <BottomNav />

        <AnimatePresence>
          {showAuthModal && (
            <AuthModal 
              mode={authMode} 
              onClose={() => setShowAuthModal(false)} 
              onSwitchMode={(mode) => setAuthMode(mode)}
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

