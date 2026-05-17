import { motion } from 'motion/react';
import { User, Wallet, Shield, Settings, LogOut, Mail, MessageCircle, ChevronRight } from 'lucide-react';
import type { UserProfile } from '../types';
import { auth } from '../lib/firebase';
import { CONTACT } from '../constants';

interface ProfileViewProps {
  user: UserProfile;
}

export default function ProfileView({ user }: ProfileViewProps) {
  const handleLogout = () => {
    auth.signOut();
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-6 pb-12"
    >
      {/* Header Profile */}
      <div className="bg-gradient-to-br from-yellow-500 to-orange-600 rounded-[2.5rem] p-8 text-black relative overflow-hidden shadow-xl shadow-yellow-500/10">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-3xl -mr-16 -mt-16" />
        
        <div className="flex items-center gap-4 relative z-10">
          <div className="w-20 h-20 bg-black/10 backdrop-blur-md rounded-3xl flex items-center justify-center border border-black/5 overflow-hidden">
            <User className="w-10 h-10 text-black/60" />
          </div>
          <div>
            <h2 className="text-2xl font-black uppercase tracking-tight leading-none mb-1">
              {user.displayName || 'Pemain'}
            </h2>
            <p className="text-sm font-bold opacity-70 uppercase tracking-widest">{user.email}</p>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 relative z-10">
          <div className="bg-black/5 backdrop-blur-md p-4 rounded-2xl border border-black/5">
             <p className="text-[10px] font-bold uppercase tracking-widest opacity-60 mb-1 text-black">Saldo Akun</p>
             <p className="text-xl font-black text-black">Rp {user.balance.toLocaleString()}</p>
          </div>
          <div className="bg-black/5 backdrop-blur-md p-4 rounded-2xl border border-black/5">
             <p className="text-[10px] font-bold uppercase tracking-widest opacity-60 mb-1 text-black">Status</p>
             <div className="flex items-center gap-1.5">
               <Shield className="w-4 h-4 text-black" />
               <p className="text-sm font-black text-black">VIP GOLD</p>
             </div>
          </div>
        </div>
      </div>

      {/* Menu List */}
      <div className="space-y-2">
        <h3 className="text-[10px] font-bold text-gray-500 uppercase tracking-widest px-4 mb-3">Transaksi & Dompet</h3>
        <ProfileMenuItem icon={Wallet} label="Deposit Dana" color="text-green-500" />
        <ProfileMenuItem icon={LogOut} label="Withdraw (Tarik)" color="text-red-500" rotateIcon={180} />
      </div>

      <div className="space-y-2">
        <h3 className="text-[10px] font-bold text-gray-500 uppercase tracking-widest px-4 mb-3">Pusat Bantuan</h3>
        <a href={`mailto:${CONTACT.EMAIL}`} className="block">
          <ProfileMenuItem icon={Mail} label="Email Support" sublabel={CONTACT.EMAIL} />
        </a>
        <ProfileMenuItem icon={MessageCircle} label="Live Chat" sublabel="Tersedia 24/7" />
      </div>

      <div className="space-y-2">
        <h3 className="text-[10px] font-bold text-gray-500 uppercase tracking-widest px-4 mb-3">Pengaturan</h3>
        <ProfileMenuItem icon={Settings} label="Keamanan Akun" />
        <button onClick={handleLogout} className="w-full text-left">
          <ProfileMenuItem icon={LogOut} label="Keluar Aplikasi" color="text-red-500" hideArrow />
        </button>
      </div>

      <div className="text-center pt-4">
        <p className="text-[10px] text-gray-600 font-bold uppercase tracking-widest">GamerPortal v1.0.4</p>
      </div>
    </motion.div>
  );
}

function ProfileMenuItem({ 
  icon: Icon, 
  label, 
  sublabel, 
  color = "text-gray-400", 
  rotateIcon = 0,
  hideArrow = false
}: { 
  icon: any, 
  label: string, 
  sublabel?: string, 
  color?: string,
  rotateIcon?: number,
  hideArrow?: boolean
}) {
  return (
    <div className="flex items-center gap-4 p-4 hover:bg-gray-800/30 rounded-2xl transition-colors cursor-pointer group">
      <div className="w-10 h-10 bg-gray-800 rounded-xl flex items-center justify-center border border-gray-700/50">
        <Icon className={`${color} w-5 h-5 transition-transform`} style={{ transform: `rotate(${rotateIcon}deg)` }} />
      </div>
      <div className="flex-1">
        <p className="text-sm font-bold text-white group-hover:text-yellow-500 transition-colors uppercase tracking-tight">{label}</p>
        {sublabel && <p className="text-[10px] text-gray-600 font-bold uppercase">{sublabel}</p>}
      </div>
      {!hideArrow && (
        <ChevronRight className="w-4 h-4 text-gray-700 group-hover:text-yellow-500 transition-colors" />
      )}
    </div>
  );
}
