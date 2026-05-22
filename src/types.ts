export interface User {
  id: string;
  name: string;
  email: string;
  role: 'athlete' | 'staff';
  avatarUrl: string;
  dept?: string;
  yearOfStudy?: string;
  totalBookings: number;
  hoursThisWeek: number;
  rewardPoints: number;
  streakDays: number;
  completionPercentage: number;
  medicalCleared: boolean;
}

export interface Facility {
  id: string;
  name: string;
  location: string;
  capacityText: string;
  maxOccupancy: number;
  currentOccupancy: number;
  occupancyPercentage: number;
  statusText: string;
  imageUrl: string;
  statusTag: 'available' | 'near-capacity' | 'at-capacity' | 'limited' | 'full';
  amenities: string[];
  rules: string[];
  standardRate: number;
  studentDiscount: number;
}

export interface TimeSlot {
  id: string;
  time: string;
  label: string;
  isBooked: boolean;
}

export interface Match {
  id: string;
  title: string;
  sport: string;
  venue: string;
  dateLabel: string;
  timeLabel: string;
  duration: string;
  skillLevel: 'Novice' | 'Intermediate' | 'Varsity Pro' | 'Advanced';
  genderType: 'Co-ed' | 'Men\'s' | 'Women\'s' | 'Open';
  maxPlayers: number;
  currentPlayers: number;
  imageUrl: string;
  joined: boolean;
  participants: string[];
}

export interface Booking {
  id: string;
  facilityId: string;
  facilityName: string;
  facilityImageUrl: string;
  date: string;
  time: string;
  duration: string;
  status: 'confirmed' | 'pending' | 'cancelled' | 'checked-in' | 'active' | 'completed';
  fee: string;
}

export interface Alert {
  id: string;
  title: string;
  description: string;
  badge: 'urgent' | 'info';
  type: 'maintenance' | 'cleaning';
}

export interface NotificationPreferences {
  bookingReminders: boolean;
  matchInvitations: boolean;
  facilityUpdates: boolean;
  promotionalEvents: boolean;
}
