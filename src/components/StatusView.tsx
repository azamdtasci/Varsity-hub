import { Flame, Info, Star, ShieldAlert, Waves, Users2, Dumbbell } from 'lucide-react';
import { Facility } from '../types';

interface StatusViewProps {
  facilities: Facility[];
  onBookNow: (facilityId: string) => void;
  onJoinWaitlist: (facilityId: string) => void;
}

export default function StatusView({
  facilities,
  onBookNow,
  onJoinWaitlist,
}: StatusViewProps) {
  // Extract specific facilities from status lists
  const gym = facilities.find((f) => f.id === 'fitness_center') || facilities[1];
  const pool = facilities.find((f) => f.id === 'olympic_pool') || facilities[2];
  const courts = facilities.find((f) => f.id === 'north_courts') || facilities[3];
  const tennis = facilities.find((f) => f.id === 'tennis_center') || facilities[4];

  return (
    <div className="space-y-6">
      {/* Hero section */}
      <section className="space-y-1.5 prose max-w-none">
        <h2 className="font-extrabold text-[32px] text-primary tracking-tight leading-none">Live Capacity</h2>
        <p className="text-on-surface-variant text-sm font-medium">
          Real-time facility load indicators and performance statistics across the university campus.
        </p>
      </section>

      {/* Bento Grid layout as seen in mockup 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
        {/* Primary/Large Card: Main Gym (8-cols wide) */}
        <div className="lg:col-span-8 bg-surface-container-lowest rounded-2xl custom-shadow overflow-hidden flex flex-col md:flex-row border border-outline-variant/30 transition-all">
          <div className="w-full md:w-1/2 h-44 md:h-full relative shrink-0 min-h-[220px]">
            <img
              alt="Main Fitness Center"
              src={gym.imageUrl}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 left-4">
              <span className="bg-secondary-container text-white font-bold text-[11px] px-3.5 py-1.5 rounded-full uppercase tracking-wider shadow-sm flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-full bg-white animate-pulse"></span>
                {gym.capacityText}
              </span>
            </div>
          </div>
          
          <div className="p-6 flex flex-col justify-between flex-1 space-y-4">
            <div>
              <div className="flex justify-between items-start mb-2">
                <div className="space-y-0.5">
                  <h3 className="font-extrabold text-[22px] text-primary tracking-tight">{gym.name}</h3>
                  <p className="text-xs text-outline font-semibold">{gym.location}</p>
                </div>
                <div className="text-right">
                  <span className="font-extrabold text-[32px] text-secondary leading-none">{gym.occupancyPercentage}%</span>
                  <p className="text-[10px] uppercase font-bold text-outline -mt-1">Capacity</p>
                </div>
              </div>
              
              {/* Stadium Track progress indicator */}
              <div className="stadium-track my-4">
                <div 
                  className="track-fill bg-secondary" 
                  style={{ width: `${gym.occupancyPercentage}%` }}
                ></div>
              </div>
              
              <p className="text-on-surface-variant text-sm leading-relaxed font-normal">
                {gym.statusText} Standard weights, squat racks, and core cages are free, but high cardio treadmills have 10-minute waiting sessions.
              </p>
            </div>
            
            <button
              onClick={() => onBookNow(gym.id)}
              className="bg-primary text-white font-bold text-sm tracking-wide py-3 rounded-xl w-full cursor-pointer hover:bg-primary-container transition-all active:scale-[0.98] shadow-sm hover:shadow"
            >
              Book Workout Session
            </button>
          </div>
        </div>

        {/* Secondary Card: Swimming Pool (4-cols wide) */}
        <div className="lg:col-span-4 bg-surface-container-lowest rounded-2xl custom-shadow p-6 flex flex-col justify-between border border-outline-variant/30">
          <div>
            <div className="flex justify-between items-center mb-4">
              <div className="bg-primary/5 p-2 rounded-xl text-primary border border-primary/5">
                <Waves size={24} />
              </div>
              <span className="bg-green-100 text-green-800 font-bold text-[11px] px-2.5 py-1 rounded-full border border-green-200">
                {pool.capacityText}
              </span>
            </div>
            
            <h3 className="font-extrabold text-[20px] text-primary tracking-tight mb-0.5">{pool.name}</h3>
            <p className="text-xs text-outline font-semibold mb-3">{pool.location}</p>
            <p className="text-on-surface-variant text-sm font-normal mb-4">{pool.statusText}</p>
            
            <div className="flex items-end gap-2 mb-3">
              <span className="font-extrabold text-[38px] leading-none text-primary">{pool.occupancyPercentage}%</span>
              <span className="font-bold text-outline text-xs pb-1.5">Capacity</span>
            </div>
            
            <div className="stadium-track">
              <div 
                className="track-fill bg-primary" 
                style={{ width: `${pool.occupancyPercentage}%` }}
              ></div>
            </div>
          </div>
          
          <button
            onClick={() => onBookNow(pool.id)}
            className="mt-6 border-2 border-primary text-primary font-bold text-xs py-3 rounded-xl w-full cursor-pointer hover:bg-primary/5 hover:border-primary-container transition-all shadow-sm"
          >
            Check Lanes & Book
          </button>
        </div>

        {/* North Courts B-Ball card (6-cols wide) */}
        <div className="lg:col-span-6 bg-surface-container-lowest rounded-2xl custom-shadow p-5 flex items-center gap-5 border border-outline-variant/30">
          <div className="w-24 h-24 rounded-xl overflow-hidden shrink-0 border border-outline-variant/20">
            <img
              alt="Basketball courts"
              src={courts.imageUrl}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          
          <div className="flex-1 min-w-0">
            <h4 className="font-bold text-[18px] text-primary truncate leading-tight">{courts.name}</h4>
            <p className="text-xs text-outline truncate mb-2">{courts.location}</p>
            
            <div className="flex items-center gap-2 mt-1">
              <span className="w-2 h-2 rounded-full bg-error animate-pulse"></span>
              <span className="text-error font-bold text-[11px] uppercase tracking-wide">AT CAPACITY ({courts.occupancyPercentage}%)</span>
            </div>
            
            <div className="mt-3 stadium-track">
              <div className="track-fill bg-error w-full"></div>
            </div>
          </div>
          
          <div className="text-right shrink-0">
            <button
              onClick={() => onJoinWaitlist(courts.id)}
              className="mt-3 px-4 py-2 border border-outline-variant text-[11px] font-bold rounded-lg hover:border-primary hover:text-primary transition-colors cursor-pointer"
            >
              Get Waitlist ID
            </button>
          </div>
        </div>

        {/* Tennis Center (6-cols wide) */}
        <div className="lg:col-span-6 bg-surface-container-lowest rounded-2xl custom-shadow p-5 flex items-center gap-5 border border-outline-variant/30">
          <div className="w-24 h-24 rounded-xl overflow-hidden shrink-0 border border-outline-variant/20">
            <img
              alt="Tennis center matches"
              src={tennis.imageUrl}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          
          <div className="flex-1 min-w-0">
            <h4 className="font-bold text-[18px] text-primary truncate leading-tight">{tennis.name}</h4>
            <p className="text-xs text-outline truncate mb-2">{tennis.location}</p>
            
            <div className="flex items-center gap-2 mt-1">
              <span className="w-2 h-2 rounded-full bg-primary-container"></span>
              <span className="text-primary font-bold text-[11px] uppercase tracking-wide">OPEN PLAN ({tennis.occupancyPercentage}%)</span>
            </div>
            
            <div className="mt-3 stadium-track">
              <div 
                className="track-fill bg-primary" 
                style={{ width: `${tennis.occupancyPercentage}%` }}
              ></div>
            </div>
          </div>
          
          <div className="text-right shrink-0">
            <button
              onClick={() => onBookNow(tennis.id)}
              className="mt-3 px-4 py-2 bg-primary/5 text-primary border border-primary/20 text-[11px] font-bold rounded-lg hover:bg-primary/10 transition-colors cursor-pointer"
            >
              Book Tennis Court
            </button>
          </div>
        </div>
      </div>

      {/* Quick Action Frequent Locations */}
      <section className="pt-2">
        <h3 className="font-bold text-xs uppercase tracking-wider text-outline mb-3">Frequent Locations</h3>
        <div className="flex gap-2 overflow-x-auto pb-1 hide-scrollbar">
          {[
            { tag: 'Squash Courts', target: 'squash_arena' },
            { tag: 'Indoor Track', target: 'fitness_center' },
            { tag: 'Rock Wall', target: 'field_house' }
          ].map((loc, i) => (
            <button
              key={i}
              onClick={() => onBookNow(loc.target)}
              className="bg-surface-container hover:bg-primary/10 hover:text-primary px-4 py-2 rounded-full flex items-center gap-2 shrink-0 text-xs font-bold transition-all text-on-surface-variant cursor-pointer border border-outline-variant/10 active:scale-95"
            >
              <Star size={12} className="text-secondary opacity-85" />
              <span>{loc.tag}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Contextual Facility Information Card */}
      <div className="p-4 bg-tertiary text-white rounded-xl border border-tertiary-container flex items-start gap-4">
        <Info className="text-on-tertiary-container shrink-0 mt-0.5" size={20} />
        <div>
          <h4 className="font-bold text-sm">Medical Clearance Reminder</h4>
          <p className="text-xs text-white/80 leading-relaxed mt-1">
            Student athletes have automatic priority booking, but must submit an updated medical clearance form to prevent profile reservation locks. Complete your clearance today via the Profile tab.
          </p>
        </div>
      </div>
    </div>
  );
}
