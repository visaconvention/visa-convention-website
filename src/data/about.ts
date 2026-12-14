import { siteConfig } from './site-config';
import { getPublishedCountries } from './countries';
import { getAllUniversities, getDistinctCountries } from './universities';

const publishedCountriesCount = getPublishedCountries().length;
const publishedUniversitiesCount = getAllUniversities().length;
const directoryCountriesCount = getDistinctCountries().length;

export const aboutData = {
  hero: {
    title: 'About Visa Convention',
    subtitle: 'Independent study abroad, visa documentation, and flight reservation consultancy based in Hanumangarh, Rajasthan.',
  },

  whoWeAre: {
    heading: 'Who We Are',
    paragraphs: [
      'Visa Convention is a consultancy office in Hanumangarh Junction, Rajasthan, assisting students, families, and travellers with overseas study applications, visa documentation, and travel bookings.',
      'We serve local applicants in person as well as clients across India and abroad by phone, WhatsApp, and email.',
    ],
  },

  whatWeDo: {
    heading: 'What We Do',
    items: [
      {
        title: 'Study Abroad, MBBS & PhD Guidance',
        description: `Shortlisting and application guidance across ${publishedCountriesCount} destination guides and ${publishedUniversitiesCount.toLocaleString('en-IN')} listed institutions in ${directoryCountriesCount} countries. Listing does not imply an official partnership or endorsement.`,
      },
      {
        title: 'Tourist & Work Visa Documentation',
        description: 'Document checklists, application preparation, and itinerary planning for visitor visas and sponsored work permits. We do not provide overseas jobs or recruitment services.',
      },
      {
        title: 'Flight Bookings & Additional Services',
        description: 'Temporary flight reservations (dummy tickets), confirmed airline-issued tickets, and supporting document services including passports, PCC, apostille, ITR Filing For VISA, Company Registration For VISA, and translations.',
      },
    ],
  },

  howWeWork: {
    heading: 'How We Work',
    points: [
      {
        title: 'Independent Advice',
        description: 'Visa decisions belong solely to the relevant embassy or immigration authority, and admissions decisions rest with each university. We do not guarantee approvals.',
      },
      {
        title: 'Document Review',
        description: 'We check applications against published checklists before submission and decline requests to submit false or altered documents.',
      },
      {
        title: 'Fee Clarity',
        description: 'Before you pay, we explain our service fee and identify separate charges payable to universities, embassies, or third-party providers. Tuition and official fees are paid through authorised channels.',
      },
    ],
  },

  physicalOffice: {
    title: 'Our Office and Contact Information',
    subtitle: 'Visit our Hanumangarh office during desk hours or contact us using the details below.',
    address: siteConfig.officeAddress,
    addressLines: siteConfig.addressLines,
    businessHours: siteConfig.businessHours,
    googleMapsUrl: siteConfig.googleMapsUrl,
  },
};
