import type { NavItem } from '../types';

const nodeEnv = (
  globalThis as { process?: { env?: Record<string, string | undefined> } }
).process?.env;

const SITE_URL = (
  import.meta.env?.PUBLIC_SITE_URL ||
  nodeEnv?.PUBLIC_SITE_URL ||
  'https://visa-convention-website.vercel.app'
).replace(/\/$/, '');

export const isPreviewDeployment =
  (import.meta.env?.VERCEL_ENV || nodeEnv?.VERCEL_ENV) === 'preview';

export const siteConfig = {
  name: 'Visa Convention',
  legalName: 'Visa Convention',
  tagline: 'Visa, Study Abroad & Travel Assistance',
  shortDescription: 'Study abroad guidance, university directory, tourist and work visa documentation assistance, and flight booking support in Hanumangarh, Rajasthan.',
  domain: SITE_URL,
  city: 'Hanumangarh Junction',
  state: 'Rajasthan',
  country: 'India',
  
  // Primary contact channels (Approved Hanumangarh advisory line & WhatsApp)
  phone: '+91 96803 95539',
  phoneTel: 'tel:+919680395539',
  whatsappNumber: '919680395539',
  whatsappDisplay: '+91 96803 95539',
  email: 'visaconvention064@gmail.com',
  admissionsEmail: 'visaconvention064@gmail.com',
  officeAddress: 'Shop No. 115, Durga Market, Street No. 04, Behind Bus Stand, Durga Colony, Hanumangarh Junction, Rajasthan – 335512, India',
  addressLines: [
    'Shop No. 115, Durga Market, Street No. 04',
    'Behind Bus Stand, Durga Colony',
    'Hanumangarh Junction, Rajasthan – 335512, India',
  ],
  googleMapsUrl: 'https://maps.google.com/?q=Visa+Convention,+Shop+No.115,+Durga+Market,+Street+No.04,+Behind+Bus+Stand,+Durga+Colony,+Hanumangarh+Junction,+Rajasthan+335512',
  businessHours: 'Monday – Saturday: 9:30 AM – 6:30 PM IST (Sunday Closed)',
  socialLinks: {
    instagram: 'https://www.instagram.com/visaconvention/',
    facebook: 'https://www.facebook.com/people/Visa-Convention/100088831248426/',
    youtube: 'https://www.youtube.com/@VisaConvention',
    googleMaps: 'https://maps.google.com/?q=Visa+Convention,+Shop+No.115,+Durga+Market,+Street+No.04,+Behind+Bus+Stand,+Durga+Colony,+Hanumangarh+Junction,+Rajasthan+335512',
  },

  // Verified, active social channels for public UI rendering across footer, contact & about
  publishedSocials: [
    {
      id: 'instagram',
      name: 'Instagram',
      url: 'https://www.instagram.com/visaconvention/',
      ariaLabel: 'Follow Visa Convention on Instagram (opens in a new tab)',
    },
    {
      id: 'facebook',
      name: 'Facebook',
      url: 'https://www.facebook.com/people/Visa-Convention/100088831248426/',
      ariaLabel: 'Connect with Visa Convention on Facebook (opens in a new tab)',
    },
    {
      id: 'youtube',
      name: 'YouTube',
      url: 'https://www.youtube.com/@VisaConvention',
      ariaLabel: 'Subscribe to Visa Convention on YouTube (opens in a new tab)',
    },
  ],
  
  // Primary brand palette hex codes
  theme: {
    navy: '#102A53',
    red: '#C91D32',
    blue: '#2367A4',
    bg: '#F5F8FC',
    white: '#FFFFFF',
    border: '#E2E8F0',
    muted: '#475569',
  },

  // Disclaimers
  disclaimers: {
    statutory: 'Visa Convention provides professional educational advisory, documentation support, and travel coordination. Visa approval is the sole legal prerogative of respective government embassies, consulates, and high commissions. No visa outcome is or can be guaranteed.',
    universities: 'Visa Convention is an independent consultancy providing university application guidance and visa documentation assistance. Listing or mention of institutions does not imply formal partnership, affiliation, institutional agreement, or official endorsement.',
    flights: 'Flight reservation assistance facilitates genuine carrier itineraries. No fraudulent PNRs or fabricated tickets are produced under any circumstance.',
  },

  // Sitewide navigation structure (concise labels grouped by visitor intent)
  nav: [
    {
      label: 'Study Abroad',
      href: '/study-abroad/',
      children: [
        { label: "Bachelor's & Master's Abroad", href: '/study-abroad/' },
        { label: 'MBBS Abroad', href: '/services/mbbs/' },
        { label: 'PhD Abroad', href: '/services/phd/' },
        { label: 'Study Visa Assistance', href: '/services/study-visa/' },
        { label: 'University Directory', href: '/universities/' },
      ],
    },
    {
      label: 'Tourist Visa',
      href: '/services/tourist-visa/',
    },
    {
      label: 'Work Visa',
      href: '/services/work-visa/',
    },
    {
      label: 'Flights',
      href: '/services/flight-booking/',
      children: [
        { label: 'Flight Reservations', href: '/services/dummy-tickets/' },
        { label: 'Confirmed Flight Tickets', href: '/services/confirmed-flight-tickets/' },
      ],
    },
    {
      label: 'Additional Services',
      href: '/services/additional-services/',
      children: [
        { label: 'Passport Application Assistance', href: '/services/passport-assistance/' },
        { label: 'ITR Filing For VISA', href: '/services/itr-filing/' },
        { label: 'Company Registration For VISA', href: '/services/company-registration/' },
        { label: 'Police Clearance Certificate (PCC)', href: '/services/pcc-assistance/' },
        { label: 'Document Apostille', href: '/services/document-apostille/' },
        { label: 'Document Translation', href: '/services/document-translation/' },
      ],
    },
    {
      label: 'About',
      href: '/about/',
      children: [
        { label: 'About Us', href: '/about/' },
        { label: 'Client Reviews', href: '/success-stories/' },
        { label: 'Contact Us', href: '/contact/' },
      ],
    },
  ] as NavItem[],
};
