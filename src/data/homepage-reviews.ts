import type { HomepageReview } from '../types';

/**
 * Homepage Carousel Client Reviews
 * Scoped strictly to the homepage "Real Journeys, Verified Approvals" carousel
 * so /success-stories/ (Verified Outcomes) retains its own case-study records.
 *
 * Source: COMMENTS FOR WEBSITE.docx (client-supplied review drafts).
 * Optional attribution/badge fields (institutionName, rating, verified) are
 * intentionally omitted unless supporting data exists in the project for that client.
 */
export const homepageReviews: HomepageReview[] = [
  {
    id: 'hp-review-paramjeet-kaur',
    author: 'Paramjeet Kaur',
    destinationCountry: 'Germany',
    hometown: 'Hanumangarh, Rajasthan',
    quote:
      'Their team helped me with all the documentation and also prepared me for my embassy interview.',
  },
  {
    id: 'hp-review-sumit',
    author: 'Sumit',
    destinationCountry: 'Singapore',
    hometown: 'Sirsa',
    quote:
      'I got my Singapore study visa for a Diploma in Hospitality and Tourism Management with the help of Visa Convention.',
  },
  {
    id: 'hp-review-akshay-kumar',
    author: 'Akshay Kumar',
    destinationCountry: 'Lithuania',
    hometown: 'Jaipur',
    quote:
      'The team at Visa Convention guided me through the whole process, explained the documentation properly, and helped me at every step.',
  },
  {
    id: 'hp-review-aarush',
    author: 'Aarush',
    destinationCountry: 'Dubai, UAE',
    quote:
      'The process was easy, and I did not have to worry much about the paperwork.',
  },
  {
    id: 'hp-review-archna',
    author: 'Archna',
    destinationCountry: 'Latvia',
    quote:
      'My name is Archna, and I recently received my Latvia study visa for a PhD programme with the help of Visa Convention.',
  },
  {
    id: 'hp-review-abhijeet-singh',
    author: 'Abhijeet Singh',
    destinationCountry: 'Portugal',
    quote:
      'I got my Portugal Job Seeker Visa through Visa Convention.',
  },
];
