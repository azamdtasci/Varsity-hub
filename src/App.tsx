import { useState } from 'react';
import { User, Facility, Match, Booking, Alert } from './types';
import { 
  mockUsers, 
  defaultFacilities, 
  defaultMatches, 
  defaultBookings, 
  defaultAlerts 
} from './data';
import Header from './components/Header';
import BottomNav from './components/BottomNav';
import LoginView from './components/LoginView';
import StatusView from './components/StatusView';
import BookView from './components/BookView';
import MatchesView from './components/MatchesView';
import ProfileView from './components/ProfileView';
import AdminView from './components/AdminView';

export default function App() {
  // Global States
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState<string>('status');
  const [facilities, setFacilities] = useState<Facility[]>(defaultFacilities);
  const [matches, setMatches] = useState<Match[]>(defaultMatches);
  const [bookings, setBookings] = useState<Booking[]>(defaultBookings);
  const [alerts, setAlerts] = useState<Alert[]>(defaultAlerts);
  const [selectedFacilityId, setSelectedFacilityId] = useState<string>('bball_1');

  // Multi-user role tester portal
  const handleToggleRole = () => {
    if (!currentUser) return;
    const isAthlete = currentUser.role === 'athlete';
    const nextUser = isAthlete ? mockUsers.alex_carter : mockUsers.alex_rivera;
    
    setCurrentUser(nextUser);
    setActiveTab(nextUser.role === 'athlete' ? 'status' : 'admin');
  };

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    setActiveTab(user.role === 'athlete' ? 'status' : 'admin');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setActiveTab('status');
  };

  // Facility Status override behavior for Managers
  const handleToggleFacilityStatus = (facilityId: string) => {
    setFacilities(prev => prev.map(f => {
      if (f.id === facilityId) {
        const currentlyOpen = f.statusTag !== 'full';
        return {
          ...f,
          statusTag: currentlyOpen ? 'full' : 'available',
          currentOccupancy: currentlyOpen ? f.maxOccupancy : Math.round(f.maxOccupancy * 0.2),
          occupancyPercentage: currentlyOpen ? 100 : 20,
          statusText: currentlyOpen ? 'Closed for maintenance drills.' : 'Open for athlete booking slots.'
        };
      }
      return f;
    }));
  };

  // Booking updates
  const handleAddBooking = (newBooking: Booking) => {
    setBookings(prev => [newBooking, ...prev]);
    
    // Boost user rewards slightly on confirmed checkouts
    if (currentUser && currentUser.role === 'athlete') {
      setCurrentUser(prev => prev ? {
        ...prev,
        rewardPoints: prev.rewardPoints + 25,
        totalBookings: prev.totalBookings + 1
      } : null);
    }
  };

  const handleCancelBooking = (bookingId: string) => {
    const target = bookings.find(b => b.id === bookingId);
    setBookings(prev => prev.filter(b => b.id !== bookingId));

    if (target && currentUser && currentUser.role === 'athlete') {
      alert(`Reservation for ${target.facilityName} cancelled. Refunds/Waiver credits processed.`);
    }
  };

  const handleBookNow = (facilityId: string) => {
    setSelectedFacilityId(facilityId);
    setActiveTab('book');
  };

  const handleJoinWaitlist = (facilityId: string) => {
    const fac = facilities.find(f => f.id === facilityId);
    alert(`Added to the waitlist for ${fac?.name || 'court'} successfully! Waitlist Position: #3. We will text you once occupancy falls below 90%.`);
  };

  // Social matchmaking join/leave logic
  const handleJoinMatch = (matchId: string) => {
    setMatches(prev => prev.map(m => {
      if (m.id === matchId) {
        const alreadyJoined = m.joined;
        const newJoined = !alreadyJoined;
        
        let nextParticipants = [...m.participants];
        if (newJoined) {
          nextParticipants.push('Alex Rivera');
        } else {
          nextParticipants = nextParticipants.filter(p => p !== 'Alex Rivera');
        }

        return {
          ...m,
          joined: newJoined,
          currentPlayers: m.currentPlayers + (newJoined ? 1 : -1),
          participants: nextParticipants
        };
      }
      return m;
    }));
  };

  const handleHostMatch = (newMatch: Match) => {
    setMatches(prev => [newMatch, ...prev]);
    alert(`🎉 Successfully hosted Match "${newMatch.title}" on the Social Feed!`);
  };

  // Warning Alerts broadcasters
  const handleAddAlert = (newAlert: Alert) => {
    setAlerts(prev => [newAlert, ...prev]);
  };

  const handleRemoveAlert = (id: string) => {
    setAlerts(prev => prev.filter(a => a.id !== id));
  };

  // Guard: if not authenticated, show Login View
  if (!currentUser) {
    return <LoginView onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-background flex flex-col justify-between select-none font-sans text-on-surface">
      
      {/* Top sticky brand header */}
      <Header
        currentUser={currentUser}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onLogout={handleLogout}
        onToggleRole={handleToggleRole}
      />

      {/* Main viewport Container */}
      <main className="flex-1 max-w-[1280px] w-full mx-auto px-margin-mobile py-8 md:py-10 pb-24 md:pb-12">
        {currentUser.role === 'athlete' ? (
          <>
            {activeTab === 'status' && (
              <StatusView
                facilities={facilities}
                onBookNow={handleBookNow}
                onJoinWaitlist={handleJoinWaitlist}
              />
            )}
            
            {activeTab === 'book' && (
              <div key={selectedFacilityId}>
                <BookView
                  facilities={facilities}
                  selectedFacilityId={selectedFacilityId}
                  setSelectedFacilityId={setSelectedFacilityId}
                  onAddBooking={handleAddBooking}
                />
              </div>
            )}

            {activeTab === 'matches' && (
              <MatchesView
                matches={matches}
                onJoinMatch={handleJoinMatch}
                onHostMatch={handleHostMatch}
              />
            )}

            {activeTab === 'profile' && (
              <ProfileView
                currentUser={currentUser}
                bookings={bookings}
                onCancelBooking={handleCancelBooking}
                onLogout={handleLogout}
              />
            )}
          </>
        ) : (
          <>
            {(activeTab === 'admin' || activeTab === 'status') && (
              <AdminView
                facilities={facilities}
                onToggleFacilityStatus={handleToggleFacilityStatus}
                alerts={alerts}
                onAddAlert={handleAddAlert}
                onRemoveAlert={handleRemoveAlert}
              />
            )}

            {activeTab === 'alerts' && (
              <div className="space-y-6">
                <section className="prose max-w-none">
                  <h2 className="font-extrabold text-[32px] text-primary tracking-tight">Active Warning Alerts</h2>
                  <p className="text-on-surface-variant text-sm font-medium">Configure all active maintenance rules and schedule safety deep-cleaning procedures.</p>
                </section>
                
                <div className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/30 custom-shadow max-w-lg">
                  <p className="font-bold text-sm text-primary mb-3">Broadcast Stream Status</p>
                  <p className="text-xs text-on-surface-variant leading-relaxed mb-4">
                    Active alerts are pushed immediately to all logging student-athletes. Ensure clarity and provide completion ETAs where possible to prevent panic of equipment shortages.
                  </p>

                  <div className="space-y-3">
                    {alerts.map((a) => (
                      <div key={a.id} className="p-3 bg-red-100/40 border border-red-200 rounded-xl">
                        <p className="font-bold text-xs text-primary">{a.title}</p>
                        <p className="text-[11px] text-on-surface-variant mt-1">{a.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </main>

      {/* Floating Bottom Navigator for mobile responsive targets */}
      <BottomNav
        currentUser={currentUser}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
    </div>
  );
}
