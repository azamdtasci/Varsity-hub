import React, { useState } from 'react';
import { 
  ShieldAlert, 
  Activity, 
  Check, 
  X, 
  AlertTriangle, 
  BellRing, 
  SlidersHorizontal,
  FolderOpen,
  Plus, 
  Trash2,
  Lock,
  DoorOpen
} from 'lucide-react';
import { Facility, Alert } from '../types';
import { mockPendingRequests } from '../data';

interface AdminViewProps {
  facilities: Facility[];
  onToggleFacilityStatus: (facilityId: string) => void;
  alerts: Alert[];
  onAddAlert: (alert: Alert) => void;
  onRemoveAlert: (alertId: string) => void;
}

export default function AdminView({
  facilities,
  onToggleFacilityStatus,
  alerts,
  onAddAlert,
  onRemoveAlert,
}: AdminViewProps) {
  // Pending request approval status array
  const [requests, setRequests] = useState(mockPendingRequests);
  const [justApproved, setJustApproved] = useState<Record<string, 'approved' | 'denied'>>({});

  // States for manual custom Alert insertion
  const [alertTitle, setAlertTitle] = useState('');
  const [alertType, setAlertType] = useState<'maintenance' | 'cleaning'>('maintenance');

  const handleApprove = (id: string, action: 'approved' | 'denied') => {
    setJustApproved(prev => ({
      ...prev,
      [id]: action
    }));
    setTimeout(() => {
      setRequests(prev => prev.filter(r => r.id !== id));
    }, 1500);
  };

  const handleAddCustomAlert = (e: React.FormEvent) => {
    e.preventDefault();
    if (!alertTitle.trim()) return;

    const newAlert: Alert = {
      id: `alert_usr_${Date.now()}`,
      title: alertTitle,
      description: `Manual Staff broadcast submitted at ${new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}. Check details immediately.`,
      badge: 'urgent',
      type: alertType
    };

    onAddAlert(newAlert);
    setAlertTitle('');
  };

  return (
    <div className="space-y-6">
      {/* Intro section */}
      <section className="space-y-1 prose max-w-none">
        <h2 className="font-extrabold text-[32px] text-primary tracking-tight leading-none">Manager Dashboard</h2>
        <p className="text-on-surface-variant text-sm font-medium">
          Logged in as <strong>Alex Carter (Staff Supervisor)</strong>. Oversee campus facilities and approve reservation queues.
        </p>
      </section>

      {/* Trailing dashboard statistics widget blocks */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter">
        <div className="p-5 bg-primary text-white rounded-2xl border border-primary-container custom-shadow flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] uppercase font-bold tracking-widest text-[#93b2ff]">Active Checkout Total</span>
            <p className="font-extrabold text-3xl leading-snug">148 Students</p>
            <p className="text-[10px] text-white/70">Occupancy index high today</p>
          </div>
          <Activity size={32} className="opacity-80 animate-pulse text-[#93b2ff]" />
        </div>

        <div className="p-5 bg-surface-container-lowest rounded-2xl border border-outline-variant/30 custom-shadow flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] uppercase font-bold tracking-widest text-outline">Active Staff Alerts</span>
            <p className="font-extrabold text-3xl text-secondary leading-snug">{alerts.length} Broadcasts</p>
            <p className="text-[10px] text-on-surface-variant">Maintenance & Cleaning priorities</p>
          </div>
          <ShieldAlert size={32} className="text-secondary opacity-80" />
        </div>

        <div className="p-5 bg-surface-container-lowest rounded-2xl border border-outline-variant/30 custom-shadow flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] uppercase font-bold tracking-widest text-outline">Open Reservation Requests</span>
            <p className="font-extrabold text-3xl text-[#002b6d] leading-snug">{requests.length} Queued</p>
            <p className="text-[10px] text-on-surface-variant">Intramural & Club approvals</p>
          </div>
          <FolderOpen size={32} className="text-primary opacity-80" />
        </div>
      </div>

      {/* Main split grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
        {/* Left Column: Live facility override states (7-cols) */}
        <div className="lg:col-span-7 bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/30 custom-shadow space-y-4">
          <div className="flex justify-between items-center pb-2 border-b border-outline-variant/30">
            <div>
              <h3 className="font-extrabold text-[18px] text-primary">Live Court Toggle Override</h3>
              <p className="text-xs text-outline font-medium">Quick state switch for students booking calendars</p>
            </div>
            <SlidersHorizontal size={18} className="text-primary opacity-65" />
          </div>

          <div className="space-y-3.5 pt-2">
            {facilities.slice(0, 5).map((fac) => {
              const isOpen = fac.statusTag !== 'full';
              return (
                <div key={fac.id} className="p-4 bg-surface-container-low rounded-xl border border-outline-variant/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg overflow-hidden shrink-0 border border-outline-variant/20">
                      <img 
                        alt="Court Thumbnail" 
                        src={fac.imageUrl} 
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover" 
                      />
                    </div>
                    <div>
                      <h4 className="font-bold text-xs text-primary leading-tight">{fac.name}</h4>
                      <p className="text-[10px] text-outline font-semibold leading-none mt-1">{fac.location}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5">
                    {/* Status Badge */}
                    <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${
                      isOpen ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                    }`}>
                      {isOpen ? 'AVAILABLE' : 'CLOSED/AT CAPACITY'}
                    </span>

                    {/* Checkbox-style dynamic Toggler switch */}
                    <button
                      type="button"
                      onClick={() => onToggleFacilityStatus(fac.id)}
                      className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                        isOpen ? 'bg-green-600' : 'bg-red-650'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-sm transition duration-200 ease-in-out ${
                          isOpen ? 'translate-x-4' : 'translate-x-0'
                        }`}
                      />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Pending Approval stream & Live Alerts Broadcaster (5-cols) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Pending Approval list */}
          <div className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/30 custom-shadow space-y-4">
            <h3 className="font-extrabold text-[18px] text-primary">Pending Club Bookings</h3>

            {requests.length === 0 ? (
              <div className="p-8 text-center bg-surface-container-low rounded-xl border border-dashed border-outline-variant">
                <p className="text-xs font-bold text-green-800">Clear queue! No pending requests.</p>
                <p className="text-[10px] text-outline mt-0.5">All student club reservations are finalized.</p>
              </div>
            ) : (
              <div className="space-y-3 max-h-[240px] overflow-y-auto hide-scrollbar">
                {requests.map((req) => {
                  const state = justApproved[req.id];

                  return (
                    <div 
                      key={req.id} 
                      className={`p-3 rounded-xl border transition-all duration-300 ${
                        state === 'approved' 
                          ? 'bg-green-50 border-green-300 scale-95 opacity-50' 
                          : state === 'denied' 
                          ? 'bg-red-50 border-red-200 scale-95 opacity-50' 
                          : 'bg-surface-container-low border-outline-variant/30'
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-bold text-xs text-primary leading-tight">{req.facilityName}</p>
                          <p className="text-[10px] text-outline font-semibold mt-0.5">{req.timeText}</p>
                          <p className="text-[10px] text-secondary font-bold uppercase mt-1">By: {req.requester} ({req.association})</p>
                        </div>

                        {state ? (
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                            state === 'approved' ? 'bg-green-150 text-green-800' : 'bg-red-150 text-red-800'
                          }`}>
                            {state === 'approved' ? 'Approved ✓' : 'Rejected X'}
                          </span>
                        ) : (
                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              onClick={() => handleApprove(req.id, 'approved')}
                              className="p-1 bgColor bg-green-100 hover:bg-green-200 rounded text-green-800 transition-colors cursor-pointer"
                              title="Approve Reservation"
                            >
                              <Check size={14} className="stroke-[3.5px]" />
                            </button>
                            <button
                              onClick={() => handleApprove(req.id, 'denied')}
                              className="p-1 bg-red-100 hover:bg-red-200 rounded text-red-800 transition-colors cursor-pointer"
                              title="Reject Reservation"
                            >
                              <X size={14} className="stroke-[3.5px]" />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Alert Broadcast Station */}
          <div className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/30 custom-shadow space-y-4">
            <h3 className="font-extrabold text-[18px] text-primary flex items-center gap-1.5">
              <BellRing size={18} className="text-secondary animate-swing" />
              Broadcaster Alerts
            </h3>

            {/* List Active Alerts */}
            <div className="space-y-2.5 max-h-[200px] overflow-y-auto pr-1 hide-scrollbar">
              {alerts.length === 0 ? (
                <p className="text-[11px] text-outline text-center py-4 font-semibold">No active warnings issued to students.</p>
              ) : (
                alerts.map((a) => (
                  <div key={a.id} className="p-3 bg-red-500/5 rounded-xl border border-red-500/10 flex items-start gap-2 justify-between">
                    <div className="flex items-start gap-2">
                      <AlertTriangle size={15} className="text-secondary shrink-0 mt-0.5" />
                      <div>
                        <p className="font-extrabold text-xs text-primary leading-tight">{a.title}</p>
                        <p className="text-[10px] text-on-surface-variant font-medium mt-1 leading-snug">
                          {a.description}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => onRemoveAlert(a.id)}
                      className="p-1 text-outline hover:text-error hover:bg-error/5 rounded-md transition-colors"
                      title="Clear alert"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Set alert input form */}
            <form onSubmit={handleAddCustomAlert} className="pt-2 border-t border-outline-variant/40 space-y-3">
              <div>
                <label className="block text-[10px] font-bold text-outline uppercase tracking-wider mb-1">Issue Student broadcast alert</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    required
                    value={alertTitle}
                    onChange={(e) => setAlertTitle(e.target.value)}
                    placeholder="e.g. Squash Arena - Glass Panel cleaning"
                    className="flex-1 h-9 border border-outline-variant bg-surface-container-low rounded-lg px-2 text-xs font-medium focus:outline-none focus:border-primary text-on-surface"
                  />
                  <button
                    type="submit"
                    className="bg-primary hover:bg-primary-container text-white text-xs font-bold px-3 py-1 rounded-lg flex items-center gap-1 shrink-0"
                  >
                    <Plus size={14} />
                    Post
                  </button>
                </div>
              </div>

              <div className="flex gap-4">
                <label className="flex items-center gap-1.5 text-[10px] font-bold text-on-surface-variant cursor-pointer">
                  <input
                    type="radio"
                    name="alertType"
                    checked={alertType === 'maintenance'}
                    onChange={() => setAlertType('maintenance')}
                    className="accent-primary"
                  />
                  <span>🛠️ Maintenance Alert</span>
                </label>
                <label className="flex items-center gap-1.5 text-[10px] font-bold text-on-surface-variant cursor-pointer">
                  <input
                    type="radio"
                    name="alertType"
                    checked={alertType === 'cleaning'}
                    onChange={() => setAlertType('cleaning')}
                    className="accent-primary"
                  />
                  <span>🧹 Deep Clean Alert</span>
                </label>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
