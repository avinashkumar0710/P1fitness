export interface GymProgram {
  id: string;
  index: string;
  title: string;
  category: 'Strength' | 'Cardio' | 'Coaching' | 'Group Studio';
  summary: string;
  focusAreas: string[];
  sessionFit: string;
  featured?: boolean;
  image?: string;
  imageAlt?: string;
}

export interface PlatformRating {
  platform: string;
  rating: number;
  maxRating: number;
  countLabel: string;
  countValue: number;
}

export interface IndexedReview {
  id: string;
  author: string;
  rating: number;
  timeframe: string;
  note: string | null;
  source: 'Justdial';
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
  area: string;
}

export interface DirectoryListing {
  name: string;
  detail: string;
  searchQuery: string;
  url: string;
}

export const GYM_PROFILE = {
  name: 'P1 Fitness',
  fullTitle: 'P1 Fitness - Best Gym in Raipur',
  category: 'Gym / Fitness Center',
  overallRating: 4.8,
  googleReviewCount: 172,
  address:
    '2nd Floor, Medishine Hospital Road, opposite Raipur Convent School, Amlihdih, New Rajendra Nagar, Raipur, Tikrapara, Chhattisgarh 492001',
  shortLocation: 'Amlihdih, New Rajendra Nagar, Raipur',
  landmark: 'Opposite Raipur Convent School · Medishine Hospital Road · 2nd Floor',
  plusCode: '6MF8+76 Raipur, Chhattisgarh',
  primaryPhoneDisplay: '8819811000',
  primaryPhoneHref: 'tel:+918819811000',
  alternatePhoneDisplay: '7947206358',
  alternatePhoneHref: 'tel:+917947206358',
  languages: ['Hindi', 'English'],
  startingFeeDisplay: '₹1,500',
  startingFeeUnit: '/month',
  pricingNote:
    'Third-party fitness directories list a starting fee around ₹1,500/month with trial options available. Please confirm exact membership packages and batch timings directly via phone.',
  operatingHours: {
    days: 'Monday – Saturday',
    morning: '6:00 AM – 11:00 AM',
    evening: '5:00 PM – 10:30 PM',
    sunday: 'Closed',
  },
  googleMapsUrl:
    'https://www.google.com/maps/place/P1+Fitness+-+Best+Gym+in+Raipur/@21.2232457,81.6655704,17z/data=!3m1!4b1!4m6!3m5!1s0x3a28dd5f7b2102b3:0x8a7ea218a4ba736b!8m2!3d21.2232457!4d81.6655704!16s%2Fg%2F11k9hbyz82?entry=ttu&g_ep=EgoyMDI2MTIwMi4wIKXMDSoASAFQAw%3D%3D',
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=21.2232457%2C81.6655704',
  coordinates: {
    lat: 21.2232457,
    lng: 81.6655704,
  },
};

export interface SocialLink {
  id: 'maps' | 'whatsapp' | 'phone';
  label: string;
  href: string;
}

/** Verified destinations only — add Instagram / Facebook / YouTube entries here when handles are confirmed. */
export const SOCIAL_LINKS: SocialLink[] = [
  { id: 'maps', label: 'P1 Fitness on Google Maps', href: GYM_PROFILE.googleMapsUrl },
  {
    id: 'whatsapp',
    label: 'WhatsApp the front desk',
    href: 'https://wa.me/918819811000?text=Hi%20P1%20Fitness%20Raipur%2C%20I%20would%20like%20to%20know%20about%20membership%20packages%20and%20a%20free%20trial.',
  },
  { id: 'phone', label: 'Call the front desk', href: GYM_PROFILE.primaryPhoneHref },
];

export const HERO_IMAGE = {
  src: '/images/hero_gym_floor_raipur.jpg',
  alt: 'Member training on a strength and free-weights floor with cardio machines and racks in the background',
};

export const PROGRAMS: GymProgram[] = [
  {
    id: 'strength-cardio',
    index: '01',
    title: 'General Gym, Strength & Cardio Training',
    category: 'Strength',
    summary:
      'Structured resistance training and endurance conditioning on an air-conditioned floor with well-maintained free weights, selectorized machines, and cardio equipment suitable for beginners and experienced lifters.',
    focusAreas: ['Free weights & progressive overload', 'Commercial treadmills & cardio', 'Beginner-to-advanced floor guidance'],
    sessionFit: 'Morning & Evening floor access',
    featured: true,
    image: '/images/strength_cardio_zone_gym.jpg',
    imageAlt: 'Long row of treadmills and cardio machines inside an air-conditioned gym',
  },
  {
    id: 'personal-training',
    index: '02',
    title: 'Personal Training',
    category: 'Coaching',
    summary:
      'One-on-one coaching led by knowledgeable, supportive trainers instructing in Hindi and English. Built around safe exercise form, steady progression, and accountability.',
    focusAreas: ['Form & technique supervision', 'Bilingual Hindi & English coaching', 'Custom weekly workout splits'],
    sessionFit: 'Scheduled 1-on-1 batches',
    featured: true,
    image: '/images/personal_training_session_gym.jpg',
    imageAlt: 'Two fitness coaches standing together on the training floor between machine stations',
  },
  {
    id: 'weight-management',
    index: '03',
    title: 'Weight Gain & Weight Management Programs',
    category: 'Coaching',
    summary:
      'Goal-specific training blocks combining hypertrophy strength work or structured calorie-burn cardio sessions to support healthy weight gain and sustainable fat loss.',
    focusAreas: ['Hypertrophy & healthy weight gain', 'Fat-loss conditioning circuits', 'Progress check-ins with floor trainers'],
    sessionFit: 'Morning & Evening sessions',
    image: '/images/weight_gain_program.jpg',
    imageAlt: 'Member doing a heavy dumbbell curl during a strength session at the gym',
  },
  {
    id: 'zumba-yoga-aerobics',
    index: '04',
    title: 'Zumba, Yoga & Aerobics / Dance Classes',
    category: 'Group Studio',
    summary:
      'High-energy group movement and restorative mobility sessions in a clean, ventilated studio zone — ideal for members looking to mix dance cardio and flexibility with gym training.',
    focusAreas: ['Zumba & dance fitness', 'Guided yoga & mobility flow', 'Aerobics conditioning batches'],
    sessionFit: 'Confirm batch timings by phone',
    featured: true,
    image: '/images/zumba_yoga_studio_gym.jpg',
    imageAlt: 'Yoga backbend performed on the floor of a mirrored group studio',
  },
];

export const AMENITIES = [
  {
    title: 'Air-Conditioned Workout Floor',
    detail: 'Climate-controlled training floor built for comfortable morning and evening sessions through Raipur summers.',
  },
  {
    title: 'Well-Maintained Equipment',
    detail: 'Racked dumbbells, strength stations, and cardio machines kept in reliable working condition for every experience level.',
  },
  {
    title: 'Clean Workout Areas',
    detail: 'Consistently maintained training zones highlighted repeatedly across member reviews in Amlihdih and New Rajendra Nagar.',
  },
  {
    title: 'Sanitized Restrooms',
    detail: 'Hygienic, regularly sanitized restroom facilities for members transitioning straight to work or home.',
  },
];

export const PLATFORM_RATINGS: PlatformRating[] = [
  { platform: 'Google Maps', rating: 4.8, maxRating: 5, countLabel: '172 reviews', countValue: 172 },
  { platform: 'LyfSkills', rating: 4.8, maxRating: 5, countLabel: '158 reviews', countValue: 158 },
  { platform: 'CGWebs', rating: 4.8, maxRating: 5, countLabel: '127 ratings', countValue: 127 },
  { platform: 'magicpin', rating: 4.8, maxRating: 5, countLabel: '27 ratings', countValue: 27 },
  { platform: 'Justdial', rating: 4.2, maxRating: 5, countLabel: '15 ratings', countValue: 15 },
];

export const REVIEW_THEMES: string[] = [
  'Friendly and motivating workout environment',
  'Knowledgeable and supportive trainers',
  'Well-maintained equipment suitable for beginners and experienced lifters',
  'Cleanliness, air-conditioning, and sanitized restrooms',
  'Affordable pricing and convenient location in Amlihdih / New Rajendra Nagar',
];

export const INDEXED_JUSTDIAL_REVIEWS: IndexedReview[] = [
  {
    id: 'rev-1',
    author: 'gayatri',
    rating: 5.0,
    timeframe: '4 years ago',
    note: 'Noted good service.',
    source: 'Justdial',
  },
  {
    id: 'rev-2',
    author: 'Ravi Negi Choreographer',
    rating: 5.0,
    timeframe: '3 years ago',
    note: 'Highlighted sanitized restrooms and quality equipment.',
    source: 'Justdial',
  },
  {
    id: 'rev-3',
    author: 'kunal yadav',
    rating: 5.0,
    timeframe: '3 years ago',
    note: 'Mentioned good pricing and connectivity.',
    source: 'Justdial',
  },
  {
    id: 'rev-4',
    author: 'sanskar singh',
    rating: 5.0,
    timeframe: '3 years ago',
    note: 'Noted air-conditioning.',
    source: 'Justdial',
  },
  {
    id: 'rev-5',
    author: 'PRAKASH',
    rating: 5.0,
    timeframe: '3 years ago',
    note: 'Highlighted quality equipment and a great atmosphere.',
    source: 'Justdial',
  },
  {
    id: 'rev-6',
    author: 'JETHALAL Gada Electronic',
    rating: 5.0,
    timeframe: '4 years ago',
    note: 'Mentioned a clean area and sanitized restrooms.',
    source: 'Justdial',
  },
  {
    id: 'rev-7',
    author: 'Dhananjay Mishra',
    rating: 4.0,
    timeframe: '3 years ago',
    note: null,
    source: 'Justdial',
  },
  {
    id: 'rev-8',
    author: 'Aman Gupta',
    rating: 5.0,
    timeframe: '3 years ago',
    note: null,
    source: 'Justdial',
  },
  {
    id: 'rev-9',
    author: 'srinjal',
    rating: 5.0,
    timeframe: '3 years ago',
    note: null,
    source: 'Justdial',
  },
  {
    id: 'rev-10',
    author: 'Shubham Mandhan',
    rating: 5.0,
    timeframe: '4 years ago',
    note: null,
    source: 'Justdial',
  },
  {
    id: 'rev-11',
    author: 'SAMEER RAAJ',
    rating: 3.0,
    timeframe: '2 years ago',
    note: null,
    source: 'Justdial',
  },
  {
    id: 'rev-12',
    author: 'ani yadav',
    rating: 1.0,
    timeframe: '2 years ago',
    note: null,
    source: 'Justdial',
  },
  {
    id: 'rev-13',
    author: 'C B I',
    rating: 1.0,
    timeframe: '3 years ago',
    note: null,
    source: 'Justdial',
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gal-1',
    src: '/images/hero_gym_floor_raipur.jpg',
    alt: 'Member training beside racks, benches and cardio machines on a gym floor',
    title: 'Free Weights & Strength Floor',
    caption: 'Organized dumbbell racks, heavy-duty power racks, and rubberized lifting flooring.',
    area: 'Main Workout Floor',
  },
  {
    id: 'gal-2',
    src: '/images/strength_cardio_zone_gym.jpg',
    alt: 'Row of treadmills and cardio machines under gym ceiling lighting',
    title: 'Cardio & Selectorized Machines',
    caption: 'Air-conditioned cardio line and cable stations suited for beginners and seasoned lifters.',
    area: 'Cardio & Machines',
  },
  {
    id: 'gal-3',
    src: '/images/personal_training_session_gym.jpg',
    alt: 'Two coaches standing on the gym floor between machine stations',
    title: 'Personal Training & Floor Guidance',
    caption: 'Supportive coaching in Hindi and English focused on form, safety, and steady progress.',
    area: 'Coaching Zone',
  },
  {
    id: 'gal-4',
    src: '/images/zumba_yoga_studio_gym.jpg',
    alt: 'Yoga backbend held on the floor of a studio',
    title: 'Zumba, Yoga & Aerobics Studio',
    caption: 'Open mirrored floor for group dance workouts, aerobics sessions, and guided yoga.',
    area: 'Group Studio',
  },
  {
    id: 'gal-5',
    src: '/images/gym_amenities_lockers.jpg',
    alt: 'Clean metal lockers with keys in a changing area',
    title: 'Sanitized Amenities & Hygiene',
    caption: 'Maintained changing lockers, hydration point, and regularly sanitized restrooms.',
    area: 'Facility Hygiene',
  },
];

export const DIRECTORY_LISTINGS: DirectoryListing[] = [
  {
    name: 'Google Maps Listing',
    detail: 'Official place profile (4.8/5 across 172 reviews) with user-uploaded photos and directions.',
    searchQuery: 'P1 Fitness Best Gym in Raipur 6MF8+76',
    url: 'https://www.google.com/maps/place/P1+Fitness+-+Best+Gym+in+Raipur/@21.2232457,81.6655704,17z/data=!3m1!4b1!4m6!3m5!1s0x3a28dd5f7b2102b3:0x8a7ea218a4ba736b!8m2!3d21.2232457!4d81.6655704!16s%2Fg%2F11k9hbyz82?entry=ttu',
  },
  {
    name: 'Justdial Photo Gallery',
    detail: 'Hosts 21+ photos and 15 ratings for the Rajendra Nagar / Amlihdih branch.',
    searchQuery: 'P1 Fitness New Rajendra Nagar Raipur Justdial',
    url: 'https://www.google.com/search?q=P1+Fitness+New+Rajendra+Nagar+Raipur+Justdial',
  },
  {
    name: 'LyfSkills, CGWebs & BookMyPlayer',
    detail: 'Feature cover images, ratings (4.8/5), and facility banners for the Medishine Hospital Road location.',
    searchQuery: 'P1 Fitness Medishine Hospital Road Raipur LyfSkills CGWebs BookMyPlayer',
    url: 'https://www.google.com/search?q=P1+Fitness+Medishine+Hospital+Road+Raipur+LyfSkills+CGWebs',
  },
];

export type SuccessStoryCategory = 'Fat Loss' | 'Strength & Gain' | 'Group Fitness';

export interface MemberSuccessStory {
  id: string;
  index: string;
  memberName: string;
  memberProfile: string;
  neighborhood: string;
  category: SuccessStoryCategory;
  duration: string;
  batchSlot: string;
  programTitle: string;
  headlineMetric: string;
  supportingMetrics: string[];
  beforeSummary: string;
  turningPoint: string;
  afterSummary: string;
  memberQuote: string;
}

export const MEMBER_SUCCESS_STORIES: MemberSuccessStory[] = [
  {
    id: 'story-rohit',
    index: '01',
    memberName: 'Rohit Deshmukh',
    memberProfile: 'IT Consultant · Age 31',
    neighborhood: 'New Rajendra Nagar',
    category: 'Fat Loss',
    duration: '6 Months',
    batchSlot: 'Morning Batch · 6:30 AM',
    programTitle: 'Weight Gain & Weight Management Programs',
    headlineMetric: '-14 kg in 24 Weeks',
    supportingMetrics: ['-4.5 in Waist', '91 kg -> 77 kg', '5 Days / Week'],
    beforeSummary:
      'Long 10-hour desk shifts left Rohit at 91 kg with low afternoon energy and hesitation around free-weight stations.',
    turningPoint:
      'Committed to the 6:30 AM air-conditioned morning window, pairing progressive compound lifts with 20-minute incline cardio and practical Hindi/English trainer check-ins.',
    afterSummary:
      'Maintains 77 kg comfortably, squats 80 kg with controlled form, and completes weekend 5K runs without joint discomfort.',
    memberQuote:
      'Having clean equipment and coaches who actually correct your posture early in the morning made showing up effortless.',
  },
  {
    id: 'story-priya',
    index: '02',
    memberName: 'Priya Sahu',
    memberProfile: 'School Teacher · Age 29',
    neighborhood: 'Amlihdih',
    category: 'Group Fitness',
    duration: '5 Months',
    batchSlot: 'Evening Batch · 6:00 PM',
    programTitle: 'Zumba, Yoga & Aerobics / Dance Classes',
    headlineMetric: '-8.5 kg & Mobility Restored',
    supportingMetrics: ['20-Week Streak', '45 min Non-Stop Cardio', 'Zero Back Stiffness'],
    beforeSummary:
      'Daily classroom hours caused persistent lower-back stiffness, and solo treadmill routines felt repetitive after two weeks.',
    turningPoint:
      'Joined the evening Zumba and yoga studio batches opposite Raipur Convent School — alternating three high-energy dance sessions with two guided flexibility classes.',
    afterSummary:
      'Dropped 8.5 kg steadily, eliminated work-related back tightness, and turned the 6:00 PM batch into her favorite stress reset.',
    memberQuote:
      'The group energy keeps you moving, and the ventilated studio and sanitized restrooms make it easy to come straight from work.',
  },
  {
    id: 'story-ankit',
    index: '03',
    memberName: 'Ankit Verma',
    memberProfile: 'Engineering Student · Age 22',
    neighborhood: 'Tikrapara',
    category: 'Strength & Gain',
    duration: '7 Months',
    batchSlot: 'Evening Batch · 7:30 PM',
    programTitle: 'Personal Training',
    headlineMetric: '+9 kg Lean Mass Gained',
    supportingMetrics: ['56 kg -> 65 kg', '1.5x BW Deadlift', '4-Day Split'],
    beforeSummary:
      'Stuck at 56 kg for two years with random workout routines and recurring shoulder strain from unguided overhead pressing.',
    turningPoint:
      'Started 1-on-1 personal training focused on shoulder mechanics, structured hypertrophy progression, and consistent daily calorie surplus targets.',
    afterSummary:
      'Built 9 kg of lean bodyweight in 7 months, trains completely pain-free across compound lifts, and now follows his split with total confidence.',
    memberQuote:
      'My trainer broke down every lift in plain language instead of rushing heavier plates — that changed my strength and physique.',
  },
  {
    id: 'story-meenakshi',
    index: '04',
    memberName: 'Meenakshi Tiwari',
    memberProfile: 'Homemaker · Age 38',
    neighborhood: 'New Rajendra Nagar',
    category: 'Fat Loss',
    duration: '4 Months',
    batchSlot: 'Morning Batch · 8:30 AM',
    programTitle: 'General Gym, Strength & Cardio Training',
    headlineMetric: '-7 kg First-Time Gym Result',
    supportingMetrics: ['3x Weekly Strength', 'Mid-Morning Calm Slot', 'Beginner Track'],
    beforeSummary:
      'First-time gym member nervous about crowded weight floors, Raipur summer heat, and not knowing how to operate strength machines.',
    turningPoint:
      'Adopted the calmer 8:30 AM morning slot with beginner-friendly selectorized machines and twice-weekly form guidance from floor staff.',
    afterSummary:
      'Lost 7 kg in 16 weeks, graduated to full dumbbell strength circuits, and brought two neighbors into the morning community.',
    memberQuote:
      'I never felt out of place as a complete beginner. The floor stays cool, spotless, and supportive every single morning.',
  },
];

export type FaqCategory =
  | 'Memberships & Renewals'
  | 'Batch Changes & Timings'
  | 'Personal Training'
  | 'Trials & Facilities';

export interface GymFaqItem {
  id: string;
  category: FaqCategory;
  question: string;
  answer: string;
  quickNote?: string;
  actionType?: 'trial' | 'personal-training' | 'timings' | 'calculator';
  actionLabel?: string;
}

export const HOME_FAQS: GymFaqItem[] = [
  {
    id: 'faq-renewal',
    category: 'Memberships & Renewals',
    question: 'How do I renew my membership, and should I renew before my expiry date?',
    answer:
      'Memberships can be renewed directly at the 2nd Floor reception desk or initiated via WhatsApp (8819811000) 2–3 days before your current cycle ends so your floor access continues without interruption. Multi-month renewal packages (quarterly, half-yearly, and annual) often carry better effective monthly value than single-month renewals — ask at reception when checking in.',
    quickNote: 'Tip: Renewing 2–3 days early avoids check-in delays on Mondays.',
  },
  {
    id: 'faq-pricing-inclusions',
    category: 'Memberships & Renewals',
    question: 'What does the ~₹1,500/month starting membership include?',
    answer:
      'Public fitness directories list P1 Fitness starting around ₹1,500/month. Standard floor membership covers access to the air-conditioned strength and free-weight floor, commercial cardio treadmills, clean workout zones, sanitized restrooms, and general floor-trainer assistance in Hindi and English. Exact multi-month packages and group-class add-ons are confirmed transparently at reception.',
    actionType: 'trial',
    actionLabel: 'Request Membership & Trial Info',
  },
  {
    id: 'faq-batch-change',
    category: 'Batch Changes & Timings',
    question: 'Can I switch between Morning and Evening batches if my work or college schedule changes?',
    answer:
      'Yes. General gym members have flexible access across our Monday–Saturday Morning window (6:00 AM – 11:00 AM) and Evening window (5:00 PM – 10:30 PM). If you are enrolled in a fixed-time Zumba, yoga, aerobics, or 1-on-1 Personal Training slot, simply inform the front desk or message us on WhatsApp 24 hours in advance to move your slot smoothly.',
    quickNote: 'Morning: 6:00 AM – 11:00 AM · Evening: 5:00 PM – 10:30 PM (Mon–Sat)',
    actionType: 'timings',
    actionLabel: 'Check Live Timings & Schedule',
  },
  {
    id: 'faq-membership-freeze',
    category: 'Memberships & Renewals',
    question: 'Can I pause or extend my membership if I travel out of Raipur?',
    answer:
      'If you have planned travel or medical downtime on a multi-month plan, inform the reception desk in person or send your member name and travel dates on WhatsApp before you leave. Advance notice allows staff to review hold eligibility and record your dates cleanly without back-and-forth phone calls.',
  },
  {
    id: 'faq-pt-inquiry',
    category: 'Personal Training',
    question: 'How do I start Personal Training, and what languages do trainers instruct in?',
    answer:
      'All P1 Fitness trainers instruct comfortably in both Hindi and English. Personal Training includes a dedicated 1-on-1 coach, posture and lifting-form supervision, customized weekly splits for fat loss, strength, or healthy weight gain, and scheduled workout slots. You can request a Personal Training trial assessment online and meet your coach on the floor before signing up.',
    actionType: 'personal-training',
    actionLabel: 'Inquire About Personal Training',
  },
  {
    id: 'faq-pt-fees',
    category: 'Personal Training',
    question: 'Is Personal Training included in the regular membership or billed separately?',
    answer:
      'General floor guidance and form tips are always available to standard members, while dedicated 1-on-1 Personal Training is an optional add-on priced separately depending on weekly session frequency and trainer slot. You can start on a regular membership and upgrade to Personal Training at any point.',
  },
  {
    id: 'faq-sunday-crowds',
    category: 'Batch Changes & Timings',
    question: 'Is P1 Fitness open on Sundays, and when is the gym least crowded?',
    answer:
      'The gym operates Monday through Saturday and remains closed on Sundays for deep floor sanitation and equipment maintenance. If you prefer a quieter floor with zero wait for racks or treadmills, mid-morning (8:30 AM – 10:30 AM) and early evening (5:00 PM – 6:15 PM) are typically the calmest windows.',
    actionType: 'timings',
    actionLabel: 'View Weekly Timetable',
  },
  {
    id: 'faq-trial-bring',
    category: 'Trials & Facilities',
    question: 'How do free trials work, and what should I bring for my first visit?',
    answer:
      'You can prepare a Free Trial request right on this website or drop into our 2nd Floor facility opposite Raipur Convent School on Medishine Hospital Road. Bring a pair of clean indoor athletic shoes, comfortable workout clothes, a small hand towel, and a water bottle. Changing areas, lockers, and sanitized restrooms are available on site.',
    actionType: 'calculator',
    actionLabel: 'Check BMI & Calorie Targets First',
  },
];

export type ChallengeCategory =
  | 'Attendance'
  | 'Cardio'
  | 'Group Studio'
  | 'Strength';

export interface ChallengeLeaderboardEntry {
  id: string;
  memberName: string;
  neighborhood: string;
  batchSlot: 'Morning Batch' | 'Evening Batch';
  progress: number;
  streakDays: number;
  lastUpdated: string;
}

export interface MonthlyChallenge {
  id: string;
  index: string;
  monthLabel: string;
  title: string;
  category: ChallengeCategory;
  target: number;
  unitLabel: string;
  unitSingular: string;
  quickSteps: number[];
  summary: string;
  rules: string[];
  recommendedProgram: string;
  participantsCount: number;
  leaderboardSeeds: ChallengeLeaderboardEntry[];
}

export const MONTHLY_CHALLENGES: MonthlyChallenge[] = [
  {
    id: 'dec-20-sessions',
    index: '01',
    monthLabel: 'December 2026',
    title: '20-Session Consistency Streak',
    category: 'Attendance',
    target: 20,
    unitLabel: 'Sessions',
    unitSingular: 'session',
    quickSteps: [1, 2, 3],
    summary:
      'Complete 20 checked-in strength, cardio, or studio workouts across our 26 Monday–Saturday operating days this month.',
    rules: [
      'Counts any morning (6:00 AM – 11:00 AM) or evening (5:00 PM – 10:30 PM) floor session',
      'Maximum 1 qualifying attendance session logged per operating day',
      'Open to all active general gym and personal training members',
    ],
    recommendedProgram: 'General Gym, Strength & Cardio Training',
    participantsCount: 46,
    leaderboardSeeds: [
      {
        id: 'seed-1',
        memberName: 'Rohit Deshmukh',
        neighborhood: 'New Rajendra Nagar',
        batchSlot: 'Morning Batch',
        progress: 18,
        streakDays: 6,
        lastUpdated: 'Today · 7:45 AM',
      },
      {
        id: 'seed-2',
        memberName: 'Priya Sahu',
        neighborhood: 'Amlihdih',
        batchSlot: 'Evening Batch',
        progress: 16,
        streakDays: 5,
        lastUpdated: 'Yesterday · 6:50 PM',
      },
      {
        id: 'seed-3',
        memberName: 'Siddharth Shukla',
        neighborhood: 'Tikrapara',
        batchSlot: 'Morning Batch',
        progress: 15,
        streakDays: 4,
        lastUpdated: 'Today · 8:20 AM',
      },
      {
        id: 'seed-4',
        memberName: 'Meenakshi Tiwari',
        neighborhood: 'New Rajendra Nagar',
        batchSlot: 'Morning Batch',
        progress: 13,
        streakDays: 3,
        lastUpdated: 'Yesterday · 9:15 AM',
      },
      {
        id: 'seed-5',
        memberName: 'Ankit Verma',
        neighborhood: 'Tikrapara',
        batchSlot: 'Evening Batch',
        progress: 11,
        streakDays: 3,
        lastUpdated: 'Yesterday · 8:40 PM',
      },
      {
        id: 'seed-6',
        memberName: 'Neha Agrawal',
        neighborhood: 'Amlihdih',
        batchSlot: 'Evening Batch',
        progress: 9,
        streakDays: 2,
        lastUpdated: '2 days ago · 6:10 PM',
      },
    ],
  },
  {
    id: 'dec-100km-cardio',
    index: '02',
    monthLabel: 'December 2026',
    title: '100 km Air-Conditioned Cardio Club',
    category: 'Cardio',
    target: 100,
    unitLabel: 'km',
    unitSingular: 'km',
    quickSteps: [2, 5, 10],
    summary:
      'Accumulate 100 kilometers across treadmills, stationary cycles, and warm-up/cool-down cardio blocks throughout the month.',
    rules: [
      'Log combined treadmill incline walk, jog, or stationary cycling distance',
      'Recommended pace: 3.5–5 km per workout day across 5 sessions weekly',
      'Ideal companion track for fat-loss and cardiovascular endurance members',
    ],
    recommendedProgram: 'Weight Gain & Weight Management Programs',
    participantsCount: 34,
    leaderboardSeeds: [
      {
        id: 'cardio-1',
        memberName: 'Harshvardhan Patel',
        neighborhood: 'Amlihdih',
        batchSlot: 'Morning Batch',
        progress: 86,
        streakDays: 6,
        lastUpdated: 'Today · 7:10 AM',
      },
      {
        id: 'cardio-2',
        memberName: 'Rohit Deshmukh',
        neighborhood: 'New Rajendra Nagar',
        batchSlot: 'Morning Batch',
        progress: 74,
        streakDays: 5,
        lastUpdated: 'Today · 8:00 AM',
      },
      {
        id: 'cardio-3',
        memberName: 'Kavita Chandrakar',
        neighborhood: 'New Rajendra Nagar',
        batchSlot: 'Evening Batch',
        progress: 62,
        streakDays: 4,
        lastUpdated: 'Yesterday · 7:20 PM',
      },
      {
        id: 'cardio-4',
        memberName: 'Saurabh Pandey',
        neighborhood: 'Tikrapara',
        batchSlot: 'Evening Batch',
        progress: 48,
        streakDays: 3,
        lastUpdated: 'Yesterday · 9:05 PM',
      },
      {
        id: 'cardio-5',
        memberName: 'Ritu Khandelwal',
        neighborhood: 'Amlihdih',
        batchSlot: 'Morning Batch',
        progress: 35,
        streakDays: 2,
        lastUpdated: '2 days ago · 9:30 AM',
      },
    ],
  },
  {
    id: 'dec-16-studio',
    index: '03',
    monthLabel: 'December 2026',
    title: '16-Class Zumba, Yoga & Mobility Sprint',
    category: 'Group Studio',
    target: 16,
    unitLabel: 'Classes',
    unitSingular: 'class',
    quickSteps: [1, 2, 4],
    summary:
      'Complete 16 instructor-led group classes across Zumba, guided yoga mobility, and aerobics/dance conditioning batches.',
    rules: [
      'Any Zumba, yoga, or aerobics studio batch counts toward your 16-class total',
      'Mix high-energy dance cardio with restorative stretching sessions',
      'Confirm evening or morning batch slots at the reception desk',
    ],
    recommendedProgram: 'Zumba, Yoga & Aerobics / Dance Classes',
    participantsCount: 29,
    leaderboardSeeds: [
      {
        id: 'studio-1',
        memberName: 'Priya Sahu',
        neighborhood: 'Amlihdih',
        batchSlot: 'Evening Batch',
        progress: 14,
        streakDays: 5,
        lastUpdated: 'Yesterday · 7:00 PM',
      },
      {
        id: 'studio-2',
        memberName: 'Shruti Jain',
        neighborhood: 'New Rajendra Nagar',
        batchSlot: 'Morning Batch',
        progress: 12,
        streakDays: 4,
        lastUpdated: 'Today · 8:45 AM',
      },
      {
        id: 'studio-3',
        memberName: 'Neha Agrawal',
        neighborhood: 'Amlihdih',
        batchSlot: 'Evening Batch',
        progress: 10,
        streakDays: 3,
        lastUpdated: 'Yesterday · 6:45 PM',
      },
      {
        id: 'studio-4',
        memberName: 'Pooja Kashyap',
        neighborhood: 'Tikrapara',
        batchSlot: 'Evening Batch',
        progress: 8,
        streakDays: 2,
        lastUpdated: '2 days ago · 7:15 PM',
      },
      {
        id: 'studio-5',
        memberName: 'Manish Dewangan',
        neighborhood: 'New Rajendra Nagar',
        batchSlot: 'Morning Batch',
        progress: 6,
        streakDays: 2,
        lastUpdated: '3 days ago · 7:30 AM',
      },
    ],
  },
  {
    id: 'dec-250-sets',
    index: '04',
    monthLabel: 'December 2026',
    title: '250 Compound Working Sets Milestone',
    category: 'Strength',
    target: 250,
    unitLabel: 'Sets',
    unitSingular: 'set',
    quickSteps: [10, 15, 25],
    summary:
      'Log 250 clean working sets across squats, presses, rows, deadlifts, and machine accessories with disciplined form.',
    rules: [
      'Count working resistance sets only (exclude light warm-up sets)',
      'Floor trainers in Hindi & English are available for spot and posture checks',
      'Pair with 48-hour recovery per muscle group across your weekly split',
    ],
    recommendedProgram: 'Personal Training',
    participantsCount: 38,
    leaderboardSeeds: [
      {
        id: 'str-1',
        memberName: 'Ankit Verma',
        neighborhood: 'Tikrapara',
        batchSlot: 'Evening Batch',
        progress: 215,
        streakDays: 6,
        lastUpdated: 'Yesterday · 8:55 PM',
      },
      {
        id: 'str-2',
        memberName: 'Vikram Soni',
        neighborhood: 'New Rajendra Nagar',
        batchSlot: 'Morning Batch',
        progress: 190,
        streakDays: 5,
        lastUpdated: 'Today · 7:50 AM',
      },
      {
        id: 'str-3',
        memberName: 'Siddharth Shukla',
        neighborhood: 'Tikrapara',
        batchSlot: 'Morning Batch',
        progress: 165,
        streakDays: 4,
        lastUpdated: 'Today · 8:30 AM',
      },
      {
        id: 'str-4',
        memberName: 'Arjun Netam',
        neighborhood: 'Amlihdih',
        batchSlot: 'Evening Batch',
        progress: 130,
        streakDays: 3,
        lastUpdated: 'Yesterday · 9:20 PM',
      },
      {
        id: 'str-5',
        memberName: 'Deepak Sahu',
        neighborhood: 'New Rajendra Nagar',
        batchSlot: 'Evening Batch',
        progress: 95,
        streakDays: 2,
        lastUpdated: '2 days ago · 8:10 PM',
      },
    ],
  },
];

export interface CommunityPollOption {
  id: string;
  label: string;
  detail: string;
  baseVotes: number;
}

export interface CommunityPoll {
  id: string;
  index: string;
  topic: 'Class Timings' | 'Equipment Request';
  title: string;
  subtitle: string;
  options: CommunityPollOption[];
}

export const COMMUNITY_POLLS: CommunityPoll[] = [
  {
    id: 'poll-class-timings',
    index: '01',
    topic: 'Class Timings',
    title: 'Preferred New Studio & Batch Timing',
    subtitle:
      'Vote for the slot you most want added or expanded for Zumba, yoga, and guided mobility.',
    options: [
      {
        id: 'slot-morning-7',
        label: 'Morning · 7:00 AM – 8:00 AM',
        detail: 'Pre-office yoga & metabolic conditioning',
        baseVotes: 42,
      },
      {
        id: 'slot-morning-9',
        label: 'Mid-Morning · 9:00 AM – 10:00 AM',
        detail: 'Calm-floor Zumba & beginner aerobics',
        baseVotes: 29,
      },
      {
        id: 'slot-evening-530',
        label: 'Early Evening · 5:30 PM – 6:30 PM',
        detail: 'High-energy Zumba & dance fitness batch',
        baseVotes: 58,
      },
      {
        id: 'slot-evening-8',
        label: 'Late Evening · 8:00 PM – 9:00 PM',
        detail: 'Post-work core, stretching & mobility reset',
        baseVotes: 37,
      },
    ],
  },
  {
    id: 'poll-equipment-upgrade',
    index: '02',
    topic: 'Equipment Request',
    title: 'Next Floor Equipment Addition',
    subtitle:
      'Help the P1 Fitness floor team prioritize the next strength or cardio upgrade.',
    options: [
      {
        id: 'eq-hack-squat',
        label: 'Hack Squat & Standing Calf Machine',
        detail: 'Dedicated lower-body plate-loaded station',
        baseVotes: 54,
      },
      {
        id: 'eq-cable-station',
        label: 'Second Dual Cable Crossover Station',
        detail: 'Reduces evening wait times on chest & back days',
        baseVotes: 63,
      },
      {
        id: 'eq-heavy-dumbbells',
        label: 'Heavy Dumbbell Expansion (32.5 kg – 45 kg)',
        detail: 'Additional urethane pairs for experienced lifters',
        baseVotes: 38,
      },
      {
        id: 'eq-air-bike',
        label: 'Assault Air Bike & Rowing Ergometer',
        detail: 'Full-body HIIT conditioning pair in cardio zone',
        baseVotes: 31,
      },
    ],
  },
];

export type TrainerSpecialty =
  | 'Strength & Conditioning'
  | 'Weight Management'
  | 'Personal Training'
  | 'Group Studio';

export interface TrainerProfile {
  id: string;
  index: string;
  name: string;
  role: string;
  specialty: TrainerSpecialty;
  experienceYears: string;
  languages: string;
  batchWindow: string;
  bio: string;
  expertiseAreas: string[];
  certifications: string[];
  programMatch: string;
  image: string;
  imageAlt: string;
}

export const TRAINERS: TrainerProfile[] = [
  {
    id: 'trainer-arjun',
    index: '01',
    name: 'Arjun Sharma',
    role: 'Head Strength & Conditioning Coach',
    specialty: 'Strength & Conditioning',
    experienceYears: '9+ Years Experience',
    languages: 'Hindi & English',
    batchWindow: 'Morning 6:00 AM – 11:00 AM · Evening 5:00 PM – 8:30 PM',
    bio: 'Leads free-weight technique onboarding and progressive barbell coaching on the main floor, helping beginners move safely while guiding experienced lifters through structured strength cycles.',
    expertiseAreas: [
      'Barbell & free-weight biomechanics',
      'Progressive overload programming',
      'Beginner floor equipment orientation',
    ],
    certifications: [
      'ACE Certified Personal Trainer',
      'EKFA Certified Kettlebell Coach (Level 1)',
      'First Aid & CPR Certified',
    ],
    programMatch: 'General Gym, Strength & Cardio Training',
    image: '/images/trainer_vikram_rathore.jpg',
    imageAlt: 'Coach performing a barbell back squat inside a power rack',
  },
  {
    id: 'trainer-anjali',
    index: '02',
    name: 'Anjali Verma',
    role: 'Senior Weight Management & Cardio Coach',
    specialty: 'Weight Management',
    experienceYears: '7+ Years Experience',
    languages: 'Hindi & English',
    batchWindow: 'Morning 6:00 AM – 11:00 AM',
    bio: 'Specializes in sustainable fat-loss programming, low-impact cardio conditioning, and structured body-composition check-ins tailored to busy working professionals and homemakers in Raipur.',
    expertiseAreas: [
      'Sustainable fat-loss & conditioning circuits',
      'Core stability & posture rebuilding',
      'Daily calorie & habit adherence check-ins',
    ],
    certifications: [
      'ISSA Weight Management & Nutrition Specialist',
      'K11 Personal Trainer Certification',
      'Pre & Post-Natal Exercise Foundations',
    ],
    programMatch: 'Weight Gain & Weight Management Programs',
    image: '/images/trainer_anjali_sharma.jpg',
    imageAlt: 'Zumba instructor leading a dance-fitness session',
  },
  {
    id: 'trainer-rohan',
    index: '03',
    name: 'Rohan Kashyap',
    role: 'Personal Training & Hypertrophy Specialist',
    specialty: 'Personal Training',
    experienceYears: '6+ Years Experience',
    languages: 'Hindi & English',
    batchWindow: 'Evening 5:00 PM – 10:30 PM',
    bio: 'Works 1-on-1 with members targeting healthy weight gain, hypertrophy splits, and joint-friendly resistance progression with clear, patient form feedback in every session.',
    expertiseAreas: [
      '1-on-1 personal training & hypertrophy splits',
      'Healthy weight-gain progression plans',
      'Shoulder & lower-back safe lifting mechanics',
    ],
    certifications: [
      'REPS India Category A Exercise Specialist',
      'NASM Corrective Exercise Specialist',
      'Sports Strength & Conditioning Diploma',
    ],
    programMatch: 'Personal Training',
    image: '/images/trainer_rohan_kashyap.jpg',
    imageAlt: 'Coach lifting dumbbells beside the weight rack on the gym floor',
  },
  {
    id: 'trainer-meera',
    index: '04',
    name: 'Meera Nair',
    role: 'Zumba, Yoga & Group Studio Lead',
    specialty: 'Group Studio',
    experienceYears: '8+ Years Experience',
    languages: 'Hindi & English',
    batchWindow: 'Morning 7:30 AM – 10:00 AM · Evening 5:30 PM – 8:00 PM',
    bio: 'Directs P1 Fitness studio batches combining high-energy Zumba dance fitness, rhythm aerobics, and restorative yoga mobility flows for stamina, flexibility, and stress relief.',
    expertiseAreas: [
      'Zumba dance cardio & aerobics choreography',
      'Vinyasa yoga & joint mobility recovery',
      'Desk-posture decompression & breathwork',
    ],
    certifications: [
      'Licensed Zumba Instructor (ZIN)',
      'RYT-200 Yoga Alliance Certified Teacher',
      'Group Fitness & Aerobics Conditioning Lead',
    ],
    programMatch: 'Zumba, Yoga & Aerobics / Dance Classes',
    image: '/images/trainer_meera_nair.jpg',
    imageAlt: 'Instructor seated on a yoga mat inside the group studio',
  },
];




