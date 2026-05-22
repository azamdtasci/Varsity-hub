import { BarChart2, Calendar, Users, User, ShieldAlert } from 'lucide-react';
import { User as UserType } from '../types';

interface BottomNavProps {
  currentUser: UserType;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function BottomNav({ currentUser, activeTab, setActiveTab }: BottomNavProps) {
  const isAthlete = currentUser.role === 'athlete';

  return (
    <nav className="md:hidden fixed bottom-0 left-0 w-full z-40 bg-surface-container-lowest border-t border-outline-variant px-4 py-2 pb-safe shadow-[0_-4px_16px_rgba(0,0,0,0.04)] flex justify-around items-center rounded-t-xl transition-all">
      {isAthlete ? (
        <>
          {/* Status Tab */}
          <button
            onClick={() => setActiveTab('status')}
            className={`flex flex-col items-center justify-center gap-1 flex-1 py-1 transition-all ${
              activeTab === 'status' ? 'text-primary scale-105' : 'text-on-surface-variant opacity-70'
            }`}
          >
            <BarChart2 size={18} className={activeTab === 'status' ? 'stroke-[2.5px]' : ''} />
            <span className="text-[10px] font-bold tracking-tight">Status</span>
          </button>

          {/* Book Tab */}
          <button
            onClick={() => setActiveTab('book')}
            className={`flex flex-col items-center justify-center gap-1 flex-1 py-1 transition-all ${
              activeTab === 'book' ? 'text-primary scale-105' : 'text-on-surface-variant opacity-70'
            }`}
          >
            <Calendar size={18} className={activeTab === 'book' ? 'stroke-[2.5px]' : ''} />
            <span className="text-[10px] font-bold tracking-tight">Book</span>
          </button>

          {/* Matches Tab */}
          <button
            onClick={() => setActiveTab('matches')}
            className={`flex flex-col items-center justify-center gap-1 flex-1 py-1 transition-all ${
              activeTab === 'matches' ? 'text-primary scale-105' : 'text-on-surface-variant opacity-70'
            }`}
          >
            <Users size={18} className={activeTab === 'matches' ? 'stroke-[2.5px]' : ''} />
            <span className="text-[10px] font-bold tracking-tight">Matches</span>
          </button>

          {/* Profile Tab */}
          <button
            onClick={() => setActiveTab('profile')}
            className={`flex flex-col items-center justify-center gap-1 flex-1 py-1 transition-all ${
              activeTab === 'profile' ? 'text-primary scale-105' : 'text-on-surface-variant opacity-70'
            }`}
          >
            <User size={18} className={activeTab === 'profile' ? 'stroke-[2.5px]' : ''} />
            <span className="text-[10px] font-bold tracking-tight">Profile</span>
          </button>
        </>
      ) : (
        <>
          {/* Admin Dashboard Tab */}
          <button
            onClick={() => setActiveTab('admin')}
            className={`flex flex-col items-center justify-center gap-1 flex-1 py-1 transition-all ${
              activeTab === 'admin' ? 'text-primary scale-105' : 'text-on-surface-variant opacity-70'
            }`}
          >
            <BarChart2 size={18} className={activeTab === 'admin' ? 'stroke-[2.5px]' : ''} />
            <span className="text-[10px] font-bold tracking-tight">Dashboard</span>
          </button>

          {/* Staff Alerts Tab */}
          <button
            onClick={() => setActiveTab('alerts')}
            className={`flex flex-col items-center justify-center gap-1 flex-1 py-1 transition-all ${
              activeTab === 'alerts' ? 'text-primary scale-105' : 'text-on-surface-variant opacity-70'
            }`}
          >
            <ShieldAlert size={18} className={activeTab === 'alerts' ? 'stroke-[2.5px]' : ''} />
            <span className="text-[10px] font-bold tracking-tight">Staff Alerts</span>
          </button>
        </>
      )}
    </nav>
  );
}
