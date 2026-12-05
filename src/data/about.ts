import { siteConfig } from './site-config';
import { getPublishedCountries } from './countries';
import { getAllUniversities, getDistinctCountries } from './universities';

const publishedCountriesCount = getPublishedCountries().length;
const publishedUniversitiesCount = getAllUniversities().length;
const directoryCountriesCount = getDistinctCountries().length;

export const aboutData = {
  hero: {
    badge: 'About Visa Convention',
    title: 'Integrity, Precision & Truth in International Education',
    subtitle: 'Headquartered in Hanumangarh, Rajasthan, Visa Convention was founded to bring transparent, ethical, and high-calibre visa advisory to regional students and families. We replace deceptive marketing and empty promises with factual profile screening, rigorous consular documentation, and personalised counselling.',
  },

  story: {
    headline: 'Bridging Hanumangarh to Global Higher Education',
    paragraphs: [
      'Founded in Hanumangarh, Rajasthan, Visa Convention was established to bring structured, ethical, and transparent guidance to regional students, families, and professionals aspiring to travel or study abroad.',
      `We reject deceptive marketing and unconditional approval claims. Every consultation begins with a factual review of academic credentials, financial prerequisites, and official embassy regulations—providing realistic guidance across ${publishedCountriesCount} destination guides.`,
    ],
    principles: [
      {
        title: 'Factual Eligibility Screening',
        description: 'Applications evaluated strictly against host-nation immigration laws and university academic criteria.',
      },
      {
        title: 'Independent Institutional Guidance',
        description: `Independent application guidance covering ${publishedUniversitiesCount.toLocaleString('en-IN')} listed universities across ${directoryCountriesCount} countries without implied institutional endorsements.`,
      },
      {
        title: 'Transparent Remittances',
        description: 'Tuition fees, consular charges, and travel expenses processed exclusively through authorised banking channels.',
      },
    ],
  },

  whyChooseUs: {
    title: 'Why Families Choose Visa Convention',
    subtitle: 'Transparent, ethical working practices designed to protect your application standing.',
    points: [
      {
        title: 'Zero Visa Guarantees & Consular Integrity',
        description: 'Visa approval is the exclusive legal prerogative of sovereign host-country consulates. We strictly refuse to make false assurances or manufacture documents, ensuring your international standing remains uncompromised.',
      },
      {
        title: 'End-to-End Documentation Discipline',
        description: 'From university application portals and APS certifications to apostille legalisations and flight holds, our step-by-step verification minimises avoidable clerical rejections and embassy queries.',
      },
      {
        title: 'Local Accountability with Global Reach',
        description: 'Clients work directly with an accessible, physical consultancy in Hanumangarh Junction rather than distant call centres, supported by comprehensive country guides and official embassy resources.',
      },
    ],
  },

  physicalOffice: {
    title: 'Our Physical Advisory Centre in Hanumangarh',
    subtitle: 'Trust begins with accountability. We operate a permanent, fully equipped consultation centre welcoming walk-in students, parents, and working professionals across Northern Rajasthan.',
    address: siteConfig.officeAddress,
    addressLines: siteConfig.addressLines,
    businessHours: siteConfig.businessHours,
    googleMapsUrl: siteConfig.googleMapsUrl,
  },
};
