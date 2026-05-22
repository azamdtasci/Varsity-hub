import { useState } from 'react';
import { 
  Calendar, 
  MapPin, 
  Users2, 
  CheckCircle, 
  HelpCircle, 
  Clock, 
  Zap, 
  ChevronLeft, 
  Info,
  DollarSign, 
  Smile, 
  Wind,
  Droplet,
  Tv,
  ShowerHead
} from 'lucide-react';
import { Facility, TimeSlot, Booking } from '../types';

interface BookViewProps {
  facilities: Facility[];
  selectedFacilityId: string;
  setSelectedFacilityId: (id: string) => void;
  onAddBooking: (booking: Booking) => void;
}

export default function BookView({
  facilities,
  selectedFacilityId,
  setSelectedFacilityId,
  onAddBooking,
}: BookViewProps) {
  // Available dates
  const dates = [
    { dayName: 'MON', label: '12', full: 'Mon, Oct 12' },
    { dayName: 'TUE', label: '13', full: 'Tue, Oct 13' },
    { dayName: 'WED', label: '14', full: 'Wed, Oct 14' },
    { dayName: 'THU', label: '15', full: 'Thu, Oct 15' },
    { dayName: 'FRI', label: '16', full: 'Fri, Oct 16' },
  ];

  const initialSlots: TimeSlot[] = [
    { id: 't1', time: '09:00 AM', label: '1 Hour Slot', isBooked: false },
    { id: 't2', time: '10:30 AM', label: '1 Hour Slot', isBooked: false },
    { id: 't3', time: '01:00 PM', label: '1 Hour Slot', isBooked: false },
    { id: 't4', time: '02:30 PM', label: 'Occupied', isBooked: true },
    { id: 't5', time: '04:00 PM', label: '1 Hour Slot', isBooked: false },
    { id: 't6', time: '05:30 PM', label: '1 Hour Slot', isBooked: false },
  ];

  // Component states
  const [selectedDateIndex, setSelectedDateIndex] = useState(0);
  const [selectedSlotId, setSelectedSlotId] = useState('t3');
  const [customDuration, setCustomDuration] = useState('1h');
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  // Selected Facility details
  const activeFacility = facilities.find((f) => f.id === selectedFacilityId) || facilities[0];
  const activeDate = dates[selectedDateIndex];
  const activeSlot = initialSlots.find((s) => s.id === selectedSlotId) || initialSlots[2];

  // Calculated rates
  const baseRate = activeFacility.standardRate;
  const discount = activeFacility.studentDiscount;
  const netTotal = Math.max(0, baseRate - discount);

  const handleConfirm = () => {
    if (activeSlot.isBooked) {
      alert('Selected slot is occupied. Please select an open slot.');
      return;
    }

    const newBooking: Booking = {
      id: `book_usr_${Date.now()}`,
      facilityId: activeFacility.id,
      facilityName: activeFacility.id === 'fitness_center' ? 'Main Fitness Center - Yoga Studio' : activeFacility.name,
      facilityImageUrl: activeFacility.imageUrl,
      date: activeDate.full + ', 2024',
      time: activeSlot.time,
      duration: customDuration,
      status: 'confirmed',
      fee: netTotal === 0 ? 'Free' : `$${netTotal.toFixed(2)}`
    };

    onAddBooking(newBooking);
    setBookingConfirmed(true);

    // Auto clear notification after 4 secs
    setTimeout(() => {
      setBookingConfirmed(false);
    }, 4500);
  };

  // Helper map for icons matching amenities
  const getAmenityIcon = (name: string) => {
    const lower = name.toLowerCase();
    if (lower.includes('air') || lower.includes('condition')) return <Wind className="text-primary mb-1.5" size={20} />;
    if (lower.includes('water') || lower.includes('hydrate')) return <Droplet className="text-primary mb-1.5" size={20} />;
    if (lower.includes('score') || lower.includes('digital')) return <Tv className="text-primary mb-1.5" size={20} />;
    if (lower.includes('shower')) return <ShowerHead className="text-primary mb-1.5" size={20} />;
    return <CheckCircle className="text-primary mb-1.5" size={20} />;
  };

  return (
    <div className="space-y-6">
      {/* Back button simulation */}
      <div className="flex items-center justify-between">
        <button 
          onClick={() => setSelectedFacilityId(facilities[0].id)} 
          className="flex items-center gap-1.5 text-xs font-bold text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
        >
          <ChevronLeft size={16} />
          <span>Back to Facilities</span>
        </button>

        {/* Dropdown selector for active facility */}
        <div className="flex items-center gap-2">
          <label className="text-xs font-bold text-outline uppercase">Active Court:</label>
          <select
            value={selectedFacilityId}
            onChange={(e) => {
              setSelectedFacilityId(e.target.value);
              setBookingConfirmed(false);
            }}
            className="text-xs font-bold bg-surface-container-low border border-outline-variant rounded-lg px-3 py-1.5 focus:outline-none focus:border-primary text-primary cursor-pointer"
          >
            {facilities.map((fac) => (
              <option key={fac.id} value={fac.id}>
                {fac.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {bookingConfirmed && (
        <div className="p-4 bg-green-500/10 border-2 border-green-500/30 rounded-xl flex items-center justify-between text-green-800 text-sm font-semibold animate-pulse">
          <div className="flex items-center gap-2">
            <CheckCircle size={18} className="text-green-600 shrink-0" />
            <div>
              <p className="font-bold">Reservation Verified! 🎉</p>
              <p className="font-normal text-xs text-green-700">Your spot is locked in. Added to your Profile Activity history.</p>
            </div>
          </div>
          <button 
            onClick={() => setBookingConfirmed(false)}
            className="text-xs font-bold hover:underline opacity-80"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Main Grid View */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
        {/* Left Column: Image, Amenities & Rules */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Main Visual Image Banner */}
          <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-[0px_4px_22px_rgba(0,43,109,0.08)] bg-surface-container border border-outline-variant/20">
            <img
              alt={activeFacility.name}
              src={activeFacility.imageUrl}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-all duration-300"
            />
            <div className="absolute top-4 left-4">
              <span className="bg-secondary-container text-white font-bold text-xs px-3.5 py-1.5 rounded-full shadow-sm uppercase tracking-wider">
                {activeFacility.statusTag === 'full' ? 'At Capacity' : 'Available'}
              </span>
            </div>
          </div>

          {/* Details Card */}
          <div className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/30 custom-shadow space-y-6">
            <div>
              <h2 className="font-extrabold text-[28px] text-primary tracking-tight leading-snug">{activeFacility.name}</h2>
              
              <div className="flex flex-wrap items-center gap-4 text-on-surface-variant text-xs font-semibold mt-2">
                <span className="flex items-center gap-1">
                  <MapPin size={15} className="text-primary" />
                  {activeFacility.location}
                </span>
                <span className="flex items-center gap-1">
                  <Users2 size={15} className="text-primary" />
                  Limit: up to {activeFacility.id === 'fitness_center' ? 100 : 10} players
                </span>
              </div>
            </div>

            {/* Amenities Grid */}
            <div className="pt-2">
              <h3 className="font-bold text-xs uppercase text-primary tracking-widest mb-3">Amenities Included</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {activeFacility.amenities.map((item, i) => (
                  <div key={i} className="flex flex-col items-center justify-center p-3 bg-surface-container-low rounded-xl border border-outline-variant/30 text-center">
                    {getAmenityIcon(item)}
                    <span className="font-bold text-[11px] leading-tight text-on-surface line-clamp-1">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Rules guidelines */}
            <div className="pt-2 border-t border-outline-variant/40">
              <h3 className="font-bold text-xs uppercase text-primary tracking-widest mb-3">Facility Guidelines</h3>
              <ul className="space-y-3">
                {activeFacility.rules.map((rule, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs text-on-surface-variant font-medium">
                    <CheckCircle className="text-secondary shrink-0 mt-0.5" size={15} />
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Date, Slot Selection & Summary */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="bg-surface-container-lowest p-6 rounded-2xl border-2 border-primary-container/20 custom-shadow space-y-6">
            <h2 className="font-extrabold text-[20px] text-primary tracking-tight">Select Time Slot</h2>

            {/* Date scroller */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-outline uppercase tracking-wider">Select Date</label>
              <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-1">
                {dates.map((dateObj, idx) => {
                  const isSelected = selectedDateIndex === idx;
                  return (
                    <button
                      key={idx}
                      onClick={() => {
                        setSelectedDateIndex(idx);
                        setBookingConfirmed(false);
                      }}
                      className={`flex flex-col items-center justify-center min-w-[62px] p-3 rounded-xl border transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-primary text-white border-primary shadow-md'
                          : 'bg-surface-container border-outline-variant hover:border-primary text-on-surface'
                      }`}
                    >
                      <span className={`text-[10px] font-bold ${isSelected ? 'opacity-90' : 'text-on-surface-variant'}`}>
                        {dateObj.dayName}
                      </span>
                      <span className="text-base font-extrabold mt-0.5">{dateObj.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Time slot selectors */}
            <div className="space-y-2 pt-2">
              <label className="block text-xs font-bold text-outline uppercase tracking-wider">Available Slots</label>
              <div className="grid grid-cols-2 gap-2.5">
                {initialSlots.map((slot) => {
                  const isSelected = selectedSlotId === slot.id;
                  const isBooked = slot.isBooked;

                  return (
                    <button
                      key={slot.id}
                      type="button"
                      disabled={isBooked}
                      onClick={() => {
                        setSelectedSlotId(slot.id);
                        setBookingConfirmed(false);
                      }}
                      className={`flex flex-col text-left p-3.5 rounded-xl border-2 transition-all ${
                        isBooked
                          ? 'bg-surface-container-low border-outline-variant/35 opacity-45 cursor-not-allowed'
                          : isSelected
                          ? 'border-primary bg-primary/5 text-primary'
                          : 'border-outline-variant bg-surface-container-lowest hover:border-primary text-on-surface'
                      }`}
                    >
                      <span className="font-bold text-sm leading-none">{slot.time}</span>
                      <span className="text-[10px] font-semibold opacity-75 mt-1">
                        {isBooked ? 'Occupied' : slot.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Duration Selector slider or buttons */}
            <div className="pt-2 flex justify-between items-center bg-surface-container-low p-3 rounded-xl">
              <div>
                <p className="text-xs font-bold text-on-surface">Target Duration</p>
                <p className="text-[10px] font-medium text-outline">Standard slot segments</p>
              </div>
              <div className="flex gap-1.5">
                {['1h', '1.5h', '2h'].map((val) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setCustomDuration(val)}
                    className={`px-3 py-1 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
                      customDuration === val
                        ? 'bg-primary text-white'
                        : 'bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container'
                    }`}
                  >
                    {val}
                  </button>
                ))}
              </div>
            </div>

            {/* Rates calculation & total summary bottom block */}
            <div className="pt-4 border-t border-outline-variant/40">
              <div className="flex justify-between items-center mb-5">
                <div>
                  <p className="text-[10px] font-bold text-outline uppercase tracking-wider">Booking Slot</p>
                  <p className="font-extrabold text-xs text-primary truncate max-w-[200px]">
                    {activeDate.full} • {activeSlot.time}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-bold text-outline uppercase tracking-wider">Rate Total</p>
                  <div className="flex items-center gap-1 justify-end leading-none">
                    {netTotal === 0 ? (
                      <span className="font-extrabold text-sm text-green-700 uppercase">Free</span>
                    ) : (
                      <>
                        <span className="font-extrabold text-[18px] text-primary">${netTotal.toFixed(2)}</span>
                        {discount > 0 && (
                          <span className="text-[10px] text-secondary font-bold line-through ml-1">
                            ${baseRate}
                          </span>
                        )}
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* Confirm button */}
              <button
                type="button"
                onClick={handleConfirm}
                className="w-full bg-secondary-container text-white py-4 rounded-xl font-bold text-sm hover:brightness-110 cursor-pointer shadow-md hover:shadow-lg transition-all active:scale-[0.98] flex items-center justify-center gap-2"
              >
                <Zap size={16} />
                <span>Confirm Booking</span>
              </button>
            </div>
          </div>

          {/* Help box */}
          <div className="bg-tertiary text-white p-4 rounded-2xl flex items-center gap-3">
            <HelpCircle className="text-tertiary-fixed-dim" size={24} />
            <div>
              <p className="font-extrabold text-xs">Need reservation help?</p>
              <p className="text-[10px] text-white/80 mt-0.5 leading-snug">
                Contact our athletic division at <span className="underline">info@varsityhub.edu</span> for tournaments, clubs, or custom team practices.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
