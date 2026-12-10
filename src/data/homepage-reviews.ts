import type { HomepageReview } from '../types';

/**
 * Homepage Carousel Client Reviews
 * Scoped strictly to the homepage "Real Journeys, Verified Approvals" carousel
 * so /success-stories/ (Verified Outcomes) retains its own case-study records.
 *
 * Source: COMMENTS FOR WEBSITE.docx (complete client review accounts with trailing
 * editorial labels removed and accidental double spaces normalized).
 * Optional attribution/badge fields (institutionName, rating, verified) remain
 * omitted unless supporting records exist in the project for that reviewer.
 */
export const homepageReviews: HomepageReview[] = [
  {
    id: 'hp-review-paramjeet-kaur',
    author: 'Paramjeet Kaur',
    destinationCountry: 'Germany',
    flagCode: 'DE',
    hometown: 'Hanumangarh, Rajasthan',
    quote:
      'My name is Paramjeet Kaur, and I am from Hanumangarh, Rajasthan. I got my Germany tourist visa with the help of Visa Convention. Their team helped me with all the documentation and also prepared me for my embassy interview. They explained everything properly and guided me throughout the process. I am very happy with their support and thankful to the entire Visa Convention team for helping me get my visa. I would definitely recommend them to others.',
  },
  {
    id: 'hp-review-sumit',
    author: 'Sumit',
    destinationCountry: 'Singapore',
    flagCode: 'SG',
    hometown: 'Sirsa, Haryana',
    quote:
      'My name is Sumit, and I am from Sirsa. I got my Singapore study visa for a Diploma in Hospitality and Tourism Management with the help of Visa Convention. The team guided me throughout the process and helped me with all the documentation. They made everything easy to understand and provided support whenever I needed it. I am very happy with my visa approval and thankful to the Visa Convention team. I highly recommend Visa Convention to students who want to study abroad.',
  },
  {
    id: 'hp-review-akshay-kumar',
    author: 'Akshay Kumar',
    destinationCountry: 'Lithuania',
    flagCode: 'LT',
    hometown: 'Jaipur, Rajasthan',
    quote:
      'My name is Akshay Kumar, and I am from Jaipur. I recently received my Lithuania study TRC card from India with the help of Visa Convention. Before applying for Lithuania, I had faced one refusal from Ireland, so I was worried about my next visa application. The team at Visa Convention guided me through the whole process, explained the documentation properly, and helped me at every step. Their support and guidance made the process much easier for me. I am very happy that I received my Lithuania TRC card, and I would like to thank the entire Visa Convention team for their help and support. I would definitely recommend Visa Convention to students planning to study abroad.',
  },
  {
    id: 'hp-review-aarush',
    author: 'Aarush',
    destinationCountry: 'Dubai, UAE',
    flagCode: 'AE',
    hometown: 'Delhi',
    quote:
      'I am Aarush. Visa Convention helped me get my Dubai tourist visa. The process was easy, and I did not have to worry much about the paperwork. I am happy with their service and really appreciate their help. Thank you, Visa Convention!',
  },
  {
    id: 'hp-review-archna',
    author: 'Archna',
    destinationCountry: 'Latvia',
    flagCode: 'LV',
    hometown: 'Suratgarh, Rajasthan',
    quote:
      'My name is Archna, and I recently received my Latvia study visa for a PhD programme with the help of Visa Convention. The team guided me throughout the application process and helped me with the required documentation. They were supportive, professional, and always ready to answer my questions. I am thankful to the entire Visa Convention team for their guidance and support in making my dream of pursuing a PhD in Latvia possible.',
  },
  {
    id: 'hp-review-abhijeet-singh',
    author: 'Abhijeet Singh',
    destinationCountry: 'Portugal',
    flagCode: 'PT',
    hometown: 'Bathinda, Punjab',
    quote:
      'My name is Abhijeet Singh. I got my Portugal Job Seeker Visa through Visa Convention. I had a good experience with their services. They helped me with the process and made the work easier for me. Thank you to the Visa Convention team for helping me get my visa.',
  },
];
