export const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

export const overviewStats = [
  { label: 'Total donors', value: '18.4K+', detail: 'Verified across cities' },
  { label: 'Lives supported', value: '42K+', detail: 'Based on fulfilled requests' },
  { label: 'Active camps', value: '126', detail: 'Verified and upcoming' },
];

export const quotes = [
  'Donate blood, save lives.',
  'A small act of kindness can keep a heartbeat going.',
  'Be the reason someone smiles today.',
];

export const donors = [
  {
    id: 'donor-1',
    name: 'Riya Menon',
    age: 26,
    city: 'Indiranagar',
    bloodGroup: 'O+',
    isAvailable: true,
    distanceKm: 2.1,
    approximateLocation: 'Within 3 km of Indiranagar',
    lastDonationDate: '2025-10-12T00:00:00.000Z',
    eligibilityStatus: 'Eligible now',
  },
  {
    id: 'donor-2',
    name: 'Arjun Shah',
    age: 32,
    city: 'Koramangala',
    bloodGroup: 'A+',
    isAvailable: true,
    distanceKm: 4.6,
    approximateLocation: 'Within 5 km of Koramangala',
    lastDonationDate: '2025-09-21T00:00:00.000Z',
    eligibilityStatus: 'Eligible now',
  },
  {
    id: 'donor-3',
    name: 'Fatima Khan',
    age: 30,
    city: 'Malleshwaram',
    bloodGroup: 'B+',
    isAvailable: false,
    distanceKm: 6.2,
    approximateLocation: 'Within 7 km of Malleshwaram',
    lastDonationDate: '2026-02-05T00:00:00.000Z',
    eligibilityStatus: 'Eligible on May 6, 2026',
  },
  {
    id: 'donor-4',
    name: 'Vikram Patel',
    age: 35,
    city: 'Jayanagar',
    bloodGroup: 'AB+',
    isAvailable: true,
    distanceKm: 8.3,
    approximateLocation: 'Within 9 km of Jayanagar',
    lastDonationDate: '2025-11-11T00:00:00.000Z',
    eligibilityStatus: 'Eligible now',
  },
  {
    id: 'donor-5',
    name: 'Mehul Desai',
    age: 28,
    city: 'Whitefield',
    bloodGroup: 'O-',
    isAvailable: true,
    distanceKm: 9.7,
    approximateLocation: 'Within 10 km of Whitefield',
    lastDonationDate: '2025-08-15T00:00:00.000Z',
    eligibilityStatus: 'Eligible now',
  },
];

export const camps = [
  {
    id: 'camp-1',
    title: 'Saturday Lifesaver Camp',
    organizer: 'LifeLink Foundation',
    description: 'Community blood donation drive with on-site hemoglobin screening and hydration lounge.',
    startsAt: '2026-03-28T08:30:00.000Z',
    endsAt: '2026-03-28T16:30:00.000Z',
    registeredCount: 142,
    capacity: 220,
    isVerified: true,
    location: {
      label: 'Cubbon Park Community Hall',
      lat: 12.9758,
      lng: 77.5928,
    },
  },
  {
    id: 'camp-2',
    title: 'Campus Awareness & Donation Drive',
    organizer: 'Bengaluru Medical Trust',
    description: 'Student-led session covering blood donation basics and pledge enrollment.',
    startsAt: '2026-04-02T10:00:00.000Z',
    endsAt: '2026-04-02T17:00:00.000Z',
    registeredCount: 88,
    capacity: 160,
    isVerified: true,
    location: {
      label: 'Indiranagar Youth Center',
      lat: 12.9719,
      lng: 77.6412,
    },
  },
  {
    id: 'camp-3',
    title: 'Women Donors Wellness Camp',
    organizer: 'Red Thread Collective',
    description: 'Counseling, nutritional advice, and a verified donation camp for recurring donors.',
    startsAt: '2026-04-10T09:00:00.000Z',
    endsAt: '2026-04-10T15:00:00.000Z',
    registeredCount: 41,
    capacity: 120,
    isVerified: false,
    location: {
      label: 'Jayanagar Civic Center',
      lat: 12.9282,
      lng: 77.5821,
    },
  },
];

export const emergencyRequests = [
  {
    id: 'request-1',
    requesterName: 'NIMHANS Trauma Wing',
    bloodGroup: 'O+',
    units: 2,
    priority: 'Critical',
    hospitalName: 'NIMHANS',
    createdAt: '2026-03-25T12:50:00.000Z',
    reason: 'Road accident emergency',
    status: 'Open',
    isFlagged: false,
    distanceKm: 3.8,
    location: { lat: 12.943, lng: 77.5969 },
  },
  {
    id: 'request-2',
    requesterName: 'Apollo Emergency Desk',
    bloodGroup: 'A-',
    units: 1,
    priority: 'Normal',
    hospitalName: 'Apollo Hospital',
    createdAt: '2026-03-25T10:10:00.000Z',
    reason: 'Planned surgery support',
    status: 'Matched',
    isFlagged: false,
    distanceKm: 7.2,
    location: { lat: 12.8972, lng: 77.5994 },
  },
  {
    id: 'request-3',
    requesterName: 'Unverified Walk-in',
    bloodGroup: 'AB-',
    units: 6,
    priority: 'Critical',
    hospitalName: 'Unknown',
    createdAt: '2026-03-25T08:40:00.000Z',
    reason: 'No clinical details provided',
    status: 'Under review',
    isFlagged: true,
    distanceKm: 11.1,
    location: { lat: 12.915, lng: 77.6328 },
  },
];

export const awarenessContent = {
  hero: {
    title: 'Organ donation awareness that turns intent into action',
    subtitle: 'Clear information, myth-busting guidance, and a simple pledge flow help more families say yes with confidence.',
  },
  mythsVsFacts: [
    {
      myth: 'Doctors will not try as hard to save organ donors.',
      fact: 'Medical teams treating a patient are separate from transplant coordination teams. Saving the patient always comes first.',
    },
    {
      myth: 'Most people are too old or not healthy enough to pledge.',
      fact: 'Medical suitability is evaluated at the time of donation. Age alone rarely disqualifies someone.',
    },
    {
      myth: 'Organ donation delays funeral arrangements for days.',
      fact: 'Transplant teams work on precise schedules. Families can still proceed with funeral plans respectfully and quickly.',
    },
  ],
  steps: [
    'Discuss your decision with your family and emergency contact.',
    'Keep your basic health details up to date.',
    'Record your intent and organ donation preferences.',
  ],
};
