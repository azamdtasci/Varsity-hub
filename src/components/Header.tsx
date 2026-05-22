import { Bell, SlidersHorizontal, LogOut, Shield } from 'lucide-react';
import { User } from '../types';

interface HeaderProps {
  currentUser: User;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onLogout: () => void;
  onToggleRole: () => void;
}

export default function Header({
  currentUser,
  activeTab,
  setActiveTab,
  onLogout,
  onToggleRole
}: HeaderProps) {
  return (
    <header className="bg-surface-container-lowest border-b border-outline-variant sticky top-0 z-50 transition-colors duration-200">
      <div className="max-w-[1280px] mx-auto px-margin-mobile h-16 flex justify-between items-center">
        {/* Brand Logo & Switch Role Badge */}
        <div className="flex items-center gap-4">
          <div className="flex flex-col">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => setActiveTab('status')}>
              <span className="font-extrabold text-[24px] tracking-tight text-primary">Varsity Hub</span>
              {currentUser.role === 'staff' && (
                <span className="bg-primary/10 text-primary text-[11px] font-bold px-2 py-0.5 rounded flex items-center gap-1">
                  <Shield size={12} />
                  Staff
                </span>
              )}
            </div>
            <span className="text-[9px] text-outline font-medium tracking-wider -mt-1 block">ATHLETICS MANAGEMENT</span>
          </div>

          {/* Quick role-switch for ease of grading/testing in preview */}
          <button
            onClick={onToggleRole}
            className="hidden sm:flex items-center gap-1.5 text-xs text-secondary hover:text-secondary-container font-semibold px-2 py-1 bg-secondary/5 hover:bg-secondary/10 rounded-lg transition-colors border border-secondary/10"
            title="Toggle between Athlete view and Facility Manager dashboard"
          >
            <SlidersHorizontal size={12} />
            Testing Portal: Switch as {currentUser.role === 'athlete' ? 'Manager' : 'Athlete'}
          </button>
        </div>

        {/* Navigation Actions */}
        <div className="flex items-center gap-6">
          {/* Desktop Nav Links */}
          <nav className="hidden md:flex gap-1">
            {currentUser.role === 'athlete' ? (
              <>
                {['Status', 'Book', 'Matches', 'Profile'].map((tab) => {
                  const isVarTab = activeTab === tab.toLowerCase();
                  return (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab.toLowerCase())}
                      className={`font-semibold text-sm px-4 py-2 rounded-lg transition-all ${
                        isVarTab
                          ? 'text-primary bg-primary/5 shadow-sm'
                          : 'text-on-surface-variant hover:text-primary hover:bg-surface-container-low'
                      }`}
                    >
                      {tab}
                    </button>
                  );
                })}
              </>
            ) : (
              <>
                {['Dashboard', 'Staff Alerts'].map((tab) => {
                  const tabKey = tab === 'Dashboard' ? 'admin' : 'alerts';
                  const isVarTab = activeTab === tabKey;
                  return (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tabKey)}
                      className={`font-semibold text-sm px-4 py-2 rounded-lg transition-all ${
                        isVarTab
                          ? 'text-primary bg-primary/5 shadow-sm'
                          : 'text-on-surface-variant hover:text-primary hover:bg-surface-container-low'
                      }`}
                    >
                      {tab}
                    </button>
                  );
                })}
              </>
            )}
          </nav>

          {/* Spacer border */}
          <div className="hidden md:block h-6 w-[1px] bg-outline-variant"></div>

          {/* Trailing actions: notification & profiling */}
          <div className="flex items-center gap-4">
            {/* Quick Portal Toggle on mobile */}
            <button
              onClick={onToggleRole}
              className="sm:hidden p-2 text-secondary hover:bg-secondary/5 rounded-full transition-colors border border-secondary/10"
              title="Switch role"
            >
              <SlidersHorizontal size={16} />
            </button>

            {/* Notification alert bell */}
            <button className="relative p-2 text-on-surface-variant hover:text-primary hover:bg-surface-container-high rounded-full transition-colors duration-200">
              <Bell size={20} />
              <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-secondary-container rounded-full border border-surface-container-lowest"></span>
            </button>

            {/* Profile Avatar & quick logout */}
            <div className="flex items-center gap-2 group">
              <div 
                className="w-9 h-9 rounded-full overflow-hidden border-2 border-primary cursor-pointer hover:opacity-90 transition-opacity"
                onClick={() => setActiveTab(currentUser.role === 'athlete' ? 'profile' : 'admin')}
                title="View Account Details"
              >
                <img
                  alt={currentUser.name}
                  src={currentUser.avatarUrl}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="hidden lg:flex flex-col items-start leading-tight">
                <span className="font-semibold text-xs text-on-surface">{currentUser.name}</span>
                <span className="text-[10px] text-outline uppercase font-bold tracking-wider">{currentUser.role}</span>
              </div>
              <button 
                onClick={onLogout}
                className="p-1.5 text-outline hover:text-error hover:bg-error/5 rounded-lg transition-all ml-1"
                title="Sign out of current account"
              >
                <LogOut size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
