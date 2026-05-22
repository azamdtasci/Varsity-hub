import React, { useState } from 'react';
import { 
  Users, 
  MapPin, 
  Calendar, 
  Clock, 
  Plus, 
  Search, 
  Filter, 
  X, 
  Check, 
  ArrowLeft,
  Sparkles,
  Info
} from 'lucide-react';
import { Match } from '../types';

interface MatchesViewProps {
  matches: Match[];
  onJoinMatch: (matchId: string) => void;
  onHostMatch: (newMatch: Match) => void;
}

export default function MatchesView({
  matches,
  onJoinMatch,
  onHostMatch,
}: MatchesViewProps) {
  // Filters & searches
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSport, setSelectedSport] = useState('All');
  const [hostingModalOpen, setHostingModalOpen] = useState(false);

  // New Match State
  const [newTitle, setNewTitle] = useState('');
  const [newSport, setNewSport] = useState('Basketball');
  const [newVenue, setNewVenue] = useState('North Pavilion Court A');
  const [newDate, setNewDate] = useState('Today');
  const [newTime, setNewTime] = useState('06:00 PM');
  const [newLevel, setNewLevel] = useState<'Novice' | 'Intermediate' | 'Varsity Pro' | 'Advanced'>('Intermediate');
  const [newGender, setNewGender] = useState<'Co-ed' | 'Men\'s' | 'Women\'s' | 'Open'>('Co-ed');
  const [newMaxPlayers, setNewMaxPlayers] = useState(10);

  // Available sport filter list
  const sportsList = ['All', 'Basketball', 'Tennis', 'Soccer', 'Volleyball'];

  // Handle Matchmaker Host Form Submission
  const handleHostSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) {
      alert('Please specify a match name!');
      return;
    }

    // Hotlink image matching sport
    let imgPath = 'https://lh3.googleusercontent.com/aida-public/AB6AXuCLHtO2BLQykTVh4b3mYWnsEINV5n6fJgHKZW6RpndOAkWwqS52wjlXe2kCxYlpEuZ35kO7mTyWiPDOrDU_22wSbos4xMqdT4Nh6eydg6cTznhXl-6fTV2gG0H-vhX5zCM-4EpxSitTMnbdAwIvrJ8p25qHrm1PZ7b8uClHMAVkKfZ5vPXMk4OfR3mifhowGBOWIHp-aijFzdQUnoMHTfjPNNTjJKTO9TUJBa5tHAy_v8b_2NlbBypZNBQn3D99BTRaE6cpmzo6K3qn'; // default basketball
    if (newSport === 'Tennis') imgPath = 'https://lh3.googleusercontent.com/aida-public/AB6AXuBcdOLsW_kZZQyoFt-soIO0doA56R3via7iAsy1LDy1RiEYC8MidTdEzsBsvkJYlxsUjoeFX0fGM7z5yEmvtpoohlNpgYylQYXHdDZTjrEEdRDjvNybKinMBihK9-oFJOCNXQSBxxVB-tyfUfkbqkSYQfNwG_MN0-CpSgt3dakxljt1EW41FngIvN7fqzRTewfpEg6bpUeaPRRWXdQHi7LqtRLs9rBd69uUSo-qsVepvnN36v_DLmvki67wV5oaef2yem8r3ZBBrn2C';
    if (newSport === 'Soccer') imgPath = 'https://lh3.googleusercontent.com/aida-public/AB6AXuDy7qMdTbu802rC6cVlVM1pJmRoMEDAkMOTlrNzPqMOAb6rS1JSIMaFnEIRdhaH3xtWYw56CCKANB8Xlvjv9ZFfXMQwyKxoO5XJSJJUr4dUI-sT1PL-Vr7qaXIa7P33ziEs9yJTVUrD5B2eT2cCbTs5s-5Lcz5QUU6EVqN-_EuZ7SqRz9jp4K2EKwrHXEXwtw4yBe78h315Fy8mniG871rxGJBQ-RXUkOkFH-jT2PgbPrSVFoLhDEn3-THIN5K33F6ATU40RM61tn9q';
    if (newSport === 'Volleyball') imgPath = 'https://lh3.googleusercontent.com/aida-public/AB6AXuCUq0A650KLtgNNtoLW7OnlyEX3tILsGBssejD7MSPjBirjiEihHQClbsI2Nu9Ly3rJlEkUauhiZ_vk65MQ7b7KCkE9Fbw_TywwfsxCXlTzdwYST5uY7Nio-UlnyodR3Z3CHz34wxgPc3C_obkpGlMFifEyh9JF6jNr9w4-W0KY0uj4uF-LWVuUZNewLgNq43c48ry9E2v9zzNLVYWd3cweioXtlO6oIFZteqD4kKtRjoiSnmsSuK--lzrnvVGIcRDP1AvzmaCacRFD';

    const freshlyMintedMatch: Match = {
      id: `match_usr_${Date.now()}`,
      title: newTitle,
      sport: newSport,
      venue: newVenue,
      dateLabel: newDate,
      timeLabel: newTime,
      duration: '1 hr 30 mins',
      skillLevel: newLevel,
      genderType: newGender,
      maxPlayers: Number(newMaxPlayers),
      currentPlayers: 1,
      imageUrl: imgPath,
      joined: true, // Auto joined on hosting
      participants: ['Alex Rivera']
    };

    onHostMatch(freshlyMintedMatch);
    setNewTitle('');
    setHostingModalOpen(false);
  };

  // Filter computation logic
  const filteredMatches = matches.filter((m) => {
    const matchesSearch = m.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          m.sport.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          m.venue.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedSport === 'All' || m.sport === selectedSport;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6 relative">
      {/* Header Info details */}
      <section className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 prose max-w-none">
        <div className="space-y-1">
          <h2 className="font-extrabold text-[32px] text-primary tracking-tight leading-none">Social Feed</h2>
          <p className="text-on-surface-variant text-sm font-medium">
            Discover community-led matches, join teams, and stay active with intramural pick-up games.
          </p>
        </div>
        <div>
          <button
            onClick={() => setHostingModalOpen(true)}
            className="w-full sm:w-auto bg-primary text-white font-bold text-xs py-3 px-5 rounded-xl shadow-md hover:bg-primary-container transition-all flex items-center justify-center gap-2 cursor-pointer scale-102"
          >
            <Plus size={16} />
            <span>Host New Match</span>
          </button>
        </div>
      </section>

      {/* Filter and Search Bar Section */}
      <section className="flex flex-col sm:flex-row gap-3">
        {/* Search Input block */}
        <div className="relative flex-1">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search sport, venue, or title..."
            className="w-full h-11 bg-surface-container-lowest border border-outline-variant rounded-xl pl-10 pr-4 text-xs font-semibold focus:outline-none focus:border-primary text-on-surface transition-all"
          />
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-outline" size={16} />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-outline hover:text-primary"
            >
              <X size={14} />
            </button>
          )}
        </div>

        {/* Categories Scroller row */}
        <div className="flex gap-1.5 overflow-x-auto hide-scrollbar pb-1">
          {sportsList.map((sport) => (
            <button
              key={sport}
              onClick={() => setSelectedSport(sport)}
              className={`px-4 py-2 text-xs font-extrabold rounded-xl shrink-0 transition-colors cursor-pointer border ${
                selectedSport === sport
                  ? 'bg-primary text-white border-primary shadow-sm'
                  : 'bg-surface-container-lowest border-outline-variant text-on-surface-variant hover:border-primary'
              }`}
            >
              {sport}
            </button>
          ))}
        </div>
      </section>

      {/* Matches Content feed list */}
      {filteredMatches.length === 0 ? (
        <div className="p-12 text-center bg-surface-container-lowest border border-outline-variant/30 rounded-2xl custom-shadow">
          <p className="font-extrabold text-primary text-lg">No Match Found ⚽</p>
          <p className="text-xs text-outline mt-1.5">Try widening filters or host a new match request!</p>
          <button
            onClick={() => { setSelectedSport('All'); setSearchQuery(''); }}
            className="mt-4 px-4 py-2 bg-primary/5 text-primary border border-primary/20 text-xs font-bold rounded-lg hover:bg-primary/10 transition-colors"
          >
            Clear Search Filter
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMatches.map((m) => {
            const isFull = m.currentPlayers >= m.maxPlayers;
            return (
              <div 
                key={m.id} 
                className="bg-surface-container-lowest rounded-2xl overflow-hidden border border-outline-variant/30 custom-shadow flex flex-col justify-between transition-all duration-300 hover:translate-y-[-2px]"
              >
                {/* Visual Header */}
                <div className="relative aspect-video h-40 w-full bg-surface-container">
                  <img
                    alt={m.title}
                    src={m.imageUrl}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  {/* Category Accent Badge */}
                  <div className="absolute top-3 left-3 bg-primary text-white text-[9px] font-extrabold tracking-wider uppercase px-2 py-1 rounded">
                    {m.sport}
                  </div>
                  {/* Gender and level Badging row */}
                  <div className="absolute bottom-3 left-3 flex gap-1.5">
                    <span className="bg-black/60 text-white text-[9px] font-bold px-2 py-0.5 rounded">
                      {m.skillLevel}
                    </span>
                    <span className="bg-black/60 text-white text-[9px] font-bold px-2 py-0.5 rounded">
                      {m.genderType}
                    </span>
                  </div>
                </div>

                {/* Information Core Body */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-1.5">
                    <h3 className="font-extrabold text-lg text-primary tracking-tight leading-tight line-clamp-1">{m.title}</h3>
                    <div className="space-y-1.5 pt-1 text-xs text-on-surface-variant font-medium">
                      <p className="flex items-center gap-1.5">
                        <MapPin size={13} className="text-secondary" />
                        <span className="truncate">{m.venue}</span>
                      </p>
                      <p className="flex items-center gap-1.5">
                        <Calendar size={13} className="text-primary" />
                        <span>{m.dateLabel} • {m.timeLabel}</span>
                      </p>
                      <p className="flex items-center gap-1.5">
                        <Clock size={13} className="text-primary" />
                        <span>Duration: {m.duration}</span>
                      </p>
                    </div>
                  </div>

                  {/* Quotas players indicators */}
                  <div className="bg-surface-container-low p-3 rounded-xl border border-outline-variant/20 flex justify-between items-center">
                    <div className="flex flex-col">
                      <span className="text-[10px] uppercase font-bold text-outline">Reservations</span>
                      <span className="font-extrabold text-xs text-primary leading-tight">
                        {m.currentPlayers} / {m.maxPlayers} Spots
                      </span>
                    </div>

                    {/* Miniature bubble list representing active joins */}
                    <div className="flex -space-x-1.5 overflow-hidden">
                      {m.participants.slice(0, 3).map((p, pIdx) => (
                        <div 
                          key={pIdx} 
                          title={p}
                          className="w-5 h-5 rounded-full bg-primary-container text-[9px] font-extrabold text-white flex items-center justify-center border border-white uppercase"
                        >
                          {p[0]}
                        </div>
                      ))}
                      {m.participants.length > 3 && (
                        <div className="w-5 h-5 rounded-full bg-outline text-[8px] font-extrabold text-white flex items-center justify-center border border-white">
                          +{m.participants.length - 3}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Join action buttons dynamically configured */}
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => onJoinMatch(m.id)}
                      disabled={isFull && !m.joined}
                      className={`w-full py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                        m.joined
                          ? 'bg-green-150 border-2 border-green-600/35 text-green-800 hover:bg-green-600/10'
                          : isFull
                          ? 'bg-surface-container-low text-outline border border-outline-variant cursor-not-allowed'
                          : 'bg-primary text-white hover:bg-primary-container'
                      }`}
                    >
                      {m.joined ? (
                        <>
                          <Check size={14} className="stroke-[3px]" />
                          <span>Joined ✓ Leave Match</span>
                        </>
                      ) : isFull ? (
                        <span>Match Filled</span>
                      ) : (
                        <span>Join Match Socially</span>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Hosting Popup Modal Element */}
      {hostingModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex justify-center items-center z-50 p-4">
          <div className="bg-surface-container-lowest max-w-[480px] w-full rounded-2xl border border-outline-variant custom-shadow animate-scale-up overflow-hidden">
            {/* Header banner */}
            <div className="bg-primary text-white p-5 flex justify-between items-center">
              <div>
                <h3 className="font-extrabold text-lg leading-tight flex items-center gap-1.5">
                  <Sparkles size={18} className="text-secondary-container" />
                  Host a New Game
                </h3>
                <p className="text-[10px] text-white/70 font-semibold uppercase tracking-wider mt-0.5">MATCHMAKER SOCIAL FEED</p>
              </div>
              <button 
                onClick={() => setHostingModalOpen(false)}
                className="p-1.5 hover:bg-white/10 rounded-lg text-white"
              >
                <X size={18} />
              </button>
            </div>

            {/* Core host Form */}
            <form onSubmit={handleHostSubmit} className="p-5 space-y-4">
              {/* Match Title */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-on-surface uppercase">Match Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Doubles Drills Arena or 3v3 Friday Gym"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full h-10 border border-outline-variant rounded-lg px-3 text-xs font-medium focus:outline-none focus:border-primary text-on-surface"
                />
              </div>

              {/* Form Row: Sport & Venue */}
              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-on-surface uppercase">Sport</label>
                  <select
                    value={newSport}
                    onChange={(e) => setNewSport(e.target.value)}
                    className="h-10 border border-outline-variant rounded-lg px-2 text-xs font-bold focus:outline-none focus:border-primary text-primary"
                  >
                    <option value="Basketball">Basketball</option>
                    <option value="Tennis">Tennis</option>
                    <option value="Soccer">Soccer</option>
                    <option value="Volleyball">Volleyball</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-on-surface uppercase">Venue / Court</label>
                  <input
                    type="text"
                    required
                    value={newVenue}
                    onChange={(e) => setNewVenue(e.target.value)}
                    placeholder="e.g. Arena Court 2"
                    className="h-10 border border-outline-variant rounded-lg px-3 text-xs font-medium focus:outline-none focus:border-primary text-on-surface"
                  />
                </div>
              </div>

              {/* Form Row: Date & Time */}
              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-on-surface uppercase">Date Day</label>
                  <select
                    value={newDate}
                    onChange={(e) => setNewDate(e.target.value)}
                    className="h-10 border border-outline-variant rounded-lg px-2 text-xs font-bold focus:outline-none focus:border-primary text-on-surface-variant"
                  >
                    <option value="Today">Today</option>
                    <option value="Tomorrow">Tomorrow</option>
                    <option value="Saturday">Saturday</option>
                    <option value="Sunday">Sunday</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-on-surface uppercase font-sans">Target Time</label>
                  <input
                    type="text"
                    required
                    value={newTime}
                    onChange={(e) => setNewTime(e.target.value)}
                    placeholder="e.g. 05:00 PM"
                    className="h-10 border border-outline-variant rounded-lg px-3 text-xs font-medium focus:outline-none focus:border-primary text-on-surface"
                  />
                </div>
              </div>

              {/* Form Row: Level & Max Players */}
              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-on-surface uppercase">Skill Target</label>
                  <select
                    value={newLevel}
                    onChange={(e) => setNewLevel(e.target.value as any)}
                    className="h-10 border border-outline-variant rounded-lg px-2 text-xs font-bold focus:outline-none focus:border-primary text-secondary"
                  >
                    <option value="Novice">Novice</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Varsity Pro">Varsity Pro</option>
                    <option value="Advanced">Advanced</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-on-surface uppercase">Size Limit (Players)</label>
                  <input
                    type="number"
                    min={2}
                    max={40}
                    value={newMaxPlayers}
                    onChange={(e) => setNewMaxPlayers(Number(e.target.value))}
                    className="h-10 border border-outline-variant rounded-lg px-3 text-xs font-medium focus:outline-none focus:border-primary text-on-surface"
                  />
                </div>
              </div>

              {/* Warning/Guide alert inside form modal */}
              <div className="p-3 bg-tertiary/5 border border-tertiary-container/30 rounded-xl flex items-start gap-2.5">
                <Info size={14} className="text-tertiary shrink-0 mt-0.5" />
                <p className="text-[10px] text-on-surface-variant font-medium leading-relaxed">
                  As the primary coach/host, standard facility fees are automatically waived, and you earn <strong>+50 penalty-waiver points</strong> if the match fills up.
                </p>
              </div>

              {/* Actions footer buttons */}
              <div className="flex gap-2 pt-2 border-t border-outline-variant/40">
                <button
                  type="button"
                  onClick={() => setHostingModalOpen(false)}
                  className="flex-1 h-10 border border-outline-variant hover:bg-surface-container text-xs font-bold rounded-lg cursor-pointer transition-colors text-on-surface-variant"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 h-10 bg-primary hover:bg-primary-container text-white text-xs font-bold rounded-lg cursor-pointer transition-all text-center"
                >
                  Confirm & Host
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
