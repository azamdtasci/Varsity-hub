import { User, Facility, Match, Booking, Alert } from './types';

export const mockUsers: Record<string, User> = {
  alex_rivera: {
    id: '20241022',
    name: 'Alex Rivera',
    email: 'alex.rivera@varsity.edu',
    role: 'athlete',
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCGNHy1ufv7EyIrLGKLJsFQ7cndxI20uOG0asphZjheiKoFF5VND88raauIjxEnB9yM7-TDssNHGNWNmcSMv8nQr1pVZJLwjrPPBR-I8mqHTLQQ9JKwljSviWw6NcCXJnjnIHElacWhgr6bd5hb5N6CDHWH9pzwjaoXHAoYVUziFbEBXjrIb_3ZraffT2RsA5IKziN8veobmLYrTsgQkTBCaQP-fvkcr1qPLNdIZU5v7_zNQG3WD1ut1S9S9SZHsvadwAZpNfKgQHeN',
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
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBJb1lCDln9HQc93MOia-o7I0Qw8lfbEzOcMu2JzgNCgxMQjwXZlUTBwiYUl2WHPANrCEVjwMOsLbm4yUQ4XhAdt8Kb7fEzJZy54cdwmRfHindrr-OHz31gQ55EWu8d8neAUkkl9_TSYmjZLRcYP83VW7vif5V8C5I8El4I1LHUnaUewoRN56pHOqINBeNbpkMpnJnSM5sAiw3YljaomQqTBQFA-VuNZ8_sxoQwl-i9diRvxCQobrtaTMjrYP_Ft8RGXneAOCB8bPGe',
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
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCLHtO2BLQykTVh4b3mYWnsEINV5n6fJgHKZW6RpndOAkWwqS52wjlXe2kCxYlpEuZ35kO7mTyWiPDOrDU_22wSbos4xMqdT4Nh6eydg6cTznhXl-6fTV2gG0H-vhX5zCM-4EpxSitTMnbdAwIvrJ8p25qHrm1PZ7b8uClHMAVkKfZ5vPXMk4OfR3mifhowGBOWIHp-aijFzdQUnoMHTfjPNNTjJKTO9TUJBa5tHAy_v8b_2NlbBypZNBQn3D99BTRaE6cpmzo6K3qn',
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
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCJHxhy_vmarqypUmg70n1rlntJqjcRjVTKsGmwVc6uovTcS46ySDGovv8kjLFSBA7LpH9ZF81D0Y6pbOtyz1mF0xMzmXyqbXl5q0HH6aXYJXJw7Vc1NSPcEuWUMZpN_TF39OC2m0i7RVx0hv6qBKRYWTofRp3MAimaw4lOoZGAs7Dw0TOfAhT4qKDi7XdpI4styphFL669D68fet7eKfVviQFt9Tu-d3EpeaAQn7Di6ywP0EUdg4qwiRI4nSf1iYzOUEXHDLUZzBs_',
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
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD2v5q63VvJJYFngvQbHsVnp1HsLqHcjKvErKhiYQvad56l7tWXLSOrvnJqpPQ7aJjEvL9TFcnaNyeIVWzOXpyztUf2sM8hohGrGLFqBNcvwldOt0XXJRPzM1pPLK4q4FXIWpX6w64KsYlWZv4yCeENjbmT7utUVDz-Bdo6ys0QMBrEVm0BLCgUzVf6xZjBorL5t35lMLCWA5GP_8Rrl5jmBZ33-fzZjfaBUUfcref3pYkRZo3h9RzFqU7ST5l0Rk1pgx8RYiZuolBT',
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
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCs5WBPM6G0HtfKPIC50ncT7T3iWBm9LMbp1pr_9lD7VwjSpDhYKcUFjSoUd-g8qh0LcSF3hanYLwsYeKZOtjfwagluy5frZEsc9iYchXXsZmWhPe1VcOzW3ZK-XMKI_bNpj_imkVbLhGEfNq1R-lC8_vF8AOeqaGb-4deCkhYqZUzxjcqmULS6vBMBV2_2zH3UTVAYiM0OZ8ODflXsGY13XM4Luc_ftHM-WZPkoxoiX1GjGbQH0D_rob0FR_hUyrKGK7WuDwgsGV4n',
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
    statusText: 'Open for booking. Pristine blue tennis courts.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBcdOLsW_kZZQyoFt-soIO0doA56R3via7iAsy1LDy1RiEYC8MidTdEzsBsvkJYlxsUjoeFX0fGM7z5yEmvtpoohlNpgYylQYXHdDZTjrEEdRDjvNybKinMBihK9-oFJOCNXQSBxxVB-tyfUfkbqkSYQfNwG_MN0-CpSgt3dakxljt1EW41FngIvN7fqzRTewfpEg6bpUeaPRRWXdQHi7LqtRLs9rBd69uUSo-qsVepvnN36v_DLmvki67wV5oaef2yem8r3ZBBrn2C',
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
    statusText: 'Clean minimalist courts.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDxpKr-6QlY5hb2WSO7RPI9q_9zOB8WzACtgcR2HCADTVQLMdIBfAJJFF3_OXvLVwmmzODgtIyC2_OQXCu9kEF7Jjzux4e5RrmOwTUjuaLukkE4uFIuod2nRbDlRTFOlULWyt7KD7n-hVu5270QECIMNlPO0T6CrmwCY7-2CNA3K3_dVHo5reDRFjS5XUtqurp49m9N_LZqTVZg2MsZRABdLx-8juLI9CRwuleOUagODFLi7P-azf4sS_31jxt4lrHEWqIjnTrcWOtF',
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
    statusText: 'Elite turf fully locked in for drills.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDy7qMdTbu802rC6cVlVM1pJmRoMEDAkMOTlrNzPqMOAb6rS1JSIMaFnEIRdhaH3xtWYw56CCKANB8Xlvjv9ZFfXMQwyKxoO5XJSJJUr4dUI-sT1PL-Vr7qaXIa7P33ziEs9yJTVUrD5B2eT2cCbTs5s-5Lcz5QUU6EVqN-_EuZ7SqRz9jp4K2EKwrHXEXwtw4yBe78h315Fy8mniG871rxGJBQ-RXUkOkFH-jT2PgbPrSVFoLhDEn3-THIN5K33F6ATU40RM61tn9q',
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
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBLy0t35pnxhK-le56lwnf6REvI7dMLVFqGHg-M9WjQLOqw52VnbbHJAwh4-6O9GEmHlzbSOtF-0_S1dtzCKwtAVHL8YnZJWO2-JEuW-yDMnKaFrDNcGohLO4sq8-Di89dla4-Mlj91Asl4WK4Bs2C601HSKYkfWD6TUYUHV0nW-sQ2Hz0FxQeNACuA3OvTMuVCKpdMmGjFecAWfCj_W6GXqTEHQ96pruvL0JZJBwwWb06xByatghaim8_Cg2qPb74MD_ecdyjmrVzH',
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
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBcdOLsW_kZZQyoFt-soIO0doA56R3via7iAsy1LDy1RiEYC8MidTdEzsBsvkJYlxsUjoeFX0fGM7z5yEmvtpoohlNpgYylQYXHdDZTjrEEdRDjvNybKinMBihK9-oFJOCNXQSBxxVB-tyfUfkbqkSYQfNwG_MN0-CpSgt3dakxljt1EW41FngIvN7fqzRTewfpEg6bpUeaPRRWXdQHi7LqtRLs9rBd69uUSo-qsVepvnN36v_DLmvki67wV5oaef2yem8r3ZBBrn2C',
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
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDy7qMdTbu802rC6cVlVM1pJmRoMEDAkMOTlrNzPqMOAb6rS1JSIMaFnEIRdhaH3xtWYw56CCKANB8Xlvjv9ZFfXMQwyKxoO5XJSJJUr4dUI-sT1PL-Vr7qaXIa7P33ziEs9yJTVUrD5B2eT2cCbTs5s-5Lcz5QUU6EVqN-_EuZ7SqRz9jp4K2EKwrHXEXwtw4yBe78h315Fy8mniG871rxGJBQ-RXUkOkFH-jT2PgbPrSVFoLhDEn3-THIN5K33F6ATU40RM61tn9q',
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
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCUq0A650KLtgNNtoLW7OnlyEX3tILsGBssejD7MSPjBirjiEihHQClbsI2Nu9Ly3rJlEkUauhiZ_vk65MQ7b7KCkE9Fbw_TywwfsxCXlTzdwYST5uY7Nio-UlnyodR3Z3CHz34wxgPc3C_obkpGlMFifEyh9JF6jNr9w4-W0KY0uj4uF-LWVuUZNewLgNq43c48ry9E2v9zzNLVYWd3cweioXtlO6oIFZteqD4kKtRjoiSnmsSuK--lzrnvVGIcRDP1AvzmaCacRFD',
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
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCLHtO2BLQykTVh4b3mYWnsEINV5n6fJgHKZW6RpndOAkWwqS52wjlXe2kCxYlpEuZ35kO7mTyWiPDOrDU_22wSbos4xMqdT4Nh6eydg6cTznhXl-6fTV2gG0H-vhX5zCM-4EpxSitTMnbdAwIvrJ8p25qHrm1PZ7b8uClHMAVkKfZ5vPXMk4OfR3mifhowGBOWIHp-aijFzdQUnoMHTfjPNNTjJKTO9TUJBa5tHAy_v8b_2NlbBypZNBQn3D99BTRaE6cpmzo6K3qn',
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
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCJHxhy_vmarqypUmg70n1rlntJqjcRjVTKsGmwVc6uovTcS46ySDGovv8kjLFSBA7LpH9ZF81D0Y6pbOtyz1mF0xMzmXyqbXl5q0HH6aXYJXJw7Vc1NSPcEuWUMZpN_TF39OC2m0i7RVx0hv6qBKRYWTofRp3MAimaw4lOoZGAs7Dw0TOfAhT4qKDi7XdpI4styphFL669D68fet7eKfVviQFt9Tu-d3EpeaAQn7Di6ywP0EUdg4qwiRI4nSf1iYzOUEXHDLUZzBs_',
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
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBcdOLsW_kZZQyoFt-soIO0doA56R3via7iAsy1LDy1RiEYC8MidTdEzsBsvkJYlxsUjoeFX0fGM7z5yEmvtpoohlNpgYylQYXHdDZTjrEEdRDjvNybKinMBihK9-oFJOCNXQSBxxVB-tyfUfkbqkSYQfNwG_MN0-CpSgt3dakxljt1EW41FngIvN7fqzRTewfpEg6bpUeaPRRWXdQHi7LqtRLs9rBd69uUSo-qsVepvnN36v_DLmvki67wV5oaef2yem8r3ZBBrn2C',
    joined: false,
    participants: ['Nate F.', 'Zoe C.', 'Clara L.']
  }
];

export const defaultBookings: Booking[] = [
  {
    id: 'booking_1',
    facilityId: 'bball_1',
    facilityName: 'Basketball Court 1',
    facilityImageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCLHtO2BLQykTVh4b3mYWnsEINV5n6fJgHKZW6RpndOAkWwqS52wjlXe2kCxYlpEuZ35kO7mTyWiPDOrDU_22wSbos4xMqdT4Nh6eydg6cTznhXl-6fTV2gG0H-vhX5zCM-4EpxSitTMnbdAwIvrJ8p25qHrm1PZ7b8uClHMAVkKfZ5vPXMk4OfR3mifhowGBOWIHp-aijFzdQUnoMHTfjPNNTjJKTO9TUJBa5tHAy_v8b_2NlbBypZNBQn3D99BTRaE6cpmzo6K3qn',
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
    facilityImageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCJHxhy_vmarqypUmg70n1rlntJqjcRjVTKsGmwVc6uovTcS46ySDGovv8kjLFSBA7LpH9ZF81D0Y6pbOtyz1mF0xMzmXyqbXl5q0HH6aXYJXJw7Vc1NSPcEuWUMZpN_TF39OC2m0i7RVx0hv6qBKRYWTofRp3MAimaw4lOoZGAs7Dw0TOfAhT4qKDi7XdpI4styphFL669D68fet7eKfVviQFt9Tu-d3EpeaAQn7Di6ywP0EUdg4qwiRI4nSf1iYzOUEXHDLUZzBs_',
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
    facilityImageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD2v5q63VvJJYFngvQbHsVnp1HsLqHcjKvErKhiYQvad56l7tWXLSOrvnJqpPQ7aJjEvL9TFcnaNyeIVWzOXpyztUf2sM8hohGrGLFqBNcvwldOt0XXJRPzM1pPLK4q4FXIWpX6w64KsYlWZv4yCeENjbmT7utUVDz-Bdo6ys0QMBrEVm0BLCgUzVf6xZjBorL5t35lMLCWA5GP_8Rrl5jmBZ33-fzZjfaBUUfcref3pYkRZo3h9RzFqU7ST5l0Rk1pgx8RYiZuolBT',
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
    facilityImageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBcdOLsW_kZZQyoFt-soIO0doA56R3via7iAsy1LDy1RiEYC8MidTdEzsBsvkJYlxsUjoeFX0fGM7z5yEmvtpoohlNpgYylQYXHdDZTjrEEdRDjvNybKinMBihK9-oFJOCNXQSBxxVB-tyfUfkbqkSYQfNwG_MN0-CpSgt3dakxljt1EW41FngIvN7fqzRTewfpEg6bpUeaPRRWXdQHi7LqtRLs9rBd69uUSo-qsVepvnN36v_DLmvki67wV5oaef2yem8r3ZBBrn2C',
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
