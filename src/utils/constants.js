// Keep this list in the same wording as the Services page
export const SURVEY_TYPES = [
  'Cadastral Survey / Site Plan',
  'Boundary Survey',
  'Topographic Survey',
  'Construction Setting Out',
  'Mine Survey',
  'UAV / Drone Mapping',
  'Architectural Drawing & Planning',
  'Not sure — please advise',
];

// One place for the service names shown in the footer and elsewhere
export const SERVICE_LINKS = [
  { label: 'Cadastral & Site Plans', id: 'cadastral' },
  { label: 'Topographic & Boundary Surveys', id: 'topographic' },
  { label: 'Construction & Mine Surveys', id: 'construction' },
  { label: 'UAV / Drone Mapping', id: 'drone' },
  { label: 'Architectural Drawing & Planning', id: 'architectural' },
];

export const REQUEST_STATUS = {
  NEW: 'New',
  CONTACTED: 'Contacted',
  IN_PROGRESS: 'In Progress',
  COMPLETED: 'Completed',
};

export const COMPANY_INFO = {
  name: 'MapRivo Survey Consult',
  tagline: 'Mapping Today, Shaping Tomorrow.',
  address: 'Adenta Amanfrom, Accra · Mile 1, Tarkwa',
  // Office locations — shown in the footer, quote page and Google listing data
  offices: [
    { name: 'Accra Office', area: 'Adenta Amanfrom', city: 'Accra', region: 'Greater Accra' },
    { name: 'Tarkwa Office', area: 'Mile 1', city: 'Tarkwa', region: 'Western' },
  ],
  phone: '+233 53 989 6049',
  phoneRaw: '233539896049',
  email: 'maprivosurveyconsult@gmail.com',
  whatsapp: '233539896049',
  // Used everywhere a response time is promised — change it here only
  responseTime: 'within 2–4 hours during business hours',
};

// Base URLs — build links from these so you never hardcode again
export const WHATSAPP_BASE = `https://wa.me/${COMPANY_INFO.whatsapp}`;
export const MAILTO_BASE   = `mailto:${COMPANY_INFO.email}`;
export const TEL_BASE      = `tel:+${COMPANY_INFO.phoneRaw}`;

// Only WhatsApp is active right now — add Facebook/Instagram/etc.
// back here once the accounts exist and the icons will render automatically.
export const SOCIAL_LINKS = {
  whatsapp: 'https://wa.me/233539896049',
};

// Icons are handled in the Footer/Navbar — this map lets you loop cleanly
export const SOCIAL_ORDER = [
  'whatsapp',
];

// Brand colors aligned with the MapRivo logo
export const COLORS = {
  primary:    '#16A34A',   // emerald green (matches Tailwind `primary-brand`)
  secondary:  '#0B2D6B',   // MapRivo navy
  accent:     '#3B82F6',   // sky blue
  background: '#FFFFFF',
  light:      '#F7F8FA',
};