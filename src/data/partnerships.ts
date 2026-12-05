import type { PartnershipTrack } from '../types';
import { getPublishedCountries } from './countries';
import { getAllUniversities, getDistinctCountries } from './universities';

const publishedCountriesCount = getPublishedCountries().length;
const publishedUniversitiesCount = getAllUniversities().length;
const directoryCountriesCount = getDistinctCountries().length;

export const partnershipsData = {
  hero: {
    badge: 'Institutional & B2B Collaboration',
    title: 'Ethical B2B & Institutional Coordination',
    subtitle: 'Visa Convention works with regional education associates and institutional contacts on a foundation of legal compliance, credential checking, and transparent student counselling.',
  },

  compliancePillars: [
    {
      title: 'Genuine Student Pipeline',
      description: 'We assist academically prepared candidates from Hanumangarh and Northern Rajasthan with bona fide educational intent and documented financial capacity.',
      metric: 'Pre-Screened Applicant Profiles',
    },
    {
      title: 'Rigorous Pre-Screening Audits',
      description: 'Prior to application submission, every candidate file undergoes preliminary academic evaluation, English assessment (IELTS/PTE), and source-of-funds verification.',
      metric: 'Multi-Point File Check',
    },
    {
      title: 'Strict Consular Compliance',
      description: 'Zero tolerance for document falsification, exaggerated work histories, or bogus claims. We maintain flawless institutional integrity with host-nation immigration bodies.',
      metric: 'Zero-Fraud Tolerance',
    },
    {
      title: 'Transparent B2B Communication',
      description: 'Timely status updates, direct application tracking, and professional case coordination handled through our dedicated Hanumangarh leadership team.',
      metric: 'Dedicated Account Liaison',
    },
  ],

  collaborationTracks: [
    {
      id: 'track-universities',
      title: 'For International Universities & Colleges',
      subtitle: 'Higher Education Institutions',
      targetAudience: 'Global university admissions offices, international recruitment teams, and pathway colleges.',
      description: 'Coordinate with Visa Convention for ethical regional admissions awareness and pre-screened applicant files from Northern India.',
      offerings: [
        'Pre-submission credential checking against published institutional entry rules',
        'Direct coordination of academic fee remittances through institutional banking channels',
        'Pre-departure orientation covering campus arrival, climate adaptation, and visa rules',
        'Structured admissions information sessions held at our Hanumangarh center',
      ],
      eligibilityCriteria: [
        'Statutory degree-granting recognition by host-nation Ministry of Education',
        'Published international fee schedules and official refund policies',
        'Applicable national higher education registration (such as DLI status where relevant)',
      ],
      icon: 'academic',
    },
    {
      id: 'track-coaching',
      title: 'For Regional Coaching Centers & Language Academies',
      subtitle: 'IELTS / PTE / OET Training Institutes & Schools',
      targetAudience: 'Reputed test preparation institutes, language schools, and senior secondary academies in Rajasthan, Punjab, and Haryana.',
      description: 'Give your high-scoring language students access to ethical, uncompromised visa filing. We partner with coaching centers under transparent referral frameworks, protecting your reputation with professional consular documentation.',
      offerings: [
        'Dedicated counselor assigned to your center’s referred students',
        'Regular free study abroad orientation workshops for your enrolled batches',
        'Transparent, timely referral incentives with full audit tracking',
        'Joint university information sessions featuring visiting institutional delegates',
      ],
      eligibilityCriteria: [
        'Registered educational business or test preparation academy',
        'Commitment to honest student counseling and privacy protection',
        'Strict refusal to endorse forged or deceptive financial paperwork',
      ],
      icon: 'school',
    },
    {
      id: 'track-subagents',
      title: 'For Associate Consultants & Sub-Agents',
      subtitle: 'B2B Educational Associates',
      targetAudience: 'Independent education advisors and regional visa agents seeking reliable master-consultancy application processing.',
      description: `Scale your advisory support using our structured catalog of ${publishedUniversitiesCount.toLocaleString('en-US')} institutions across ${directoryCountriesCount} countries (${publishedCountriesCount} full destination guides). We handle complex application portals, SOP editing, and consular compliance while respecting your client relationships.`,
      offerings: [
        `Access to our structured admissions directory across ${publishedCountriesCount} study destination guides`,
        'Direct tracking of university offers, CAS/I-20 issuances, and embassy lodgements',
        'Ethical, protected revenue-sharing agreements with prompt disbursement',
        'Expert guidance on complex cases (study gaps, previous refusals, financial structuring)',
      ],
      eligibilityCriteria: [
        'Documented track record of lawful consultancy operations',
        'Adherence to Visa Convention’s Non-Fabrication and Anti-Fraud Charter',
        'Signed mutual privacy and anti-fraud undertaking in line with our Privacy Policy',
      ],
      icon: 'network',
    },
    {
      id: 'track-travel',
      title: 'For Travel Agents & Corporate Partners',
      subtitle: 'Flight Reservation & Logistics Networks',
      targetAudience: 'IATA-certified ticketing agencies, travel operators, and student accommodation platforms.',
      description: 'Collaborate to support seamless international transitions for students, tourists, and business delegates requiring genuine flight reservation holds, student baggage allowances, and foreign exchange.',
      offerings: [
        'Group departure coordination for incoming university cohorts',
        'Verified airline itinerary holds matching strict embassy visa filing timelines',
        'Student excess baggage (40kg+) fare negotiation assistance',
        'Cross-referral for overseas student health cover (OSHC) and forex solutions',
      ],
      eligibilityCriteria: [
        'Strict policy against generating fake tickets or bogus PNR numbers',
        'Real-time ticketing confirmation capabilities through verified GDS systems',
        'Transparent cancellation and rescheduling terms for students',
      ],
      icon: 'airplane',
    },
  ] as PartnershipTrack[],

  partnerIntegrityPolicy: {
    title: 'Institutional Representation & Logo Policy',
    content: `Visa Convention provides independent application counseling across ${publishedUniversitiesCount.toLocaleString('en-US')} listed institutions across ${directoryCountriesCount} countries. In strict compliance with regulatory ethics, we do not imply formal university representation or display institutional logos without signed authorization agreements on file.`,
  },
};
