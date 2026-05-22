import { useState, useEffect } from 'react';
import { 
  CheckCircle, 
  Smile, 
  Award, 
  Flame, 
  Calendar, 
  LogOut, 
  ShieldCheck, 
  Lock, 
  Clock, 
  X,
  CreditCard,
  UserCheck
} from 'lucide-react';
import { User, Booking, NotificationPreferences } from '../types';

interface ProfileViewProps {
  currentUser: User;
  bookings: Booking[];
  onCancelBooking: (bookingId: string) => void;
  onLogout: () => void;
}

export default function ProfileView({
  currentUser,
  bookings,
  onCancelBooking,
  onLogout
}: ProfileViewProps) {
  // Medical Checklist interactive state
  const [checklist, setChecklist] = useState([
    { id: 'c1', label: 'Completed Annual Physical Exam', checked: true },
    { id: 'c2', label: 'Signed Collegiate Liability Waiver', checked: true },
    { id: 'c3', label: 'Submitted Emergency Contact Card', checked: false },
    { id: 'c4', label: 'Concussion Safety Test verified', checked: false },
  ]);

  // Reactive verification clearance score
  const [clearanceScore, setClearanceScore] = useState(50);

  useEffect(() => {
    const checkedCount = checklist.filter(c => c.checked).length;
    setChecklist(prev => prev); // keep static reference
    setClearanceScore(Math.round((checkedCount / checklist.length) * 100));
  }, [checklist]);

  // Push toggle Checklist updates
  const handleCheckToggle = (id: string) => {
    setChecklist(prev => prev.map(item => {
      if (item.id === id) {
        return { ...item, checked: !item.checked };
      }
      return item;
    }));
  };

  // Preference switches
  const [preferences, setPreferences] = useState<NotificationPreferences>({
    bookingReminders: true,
    matchInvitations: true,
    facilityUpdates: false,
    promotionalEvents: false
  });

  const togglePreference = (key: keyof NotificationPreferences) => {
    setPreferences(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  return (
    <div className="space-y-6">
      {/* Visual Header Grid banner info */}
      <section className="bg-surface-container-lowest rounded-2xl custom-shadow border border-outline-variant/30 overflow-hidden flex flex-col md:flex-row">
        {/* Left Side: Avatar Photo and Identity */}
        <div className="p-6 md:p-8 flex items-center gap-6 border-b md:border-b-0 md:border-r border-outline-variant/30 shrink-0">
          <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-primary custom-shadow relative">
            <img 
              alt={currentUser.name} 
              src={currentUser.avatarUrl} 
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover" 
            />
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h2 className="font-extrabold text-[24px] text-primary tracking-tight leading-none">{currentUser.name}</h2>
              <span className="bg-primary/10 text-primary-container text-[10px] font-extrabold uppercase px-2 py-0.5 rounded tracking-wider">
                {currentUser.yearOfStudy}
              </span>
            </div>
            <p className="text-secondary font-bold text-xs">ID: #{currentUser.id}</p>
            <p className="text-xs text-outline font-semibold">{currentUser.email} • {currentUser.dept}</p>

            <button 
              onClick={onLogout}
              className="mt-3 inline-flex items-center gap-1 bg-error/5 text-error hover:bg-error/10 text-xs font-bold px-3 py-1.5 rounded-lg transition-colors border border-error/10"
            >
              <LogOut size={12} />
              Logout from System
            </button>
          </div>
        </div>

        {/* Right Side: Quad core parameters summary */}
        <div className="flex-1 grid grid-cols-2 sm:grid-cols-4 divide-x divide-y sm:divide-y-0 divide-outline-variant/30">
          <div className="p-6 flex flex-col justify-center items-center text-center">
            <span className="font-extrabold text-3xl text-primary leading-none">{currentUser.totalBookings + bookings.length - 4}</span>
            <span className="text-[10px] text-outline font-extrabold uppercase tracking-widest mt-1.5">Total Bookings</span>
          </div>

          <div className="p-6 flex flex-col justify-center items-center text-center">
            <span className="font-extrabold text-3xl text-primary leading-none">{currentUser.hoursThisWeek}h</span>
            <span className="text-[10px] text-outline font-extrabold uppercase tracking-widest mt-1.5">Hours Active</span>
          </div>

          <div className="p-6 flex flex-col justify-center items-center text-center">
            <div className="flex items-center gap-1">
              <Award className="text-secondary" size={20} />
              <span className="font-extrabold text-3xl text-primary leading-none">{currentUser.rewardPoints}</span>
            </div>
            <span className="text-[10px] text-outline font-extrabold uppercase tracking-widest mt-1.5">V-Hub Points</span>
          </div>

          <div className="p-6 flex flex-col justify-center items-center text-center">
            <div className="flex items-center gap-1">
              <Flame className="text-orange-500 animate-pulse" size={20} />
              <span className="font-extrabold text-3xl text-primary leading-none">{currentUser.streakDays}</span>
            </div>
            <span className="text-[10px] text-outline font-extrabold uppercase tracking-widest mt-1.5">Daily Streak</span>
          </div>
        </div>
      </section>

      {/* Profile Details Grid: Split column */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
        {/* Left Column: Medical Clearance Progress Meter (5-cols) */}
        <div className="lg:col-span-5 bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/30 custom-shadow flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="font-extrabold text-lg text-primary tracking-tight">University Medical Clearance</h3>
                <p className="text-xs text-outline font-semibold">Requirement for court bookings</p>
              </div>
              <span className={`px-2.5 py-1 text-[11px] font-extrabold uppercase rounded shadow-sm ${
                clearanceScore >= 100 
                  ? 'bg-green-100 text-green-800' 
                  : 'bg-orange-100 text-orange-850'
              }`}>
                {clearanceScore >= 100 ? 'CLEARED' : 'PENDING'}
              </span>
            </div>

            {/* Circular meter layout simulation with pure Tailwind */}
            <div className="flex flex-col items-center justify-center p-4 bg-surface-container-low rounded-xl">
              <div className="relative w-32 h-32 flex items-center justify-center">
                {/* SVG Radial Meter */}
                <svg className="absolute inset-0 w-full h-full transform -rotate-90">
                  <circle
                    cx="64"
                    cy="64"
                    r="52"
                    stroke="#e0e3e5"
                    strokeWidth="8"
                    fill="transparent"
                  />
                  <circle
                    cx="64"
                    cy="64"
                    r="52"
                    stroke={clearanceScore >= 100 ? '#10b981' : '#002b6d'}
                    strokeWidth="8"
                    fill="transparent"
                    strokeDasharray={326}
                    strokeDashoffset={326 - (326 * clearanceScore) / 100}
                    className="transition-all duration-500"
                  />
                </svg>
                {/* Center score Text */}
                <div className="text-center z-10">
                  <span className="font-extrabold text-3xl text-primary leading-none">{clearanceScore}%</span>
                  <p className="text-[9px] text-outline font-extrabold uppercase mt-1">Cleared</p>
                </div>
              </div>
              <p className="text-[10px] text-center font-semibold text-on-surface-variant mt-4 max-w-[220px]">
                {clearanceScore >= 100 
                  ? 'Awesome! You have complete priority access to all Varsity courts.' 
                  : 'Submit remaining files to avoid automated booking locks.'}
              </p>
            </div>

            {/* Checklist elements toggles */}
            <div className="space-y-2 pt-2">
              <p className="text-xs font-bold text-outline uppercase tracking-wider">Required Documentation</p>
              {checklist.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleCheckToggle(item.id)}
                  className={`w-full flex items-center justify-between p-3 rounded-xl border text-left text-xs font-semibold cursor-pointer transition-colors ${
                    item.checked 
                      ? 'border-green-300 bg-green-500/5 text-green-900 font-bold' 
                      : 'border-outline-variant hover:border-primary text-on-surface'
                  }`}
                >
                  <label className="flex items-center gap-2.5 pointer-events-none w-full">
                    <input 
                      type="checkbox" 
                      checked={item.checked} 
                      onChange={() => {}} // handled by click parent
                      className="rounded accent-primary pointer-events-none text-green-600 focus:ring-0 shrink-0" 
                    />
                    <span className="truncate">{item.label}</span>
                  </label>
                  <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${
                    item.checked ? 'bg-green-100 text-green-800' : 'bg-surface-container text-outline'
                  }`}>
                    {item.checked ? 'Done' : 'Missing'}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Active Schedule, Notifications preferences (7-cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Active Bookings section */}
          <div className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/30 custom-shadow space-y-4">
            <h3 className="font-extrabold text-lg text-primary tracking-tight">Your Reserved Slots</h3>
            
            {bookings.length === 0 ? (
              <div className="p-8 text-center bg-surface-container-low/55 rounded-xl border border-dashed border-outline-variant">
                <p className="text-xs font-bold text-on-surface">No Active Bookings found.</p>
                <p className="text-[11px] text-outline mt-1">Navigate to the Book tab to select a court slot!</p>
              </div>
            ) : (
              <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1 hide-scrollbar">
                {bookings.map((b) => (
                  <div 
                    key={b.id} 
                    className="p-4 bg-surface-container-lowest border border-outline-variant/45 rounded-xl flex items-center gap-4 hover:border-primary/50 transition-colors"
                  >
                    <div className="w-12 h-12 rounded-lg overflow-hidden border border-outline-variant/20 shrink-0">
                      <img 
                        alt="Court Thumbnail" 
                        src={b.facilityImageUrl} 
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover" 
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <h4 className="font-extrabold text-sm text-primary leading-tight truncate">{b.facilityName}</h4>
                      <p className="text-xs text-on-surface-variant font-medium mt-1 uppercase text-[10px] flex items-center gap-2">
                        <span className="bg-primary/5 text-primary-container px-1.5 py-0.5 rounded font-bold">{b.date}</span>
                        <span className="bg-secondary/5 text-secondary px-1.5 py-0.5 rounded font-bold">{b.time} ({b.duration})</span>
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className={`text-[10px] font-extrabold uppercase px-2 py-1 rounded tracking-wide ${
                        b.status === 'confirmed' || b.status === 'checked-in'
                          ? 'bg-green-100 text-green-800 border border-green-200'
                          : 'bg-surface-container text-outline'
                      }`}>
                        {b.status}
                      </span>
                      <button
                        onClick={() => onCancelBooking(b.id)}
                        className="p-1.5 text-outline hover:text-error hover:bg-error/5 rounded-lg transition-colors cursor-pointer"
                        title="Cancel Booking Reservation"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Preferences controls panel */}
          <div className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/30 custom-shadow space-y-4">
            <h3 className="font-extrabold text-sm uppercase tracking-widest text-[#002b6d]">Alert & System Settings</h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {[
                { title: 'Booking Reminders', desc: '1-hour pre-flight SMS notification', key: 'bookingReminders' as keyof NotificationPreferences },
                { title: 'Match Social Invites', desc: 'Alert when a soccer or b-ball match has slot voids', key: 'matchInvitations' as keyof NotificationPreferences },
                { title: 'Facility Load Warnings', desc: 'Daily peak-usage capacity bulletins', key: 'facilityUpdates' as keyof NotificationPreferences },
                { title: 'Promotional Offers', desc: 'Varsity snack bars discount rewards points updates', key: 'promotionalEvents' as keyof NotificationPreferences },
              ].map((pref) => (
                <div key={pref.key} className="flex justify-between items-start p-3 bg-surface-container-low rounded-xl border border-outline-variant/20">
                  <div className="space-y-0.5 pr-2">
                    <p className="font-extrabold text-xs text-primary">{pref.title}</p>
                    <p className="text-[10px] text-outline leading-tight font-medium">{pref.desc}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => togglePreference(pref.key)}
                    className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out font-mono text-outline focus:outline-none ${
                      preferences[pref.key] ? 'bg-primary' : 'bg-surface-dim'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-sm ring-0 transition duration-200 ease-in-out ${
                        preferences[pref.key] ? 'translate-x-4' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
