// Application status options
export const STATUS_OPTIONS = [
  'Applied',
  'Interview Scheduled',
  'Interviewing',
  'Offer Received',
  'Rejected',
];

// Platform options where users apply
export const PLATFORM_OPTIONS = [
  'LinkedIn',
  'Naukri',
  'Indeed',
  'Unstop',
  'AngelList',
  'Company Website',
  'Referral',
  'Other',
];

// Location type options
export const LOCATION_TYPE_OPTIONS = ['Remote', 'Hybrid', 'Onsite'];

// Sort options
export const SORT_OPTIONS = [
  { value: 'appliedDate_desc', label: 'Newest First' },
  { value: 'appliedDate_asc', label: 'Oldest First' },
  { value: 'company_asc', label: 'Company (A-Z)' },
  { value: 'company_desc', label: 'Company (Z-A)' },
  { value: 'salary_desc', label: 'Highest Salary' },
  { value: 'salary_asc', label: 'Lowest Salary' },
];

// Status color mapping for badges
export const STATUS_COLORS = {
  'Applied': { bg: '#dbeafe', text: '#1d4ed8' },
  'Interview Scheduled': { bg: '#fef9c3', text: '#a16207' },
  'Interviewing': { bg: '#ffedd5', text: '#c2410c' },
  'Offer Received': { bg: '#dcfce7', text: '#15803d' },
  'Rejected': { bg: '#fee2e2', text: '#b91c1c' },
};

// Pipeline tabs
export const PIPELINE_TABS = ['All', 'Applied', 'Interview Scheduled', 'Offer Received', 'Rejected'];

// Mock seed data for initial load
export const MOCK_APPLICATIONS = [
  {
    id: '1',
    company: 'Google',
    role: 'Frontend Engineer',
    location: 'Bangalore, India',
    locationType: 'Hybrid',
    salary: 2400000,
    platform: 'LinkedIn',
    status: 'Interviewing',
    appliedDate: '2025-02-10',
    interviewDate: '2025-02-20',
    notes: 'Good culture fit. Prepared for system design round.',
    bookmarked: true,
  },
  {
    id: '2',
    company: 'Microsoft',
    role: 'Software Development Engineer',
    location: 'Hyderabad, India',
    locationType: 'Onsite',
    salary: 2800000,
    platform: 'Company Website',
    status: 'Interview Scheduled',
    appliedDate: '2025-02-15',
    interviewDate: '2025-03-05',
    notes: 'Referred by a friend. Need to revise DSA.',
    bookmarked: true,
  },
  {
    id: '3',
    company: 'Amazon',
    role: 'Full Stack Developer',
    location: 'Remote',
    locationType: 'Remote',
    salary: 3200000,
    platform: 'LinkedIn',
    status: 'Applied',
    appliedDate: '2025-03-01',
    interviewDate: '',
    notes: 'Applied via LinkedIn Easy Apply.',
    bookmarked: false,
  },
  {
    id: '4',
    company: 'Flipkart',
    role: 'React Developer',
    location: 'Bangalore, India',
    locationType: 'Hybrid',
    salary: 1800000,
    platform: 'Naukri',
    status: 'Offer Received',
    appliedDate: '2025-01-20',
    interviewDate: '2025-02-01',
    notes: 'Offer letter received. Negotiating salary.',
    bookmarked: true,
  },
  {
    id: '5',
    company: 'Infosys',
    role: 'Senior Developer',
    location: 'Pune, India',
    locationType: 'Onsite',
    salary: 1200000,
    platform: 'Naukri',
    status: 'Rejected',
    appliedDate: '2025-01-10',
    interviewDate: '2025-01-25',
    notes: 'Did not clear technical round.',
    bookmarked: false,
  },
  {
    id: '6',
    company: 'Swiggy',
    role: 'Backend Engineer',
    location: 'Bangalore, India',
    locationType: 'Hybrid',
    salary: 2000000,
    platform: 'AngelList',
    status: 'Applied',
    appliedDate: '2025-03-10',
    interviewDate: '',
    notes: 'Exciting startup environment.',
    bookmarked: false,
  },
  {
    id: '7',
    company: 'Zomato',
    role: 'Product Engineer',
    location: 'Gurugram, India',
    locationType: 'Hybrid',
    salary: 2200000,
    platform: 'LinkedIn',
    status: 'Interview Scheduled',
    appliedDate: '2025-03-05',
    interviewDate: '2025-03-20',
    notes: 'First round is HR + culture fit.',
    bookmarked: true,
  },
  {
    id: '8',
    company: 'Razorpay',
    role: 'Frontend Developer',
    location: 'Remote',
    locationType: 'Remote',
    salary: 2600000,
    platform: 'Unstop',
    status: 'Rejected',
    appliedDate: '2025-02-05',
    interviewDate: '2025-02-18',
    notes: 'Good experience but moved on.',
    bookmarked: false,
  },
];
