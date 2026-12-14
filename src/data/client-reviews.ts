import type { ClientReview } from '../types';
import { countryRegistry } from './country-registry';

const DESTINATION_ALIASES: Record<string, string> = {
  'Dubai, UAE': 'United Arab Emirates',
};

const isoCodeByCountryName = new Map(
  countryRegistry.map((entry) => [entry.name.toLowerCase(), entry.isoCode.toUpperCase()])
);

function resolveReviewFlagCode(destination: string): string {
  const canonicalName = DESTINATION_ALIASES[destination] || destination;
  const isoCode = isoCodeByCountryName.get(canonicalName.toLowerCase());
  if (!isoCode) {
    throw new Error(`Missing ISO flag code mapping in countryRegistry for review destination: "${destination}"`);
  }
  return isoCode;
}

/**
 * Canonical Client Reviews Collection
 * Source of truth: COMMENTS FOR WEBSITE.docx (16 supplied first-person accounts).
 * - Trailing editorial tags (e.g. "(GERMANY TOURIST VISA)") removed.
 * - Accidental double spaces normalized to single spaces.
 * - Original wording, punctuation, and name spellings (including "Archna") preserved.
 * - Hometown metadata included strictly where supplied.
 */
const rawClientReviews: Array<Omit<ClientReview, 'flagCode'>> = [
  // =========================================================================
  // HOMEPAGE — SIX FEATURED REVIEWS
  // =========================================================================
  {
    id: 'review-paramjeet-kaur-germany',
    author: 'Paramjeet Kaur',
    destination: 'Germany',
    service: 'Tourist visa',
    serviceCategory: 'tourist',
    hometown: 'Hanumangarh, Rajasthan',
    homepageExcerpt:
      'Their team helped me with all the documentation and also prepared me for my embassy interview.',
    fullText:
      'My name is Paramjeet Kaur, and I am from Hanumangarh, Rajasthan. I got my Germany tourist visa with the help of Visa Convention. Their team helped me with all the documentation and also prepared me for my embassy interview. They explained everything properly and guided me throughout the process. I am very happy with their support and thankful to the entire Visa Convention team for helping me get my visa. I would definitely recommend them to others.',
    placement: 'homepage',
    displayOrder: 1,
  },
  {
    id: 'review-sumit-singapore',
    author: 'Sumit',
    destination: 'Singapore',
    service: 'Study visa',
    serviceCategory: 'study',
    hometown: 'Sirsa',
    homepageExcerpt:
      'I got my Singapore study visa for a Diploma in Hospitality and Tourism Management with the help of Visa Convention.',
    fullText:
      'My name is Sumit, and I am from Sirsa. I got my Singapore study visa for a Diploma in Hospitality and Tourism Management with the help of Visa Convention. The team guided me throughout the process and helped me with all the documentation. They made everything easy to understand and provided support whenever I needed it. I am very happy with my visa approval and thankful to the Visa Convention team. I highly recommend Visa Convention to students who want to study abroad.',
    placement: 'homepage',
    displayOrder: 2,
  },
  {
    id: 'review-akshay-kumar-lithuania',
    author: 'Akshay Kumar',
    destination: 'Lithuania',
    service: 'Study residence permit (TRC)',
    serviceCategory: 'study',
    hometown: 'Jaipur',
    homepageExcerpt:
      'The team at Visa Convention guided me through the whole process, explained the documentation properly, and helped me at every step.',
    fullText:
      'My name is Akshay Kumar, and I am from Jaipur. I recently received my Lithuania study TRC card from India with the help of Visa Convention. Before applying for Lithuania, I had faced one refusal from Ireland, so I was worried about my next visa application. The team at Visa Convention guided me through the whole process, explained the documentation properly, and helped me at every step. Their support and guidance made the process much easier for me. I am very happy that I received my Lithuania TRC card, and I would like to thank the entire Visa Convention team for their help and support. I would definitely recommend Visa Convention to students planning to study abroad.',
    placement: 'homepage',
    displayOrder: 3,
  },
  {
    id: 'review-aarush-dubai-uae',
    author: 'Aarush',
    destination: 'Dubai, UAE',
    service: 'Tourist visa',
    serviceCategory: 'tourist',
    homepageExcerpt:
      'The process was easy, and I did not have to worry much about the paperwork.',
    fullText:
      'I am Aarush. Visa Convention helped me get my Dubai tourist visa. The process was easy, and I did not have to worry much about the paperwork. I am happy with their service and really appreciate their help. Thank you, Visa Convention!',
    placement: 'homepage',
    displayOrder: 4,
  },
  {
    id: 'review-archna-latvia',
    author: 'Archna',
    destination: 'Latvia',
    service: 'PhD study visa',
    serviceCategory: 'study',
    homepageExcerpt:
      'My name is Archna, and I recently received my Latvia study visa for a PhD programme with the help of Visa Convention.',
    fullText:
      'My name is Archna, and I recently received my Latvia study visa for a PhD programme with the help of Visa Convention. The team guided me throughout the application process and helped me with the required documentation. They were supportive, professional, and always ready to answer my questions. I am thankful to the entire Visa Convention team for their guidance and support in making my dream of pursuing a PhD in Latvia possible.',
    placement: 'homepage',
    displayOrder: 5,
  },
  {
    id: 'review-abhijeet-singh-portugal',
    author: 'Abhijeet Singh',
    destination: 'Portugal',
    service: 'Job seeker visa',
    serviceCategory: 'work',
    homepageExcerpt: 'I got my Portugal Job Seeker Visa through Visa Convention.',
    fullText:
      'My name is Abhijeet Singh. I got my Portugal Job Seeker Visa through Visa Convention. I had a good experience with their services. They helped me with the process and made the work easier for me. Thank you to the Visa Convention team for helping me get my visa.',
    placement: 'homepage',
    displayOrder: 6,
  },

  // =========================================================================
  // VERIFIED OUTCOMES — TEN PREVIOUSLY ASSIGNED REVIEWS
  // =========================================================================
  {
    id: 'review-manmeet-kaur-canada',
    author: 'Manmeet Kaur',
    destination: 'Canada',
    service: 'Study visa',
    serviceCategory: 'study',
    hometown: 'Bathinda',
    fullText:
      'My name is Manmeet Kaur, and I am from Bathinda. I got my Canada study visa with the help of Visa Convention. The team guided me throughout the process and helped me with my documents and application. They were very supportive and answered all my questions whenever I needed help. I am very happy with my visa approval and thankful to Visa Convention for making my dream of studying in Canada come true.',
    placement: 'outcomes',
    displayOrder: 1,
  },
  {
    id: 'review-inderjeet-singh-south-korea',
    author: 'Inderjeet Singh',
    destination: 'South Korea',
    service: 'Tourist visa',
    serviceCategory: 'tourist',
    fullText:
      'I am Inderjeet Singh. I got my South Korea tourist visa with the help of Visa Convention. The whole experience was smooth and I am happy with their service. Thank you, Visa Convention, for helping me with my visa.',
    placement: 'outcomes',
    displayOrder: 2,
  },
  {
    id: 'review-alok-united-kingdom',
    author: 'Alok',
    destination: 'United Kingdom',
    service: 'Study visa',
    serviceCategory: 'study',
    fullText:
      'Hello, my name is Alok. I got my UK study visa with the support of Visa Convention. My experience with their team was really good. They explained the complete process step by step and helped me whenever I had any doubts. I especially liked their friendly behaviour and timely guidance. I am very happy with the service and thankful to Visa Convention for helping me achieve my dream of studying in the UK.',
    placement: 'outcomes',
    displayOrder: 3,
  },
  {
    id: 'review-johnson-norway',
    author: 'Johnson',
    destination: 'Norway',
    service: 'Tourist visa',
    serviceCategory: 'tourist',
    hometown: 'Hyderabad',
    fullText:
      'Hello, I am Johnson from Hyderabad. I recently got my Norway tourist visa. Visa Convention helped me with the application, and everything went well. I am glad I chose their services. Thank you to the team for making my visa process easier!',
    placement: 'outcomes',
    displayOrder: 4,
  },
  {
    id: 'review-harpal-singh-latvia',
    author: 'Harpal Singh',
    destination: 'Latvia',
    service: 'Study visa',
    serviceCategory: 'study',
    fullText:
      'My name is Harpal Singh, and I received my Latvia study visa with the help of Visa Convention. My experience with the team was very good. They guided me throughout the process, helped me with the documentation, and were always responsive to my queries. They kept me updated at every step, so I never felt confused about the process. I am thankful to the entire Visa Convention team for their support and guidance. I would definitely recommend their services to other students.',
    placement: 'outcomes',
    displayOrder: 5,
  },
  {
    id: 'review-jaspreet-italy',
    author: 'Jaspreet',
    destination: 'Italy',
    service: 'Study visa',
    serviceCategory: 'study',
    hometown: 'Pilibanga, Hanumangarh, Rajasthan',
    fullText:
      'I am Jaspreet from Pilibanga, Hanumangarh, Rajasthan. I got my Italy study visa. Visa Convention helped me with the complete process and made things easier for me. I am very happy with the result and would like to thank the team for their efforts and support. Best wishes to Visa Convention!',
    placement: 'outcomes',
    displayOrder: 6,
  },
  {
    id: 'review-neeraj-australia',
    author: 'Neeraj',
    destination: 'Australia',
    service: 'Tourist visa',
    serviceCategory: 'tourist',
    hometown: 'Bathinda',
    fullText:
      'I am Neeraj from Bathinda. I received my Australia tourist visa. I had a nice experience with Visa Convention. Their team made the application process easy for me. Thank you for your help and making my travel plans possible!',
    placement: 'outcomes',
    displayOrder: 7,
  },
  {
    id: 'review-deepshikha-germany',
    author: 'Deepshikha',
    destination: 'Germany',
    service: 'Study visa',
    serviceCategory: 'study',
    hometown: 'Rajasthan',
    fullText:
      'Getting my Germany study visa was a very happy moment for me. I am Deepshikha from RAJASTHAN and I would like to thank Visa Convention for helping me with this journey. Their team made the process easier and helped me whenever I needed assistance. I am really happy with their service and glad to have chosen Visa Convention.',
    placement: 'outcomes',
    displayOrder: 8,
  },
  {
    id: 'review-raj-canada',
    author: 'Raj',
    destination: 'Canada',
    service: 'Tourist visa',
    serviceCategory: 'tourist',
    fullText:
      'I am Raj, and I got my Canada tourist visa. I wanted to thank Visa Convention for their help. They took care of my application and guided me whenever I needed assistance. It was a good experience working with them. I am happy with the result and would surely share my experience with others.',
    placement: 'outcomes',
    displayOrder: 9,
  },
  {
    id: 'review-dharampreet-singapore',
    author: 'Dharampreet',
    destination: 'Singapore',
    service: 'Study visa',
    serviceCategory: 'study',
    hometown: 'Hanumangarh',
    fullText:
      'I am Dharampreet from Hanumangarh. I got my Singapore study visa with the assistance of Visa Convention. I am really pleased with how everything was handled. The team helped me with the necessary work and made the process simple. Thank you, Visa Convention, for your support!',
    placement: 'outcomes',
    displayOrder: 10,
  },
];

export const clientReviews: ClientReview[] = rawClientReviews.map((review) => ({
  ...review,
  flagCode: resolveReviewFlagCode(review.destination),
}));

export const homepageReviews: ClientReview[] = clientReviews
  .filter((review) => review.placement === 'homepage')
  .sort((a, b) => a.displayOrder - b.displayOrder);

export const outcomesReviews: ClientReview[] = clientReviews
  .filter((review) => review.placement === 'outcomes')
  .sort((a, b) => a.displayOrder - b.displayOrder);

/**
 * Complete 16-review set for /success-stories/:
 * Keeps the 10 previously assigned Verified Outcomes reviews in their existing
 * order and appends the 6 additional client reviews once each.
 */
export const allOutcomesReviews: ClientReview[] = [
  ...outcomesReviews,
  ...homepageReviews,
];

export const outcomesReviewCounts = {
  all: allOutcomesReviews.length,
  study: allOutcomesReviews.filter((review) => review.serviceCategory === 'study').length,
  tourist: allOutcomesReviews.filter((review) => review.serviceCategory === 'tourist').length,
  work: allOutcomesReviews.filter((review) => review.serviceCategory === 'work').length,
};
