import { User, Facility, Match, Booking, Alert } from './types';

export const mockUsers: Record<string, User> = {
  alex_rivera: {
    id: '20241022',
    name: 'Alex Rivera',
    email: 'alex.rivera@varsity.edu',
    role: 'athlete',
    avatarUrl: '/images/athlete.jpg',
    dept: 'Dept. of Athletics',
    yearOfStudy: 'Senior',
    totalBookings: 48,
    hoursThisWeek: 12,
    rewardPoints: 450,
    streakDays: 5,
    completionPercentage: 85,
    medicalCleared: false,
  },
  alex_carter: {
    id: '99991234',
    name: 'Alex Carter',
    email: 'a.carter@varsity.edu',
    role: 'staff',
    avatarUrl: '/images/manager.jpg',
    totalBookings: 0,
    hoursThisWeek: 0,
    rewardPoints: 0,
    streakDays: 0,
    completionPercentage: 100,
    medicalCleared: true,
  }
};

export const defaultFacilities: Facility[] = [
  {
    id: 'bball_1',
    name: 'Basketball Court 1',
    location: 'North Pavilion Stadium • Level 2',
    capacityText: 'Available',
    maxOccupancy: 10,
    currentOccupancy: 2,
    occupancyPercentage: 20,
    statusText: 'Open',
    imageUrl: '/images/bball-1.jpg',
    statusTag: 'available',
    amenities: ['Hydration Station', 'Full Air Conditioning', 'Scoreboard Access'],
    rules: [
      'Non-marking athletic shoes required.',
      'Check-in at the front desk 5 minutes before your slot.',
      'No food or sugary drinks allowed on the court.'
    ],
    standardRate: 15.0,
    studentDiscount: 5.0
  },
  {
    id: 'fitness_center',
    name: 'Main Fitness Center',
    location: 'North Center • Level 1 & 2',
    capacityText: 'Filling Up',
    maxOccupancy: 100,
    currentOccupancy: 78,
    occupancyPercentage: 78,
    statusText: 'Current peak hours. Most cardio machines are occupied, but free weights remain available.',
    imageUrl: '/images/fitness-center.jpg',
    statusTag: 'near-capacity',
    amenities: ['Locker Rooms', 'Cardio Deck', 'Free Weights Area', 'Towel Service'],
    rules: [
      'Wipe down machines after use.',
      'Re-rack all weights and dumbbells.',
      'Appropriate collegiate athletic wear required.'
    ],
    standardRate: 10.0,
    studentDiscount: 10.0 // Free for students
  },
  {
    id: 'olympic_pool',
    name: 'Olympic Pool',
    location: 'Aquatic Wing • Lower Level',
    capacityText: 'Available',
    maxOccupancy: 80,
    currentOccupancy: 12,
    occupancyPercentage: 12,
    statusText: '4 lanes open for lap swim.',
    imageUrl: '/images/olympic-pool.jpg',
    statusTag: 'available',
    amenities: ['Olympic Dive Platform', 'Lane Lines Raised', 'Heated Showers', 'Swim Kickboards'],
    rules: [
      'Proper swimwear required. Swim caps recommended.',
      'No running on deck.',
      'Shower thoroughly before entering the water.'
    ],
    standardRate: 12.0,
    studentDiscount: 4.0
  },
  {
    id: 'north_courts',
    name: 'North Courts (B-Ball)',
    location: 'North Wing • Floor 1',
    capacityText: 'At Capacity',
    maxOccupancy: 20,
    currentOccupancy: 20,
    occupancyPercentage: 100,
    statusText: 'Courts currently occupied with practice. Join the waitlist.',
    imageUrl: '/images/north-courts.jpg',
    statusTag: 'full',
    amenities: ['Adjustable Hoops', 'Clean Markings', 'Spectator Bleachers'],
    rules: [
      'Collegiate ID validation required at gate.',
      'Do not hang on rims.',
      'Court rotations occur every hour.'
    ],
    standardRate: 15.0,
    studentDiscount: 5.0
  },
  {
    id: 'tennis_center',
    name: 'Tennis Center',
    location: 'East Fields • Outdoor Track',
    capacityText: 'Available',
    maxOccupancy: 16,
    currentOccupancy: 7,
    occupancyPercentage: 45,
    statusText: 'Open for booking.',
    imageUrl: '/images/tennis-center.jpg',
    statusTag: 'available',
    amenities: ['Hardcourts', 'Windbreakers', 'Ball Hoppers', 'Under Floodlights'],
    rules: [
      'Singles and doubles allowed.',
      'Clean footwear only. No dark soles.',
      'Check net height setup.'
    ],
    standardRate: 18.0,
    studentDiscount: 6.0
  },
  {
    id: 'squash_arena',
    name: 'Squash Arena',
    location: 'Athletics Annex • Floor 1',
    capacityText: 'Available',
    maxOccupancy: 8,
    currentOccupancy: 1,
    occupancyPercentage: 12,
    statusText: 'Open for booking.',
    imageUrl: '/images/squash-arena.jpg',
    statusTag: 'available',
    amenities: ['Glasswall Court', 'Non-rebound Siding', 'Racquet Rental'],
    rules: [
      'Protective eye goggles must be worn at all times.',
      'Only use squash approved balls.',
      'Clean wood shoes only.'
    ],
    standardRate: 14.0,
    studentDiscount: 4.0
  },
  {
    id: 'field_house',
    name: 'Field House',
    location: 'Varsity Green Dome • Indoor Turf',
    capacityText: 'Full',
    maxOccupancy: 50,
    currentOccupancy: 50,
    occupancyPercentage: 100,
    statusText: 'Reserved for team practice.',
    imageUrl: '/images/field-house.jpg',
    statusTag: 'full',
    amenities: ['Championship Turf', 'Speed Nets', 'Coaches Deck', 'Indoor Concourse'],
    rules: [
      'Molded cleats or turf trainers only.',
      'No metal studs.',
      'Adhere to team reservation slots precisely.'
    ],
    standardRate: 25.0,
    studentDiscount: 10.0
  }
];

export const defaultMatches: Match[] = [
  {
    id: 'match_1',
    title: 'Downtown 3v3 Heat',
    sport: 'Basketball',
    venue: 'Grand Arena - Court 4',
    dateLabel: 'Today',
    timeLabel: '06:00 PM',
    duration: '2 hrs',
    skillLevel: 'Intermediate',
    genderType: 'Co-ed',
    maxPlayers: 6,
    currentPlayers: 4,
    imageUrl: '/images/match-1.jpg',
    joined: false,
    participants: ['Ryan P.', 'David S.', 'Tyler M.']
  },
  {
    id: 'match_2',
    title: 'Singles Championship Prep',
    sport: 'Tennis',
    venue: 'Varsity Courts - No. 1',
    dateLabel: 'Tomorrow',
    timeLabel: '10:00 AM',
    duration: '1 hr',
    skillLevel: 'Varsity Pro',
    genderType: 'Open',
    maxPlayers: 2,
    currentPlayers: 1,
    imageUrl: '/images/tennis-center.jpg',
    joined: false,
    participants: ['Alex Rivera']
  },
  {
    id: 'match_3',
    title: 'Sunday Morning Kick',
    sport: 'Soccer',
    venue: 'West Field - Pitch B',
    dateLabel: 'Sun',
    timeLabel: '08:30 AM',
    duration: '1 hr 30 mins',
    skillLevel: 'Novice',
    genderType: 'Co-ed',
    maxPlayers: 14,
    currentPlayers: 8,
    imageUrl: '/images/field-house.jpg',
    joined: false,
    participants: ['Caleb L.', 'Megan B.', 'Jessica M.', 'Devon K.']
  },
  {
    id: 'match_4',
    title: 'Spike Night Smash',
    sport: 'Volleyball',
    venue: 'Student Union Gym',
    dateLabel: 'Sat',
    timeLabel: '07:00 PM',
    duration: '2 hrs',
    skillLevel: 'Intermediate',
    genderType: 'Co-ed',
    maxPlayers: 12,
    currentPlayers: 11,
    imageUrl: '/images/match-4.jpg',
    joined: false,
    participants: ['Sarah L.', 'Kyle J.', 'Marcus V.', 'Maya E.', 'Aisha K.']
  },
  {
    id: 'match_5',
    title: '5v5 Full Court Scrimmage',
    sport: 'Basketball',
    venue: 'Main Campus Arena',
    dateLabel: 'Today',
    timeLabel: '06:30 PM',
    duration: '2 hrs',
    skillLevel: 'Advanced',
    genderType: 'Co-ed',
    maxPlayers: 10,
    currentPlayers: 7,
    imageUrl: '/images/bball-1.jpg',
    joined: false,
    participants: ['James K.', 'Will S.', 'Carlos D.']
  },
  {
    id: 'match_6',
    title: 'Intramural Prep Session',
    sport: 'Soccer',
    venue: 'North Field Turfs',
    dateLabel: 'Tomorrow',
    timeLabel: '04:00 PM',
    duration: '1 hr 30 mins',
    skillLevel: 'Novice',
    genderType: 'Men\'s',
    maxPlayers: 22,
    currentPlayers: 22,
    imageUrl: '/images/field-house.jpg',
    joined: false,
    participants: ['Dan R.', 'Sam T.', 'John W.']
  },
  {
    id: 'match_7',
    title: 'Doubles Drills & Play',
    sport: 'Tennis',
    venue: 'South Campus Courts',
    dateLabel: 'Sat',
    timeLabel: '09:00 AM',
    duration: '2 hrs',
    skillLevel: 'Intermediate',
    genderType: 'Open',
    maxPlayers: 4,
    currentPlayers: 3,
    imageUrl: '/images/tennis-center.jpg',
    joined: false,
    participants: ['Nate F.', 'Zoe C.', 'Clara L.']
  }
];

export const defaultBookings: Booking[] = [
  {
    id: 'booking_1',
    facilityId: 'bball_1',
    facilityName: 'Basketball Court 1',
    facilityImageUrl: '/images/bball-1.jpg',
    date: 'Oct 22, 2024',
    time: '01:00 PM',
    duration: '1h',
    status: 'confirmed',
    fee: '$10.00'
  },
  {
    id: 'booking_2',
    facilityId: 'fitness_center',
    facilityName: 'Main Fitness Center - Yoga Studio',
    facilityImageUrl: '/images/fitness-center.jpg',
    date: 'Oct 22, 2024',
    time: '04:00 PM',
    duration: '1.5h',
    status: 'checked-in',
    fee: 'Free'
  },
  {
    id: 'booking_3',
    facilityId: 'olympic_pool',
    facilityName: 'Olympic Pool - Lane 4',
    facilityImageUrl: '/images/olympic-pool.jpg',
    date: 'Oct 21, 2024',
    time: '11:00 AM',
    duration: '1h 30m',
    status: 'completed',
    fee: '$8.00'
  },
  {
    id: 'booking_4',
    facilityId: 'tennis_center',
    facilityName: 'Tennis Court 2',
    facilityImageUrl: '/images/tennis-center.jpg',
    date: 'Oct 12, 2024',
    time: '02:00 PM',
    duration: '2h',
    status: 'completed',
    fee: '$12.00'
  }
];

export const defaultAlerts: Alert[] = [
  {
    id: 'alert_1',
    title: 'Treadmill #4 Maintenance',
    description: 'Scheduled for repair at 2:00 PM today. Ensure out-of-order sign is visible.',
    badge: 'urgent',
    type: 'maintenance'
  },
  {
    id: 'alert_2',
    title: 'Deep Clean: Locker Rooms',
    description: 'Tonight at 11:00 PM. Verify all cleaning agent supplies are stocked.',
    badge: 'info',
    type: 'cleaning'
  }
];

export const mockPendingRequests = [
  {
    id: 'req_1',
    facilityName: 'Tennis Court 2',
    timeText: 'Today, 4:00 PM - 5:30 PM',
    requester: 'M. Johnson',
    association: 'Club Team'
  },
  {
    id: 'req_2',
    facilityName: 'Studio A',
    timeText: 'Tomorrow, 10:00 AM - 11:00 AM',
    requester: 'S. Williams',
    association: 'Zumba Club'
  },
  {
    id: 'req_3',
    facilityName: 'Squash Arena Court 1',
    timeText: 'Oct 24, 02:00 PM - 03:00 PM',
    requester: 'R. Davis',
    association: 'Independent Study'
  }
];
