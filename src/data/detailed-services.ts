import type { DetailedService } from '../types';

export const detailedServicesData: Record<string, DetailedService> = {
  'study-visa': {
    id: 'study-visa',
    slug: 'study-visa',
    title: 'Study Visa Guidance',
    heroHeadline: 'Admissions & Study Visa Guidance for 37 Destinations',
    subtitle: 'From university shortlisting to visa application and pre-departure guidance.',
    shortDescription: 'Independent student counselling covering realistic university shortlisting, SOP and LOR reviews, financial documentation checks, and embassy interview preparation.',
    badge: 'Study Abroad Advisory',
    metaTitle: 'Study Visa Guidance for 37 Destinations — Visa Convention Hanumangarh',
    metaDescription: 'Independent study visa counselling, university shortlisting, scholarship guidance, and visa dossier preparation across 37 destination guides including Canada, UK, Australia, USA, and Germany.',
    heroCtaText: 'Book Free Study Visa Assessment',
    heroCtaHref: '#enquiry',
    heroImage: '/assets/images/services/service-study-visa.jpg',
    heroImageAlt: 'International university graduates celebrating outdoors at sunset',
    assistanceIncludes: [
      {
        title: 'One-on-One Academic Assessment',
        description: 'Comprehensive review of your past academic performance, backlog history, standardised language scores (IELTS/PTE/TOEFL), and career ambitions.',
      },
      {
        title: 'Course & Institution Shortlisting',
        description: 'Independent selection of universities and colleges across 39 countries in our institution directory matching your academic background, budget, and study goals (without tied quotas or institutional exclusivity).',
      },
      {
        title: 'SOP & Documentation Refinement',
        description: 'Personalised drafting and review support for Statements of Purpose (SOP), Letters of Recommendation (LOR), and academic CVs.',
      },
      {
        title: 'Scholarship & Fee Assistance',
        description: 'Identification of institutional entrance scholarships, fee waiver deadlines, and authorised international wire transfer pathways.',
      },
      {
        title: 'Embassy Visa Dossier Audit',
        description: 'Meticulous verification of financial proof (GIC, blocked accounts, bank loans), sponsorship affidavits, and genuine study intent declarations.',
      },
      {
        title: 'Mock Interview Briefing',
        description: 'Simulated consular interviews conducted by experienced counsellors to build confidence and articulate academic plans clearly.',
      },
    ],
    supportedCountries: [
      { name: 'Canada', slug: 'canada', highlight: 'Up to 3-year PGWP, world-class colleges and research institutions.' },
      { name: 'United Kingdom', slug: 'united-kingdom', highlight: '1-year Master’s format, Russell Group universities, 2-year Graduate Route.' },
      { name: 'Australia', slug: 'australia', highlight: 'Group of Eight universities, structured post-study work rights, high minimum wage.' },
      { name: 'United States', slug: 'usa', highlight: 'World’s largest higher ed ecosystem, up to 3-year STEM OPT practical training.' },
      { name: 'Germany', slug: 'germany', highlight: 'Public technical & research universities (state/institutional non-EU tuition exceptions and mandatory semester contributions apply), 18-month jobseeker visa.' },
      { name: 'Ireland', slug: 'ireland', highlight: 'European tech capital, 2-year stay-back visa, native English-speaking environment.' },
      { name: 'New Zealand', slug: 'new-zealand', highlight: 'Practical vocational education, pristine student environment, clear work pathways.' },
      { name: 'France & Europe', slug: 'france', highlight: 'Leading European business faculties, Schengen student mobility, affordable tuition.' },
    ],
    featuredInstitutions: [
      { name: 'University of Toronto', country: 'Canada', city: 'Toronto', website: 'https://www.utoronto.ca', notes: 'Public Research University' },
      { name: 'University of British Columbia', country: 'Canada', city: 'Vancouver', website: 'https://www.ubc.ca', notes: 'Public Research University' },
      { name: 'University of Manchester', country: 'United Kingdom', city: 'Manchester', website: 'https://www.manchester.ac.uk', notes: 'Russell Group Member' },
      { name: 'University of Melbourne', country: 'Australia', city: 'Melbourne', website: 'https://www.unimelb.edu.au', notes: 'Group of Eight Research University' },
      { name: 'Technical University of Munich', country: 'Germany', city: 'Munich', website: 'https://www.tum.de', notes: 'TU9 Engineering University' },
      { name: 'Trinity College Dublin', country: 'Ireland', city: 'Dublin', website: 'https://www.tcd.ie', notes: 'Historic EU Research University' },
    ],
    eligibilityAndCriteria: [
      { title: 'Academic Prerequisites', detail: 'Minimum 50%–65%+ in previous qualifications (10+2, Diploma, or Bachelor’s degree) depending on country standards.' },
      { title: 'Language Proficiency', detail: 'Valid test scores in IELTS Academic, PTE Academic, TOEFL iBT, or Duolingo English Test (where accepted).' },
      { title: 'Financial Evidence', detail: 'Verifiable liquid savings, education loans, or recognised sponsorship covering tuition and cost of living.' },
      { title: 'Genuine Intent', detail: 'Clear academic and career progression justifying the chosen overseas programme over domestic options.' },
    ],
    regulatoryCompliance: {
      title: 'Consular Discretion & Honest Representation',
      notice: 'Visa decisions are made exclusively by host-nation embassies and immigration departments.',
      points: [
        'Visa Convention does not guarantee visa approvals under any circumstance.',
        'We strictly verify that all academic transcripts and financial documents submitted are authentic.',
        'Embassy filing fees are paid directly to government portals and are non-refundable.',
      ],
    },
    stepByStepProcess: [
      { stepNumber: 1, title: 'Profile Counselling', description: 'Evaluate academic transcripts, budget, backlogs, and select target study destinations.' },
      { stepNumber: 2, title: 'University Application', description: 'Submit finalised academic dossiers and secure formal conditional or unconditional offer letters.' },
      { stepNumber: 3, title: 'Financial Setup', description: 'Fulfil deposit requirements, GIC/Blocked account funding, and sponsor affidavit auditing.' },
      { stepNumber: 4, title: 'Visa Petition Filing', description: 'Submit official visa application, schedule biometrics, and prepare mock interviews.' },
      { stepNumber: 5, title: 'Pre-Departure Briefing', description: 'Arrange forex card, student baggage airline ticketing, and campus arrival guidelines.' },
    ],
    whyConsultUs: [
      { title: '37 Destination Guides', description: 'Independent advice across 37 destination guides (and 39 institution-directory countries) rather than pushing single-country quotas.' },
      { title: 'Zero Hidden Costs', description: 'Transparent counselling charges with complete breakdown of statutory embassy fees.' },
      { title: 'Local Hanumangarh Office', description: 'Direct in-person consultations with experienced counsellors rather than remote call centres.' },
      { title: 'Verifiable Airline Support', description: 'Dedicated assistance discovering student airfare discounts with 40kg+ baggage allowances.' },
    ],
    conditionsAndDisclaimers: [
      'Admission acceptance is subject to university academic board review.',
      'Visa issuance is strictly determined by immigration authorities (IRCC, UKVI, DHA, etc.).',
      'Tuition deposit refund rules are governed exclusively by institutional policies.',
    ],
    faqs: [
      {
        question: 'When should I start the application process for my study abroad intake?',
        answer: 'We strongly recommend starting 8 to 12 months in advance of your targeted intake. This allows ample time for standardised English testing (IELTS/PTE), university offer processing, financial documentation setup, and embassy visa queues.',
      },
      {
        question: 'Can I study abroad with academic backlogs or a study gap?',
        answer: 'Yes. Many prestigious universities in the UK, Canada, Australia, and Europe accept reasonable backlogs and legitimate study gaps when supported by verifiable work experience certificates, pay slips, and a convincing Statement of Purpose.',
      },
      {
        question: 'Do international students have legal permission to work while studying?',
        answer: 'Permitted hours depend on each host country and visa conditions: Canada allows eligible full-time DLI students up to 24 hours per week off campus during regular terms and unlimited hours in scheduled breaks (IRCC); the UK generally allows degree-level students up to 20 hours per week during term time (UKVI / GOV.UK); Australia allows up to 48 hours per fortnight during study terms (Department of Home Affairs); Ireland allows Stamp 2 holders up to 20 hours per week during term and 40 hours in designated holidays (ISD); and Germany permits 140 full days or 280 half days per calendar year (DAAD). Confirm official rules via each country guide before working.',
      },
      {
        question: 'How much money is required to demonstrate financial capability for a study visa?',
        answer: 'Requirements vary by country and are updated periodically by immigration authorities: for example, Canada (IRCC) requires first-year tuition plus at least CAD 23,448/year living funds outside Quebec effective 1 September 2026; the UK requires unpaid first-year tuition plus 9 months of UKVI maintenance held for 28 consecutive days; and Germany requires a Blocked Account (Sperrkonto) at €11,904/year (€992/month, DAAD benchmark). Our counsellors verify current official figures for your intake.',
      },
    ],
    publicationStatus: 'published',
  },

  'mbbs': {
    id: 'mbbs',
    slug: 'mbbs',
    title: 'MBBS Abroad Admissions',
    heroHeadline: 'Guidance for International Medical Degrees (MBBS Abroad)',
    subtitle: 'English-Medium MBBS / MD Application Guidance & Tuition Review',
    shortDescription: 'Guidance for Indian medical aspirants exploring international medical universities in Uzbekistan, Kazakhstan, Russia, Kyrgyzstan, and Europe, including checklist help for reviewing WDOMS listings, NMC FMGL 2021 rules, and FMGE/NExT planning.',
    badge: 'Medical Admissions',
    metaTitle: 'MBBS Abroad Admissions Guidance — Universities & Eligibility | Visa Convention',
    metaDescription: 'Admissions and documentation guidance for MBBS abroad in Uzbekistan, Kazakhstan, Russia, and Kyrgyzstan, with tuition, hostel, and regulatory checklist information.',
    heroCtaText: 'Check MBBS Eligibility & Fees',
    heroCtaHref: '#enquiry',
    heroImage: '/assets/images/mbbs-education.jpg',
    heroImageAlt: 'Medical practitioner in white coat with stethoscope for MBBS abroad guidance',
    assistanceIncludes: [
      {
        title: 'Institutional Tuition Remittance Guidance',
        description: 'Students remit tuition directly to official institutional bank accounts; we assist you in checking published university fee schedules, hostel fees, and written refund terms prior to payment.',
      },
      {
        title: 'Institutional Scholarship Programmes',
        description: 'Guidance checking institutional fee-concession notices or government-quota criteria published by medical faculties for international applicants.',
      },
      {
        title: 'Accommodation & Indian Food Facilities',
        description: 'Assisting applicants in requesting documented hostel capacity, security rules, and on-campus Indian dining availability prior to departure.',
      },
      {
        title: 'Integrated FMGE / NExT Planning',
        description: 'Helping candidates compare course duration, language of instruction, and licensing screening prerequisites for India’s National Exit Test (NExT) / FMGE.',
      },
      {
        title: 'NMC FMGL & WDOMS Checklist Support',
        description: 'Guiding students to verify whether a specific university and intake appear in the World Directory of Medical Schools (WDOMS) and align with published NMC FMGL Regulations, 2021 before enrolling.',
      },
      {
        title: 'Ministry Invitations & Embassy Visa Dossier',
        description: 'Assisting with application filing for institutional admission letters, MEA apostille coordination, and student visa documentation.',
      },
    ],
    supportedCountries: [
      { name: 'Uzbekistan', slug: 'uzbekistan', highlight: 'State medical universities (such as TSMU, SSMU) with 5+1 year structure; verify WDOMS listing and NMC FMGL rules per intake.' },
      { name: 'Kazakhstan', slug: 'kazakhstan', highlight: 'Medical academies and faculties (KazNMU, KRMU, Astana); verify English-medium terms, WDOMS status, and NMC FMGL criteria per faculty.' },
      { name: 'Russia', slug: 'russia', highlight: 'State medical universities (Kazan, Ural, Bashkir, Orenburg); confirm medium of instruction and licensing eligibility for your intake.' },
      { name: 'Kyrgyzstan', slug: 'kyrgyzstan', highlight: 'State and international medical faculties (Osh State, Jalal-Abad); confirm WDOMS listing and current NMC compliance before applying.' },
      { name: 'Georgia', slug: 'georgia', highlight: 'Georgian medical programmes (TSMU, SEU, GAU, Batumi Shota Rustaveli) with hospital-linked clinical rotations.' },
      { name: 'Poland', slug: 'poland', highlight: 'Polish medical universities (Warsaw, Poznan, Silesia, Wroclaw) offering English-taught programmes; confirm statutory licensing rules.' },
      { name: 'Latvia', slug: 'latvia', highlight: 'Baltic medical faculty (Riga Stradiņš University) with clinical simulation training; confirm current admissions criteria.' },
      { name: 'Portugal', slug: 'portugal', highlight: 'Portuguese medical faculties (NOVA Medical School, Católica Medical School) — check language and licensing prerequisites directly.' },
      { name: 'Moldova', slug: 'moldova', highlight: 'Medical programmes in Chișinău (Nicolae Testemițanu State University, Technical University of Moldova); confirm current WDOMS listing.' },
      { name: 'Lithuania', slug: 'lithuania', highlight: 'Lithuanian health sciences university (LSMU Kaunas) offering English-taught health science programmes.' },
      { name: 'Azerbaijan', slug: 'azerbaijan', highlight: 'State medical studies (Azerbaijan Medical University) in Baku; verify WDOMS listing and intake requirements.' },
    ],
    featuredInstitutions: [
      { name: 'Tashkent State Medical University (TSMU)', country: 'Uzbekistan', city: 'Tashkent', notes: 'Government Medical University (Confirm WDOMS/NMC Intake Status)' },
      { name: 'Samarkand State Medical University (SSMU)', country: 'Uzbekistan', city: 'Samarkand', notes: 'Public Medical University in Samarkand' },
      { name: 'Bukhara State Medical Institute', country: 'Uzbekistan', city: 'Bukhara', notes: 'State Medical Institute in Bukhara' },
      { name: 'Fergana Medical Institute of Public Health', country: 'Uzbekistan', city: 'Fergana', notes: 'Public Health Medical Institute' },
      { name: 'Kazakh National Medical University (KazNMU)', country: 'Kazakhstan', city: 'Almaty', notes: 'Central Asian Medical University' },
      { name: 'Kazakh Russian Medical University (KRMU)', country: 'Kazakhstan', city: 'Almaty', notes: 'Medical University in Almaty' },
      { name: 'Caspian International School of Medicine (CISM)', country: 'Kazakhstan', city: 'Almaty', notes: 'Medical School in Almaty' },
      { name: 'South Kazakhstan Medical Academy (SKMA)', country: 'Kazakhstan', city: 'Shymkent', notes: 'Medical Academy in Shymkent' },
      { name: 'Astana Medical University', country: 'Kazakhstan', city: 'Astana', notes: 'Medical University in Astana' },
      { name: 'Kazan Federal University', country: 'Russia', city: 'Kazan', notes: 'Federal Research University (Medical Faculty)' },
      { name: 'Ural State Medical University', country: 'Russia', city: 'Yekaterinburg', notes: 'State Medical University' },
      { name: 'Bashkir State Medical University', country: 'Russia', city: 'Ufa', notes: 'State Medical University in Ufa' },
      { name: 'Orenburg State Medical University', country: 'Russia', city: 'Orenburg', notes: 'State Medical University' },
      { name: 'Volgograd State Medical University', country: 'Russia', city: 'Volgograd', notes: 'State Medical University' },
      { name: 'Perm State Medical University', country: 'Russia', city: 'Perm', notes: 'State Medical University' },
      { name: 'Osh State University', country: 'Kyrgyzstan', city: 'Osh', notes: 'Public University Medical Faculty' },
      { name: 'Osh International Medical University', country: 'Kyrgyzstan', city: 'Osh', notes: 'International Medical Campus' },
      { name: 'Central Asian International Medical University', country: 'Kyrgyzstan', city: 'Jalal-Abad', notes: 'Medical University in Jalal-Abad' },
      { name: 'Jalal-Abad University — Medical Faculty', country: 'Kyrgyzstan', city: 'Jalal-Abad', notes: 'Medical Faculty Programmes' },
      { name: 'Technical University of Moldova', country: 'Moldova', city: 'Chișinău', notes: 'Medical & Biomedical Programmes' },
      { name: 'Nicolae Testemițanu State University of Medicine and Pharmacy', country: 'Moldova', city: 'Chișinău', notes: 'State Medical University in Chișinău' },
      { name: 'Riga Stradiņš University (RSU)', country: 'Latvia', city: 'Riga', notes: 'Latvian Health & Medical University' },
      { name: 'Medical University of Warsaw', country: 'Poland', city: 'Warsaw', notes: 'Public Medical University in Warsaw' },
      { name: 'Poznan University of Medical Sciences', country: 'Poland', city: 'Poznan', notes: 'Polish Medical University in Poznan' },
      { name: 'Medical University of Silesia', country: 'Poland', city: 'Katowice', notes: 'Silesian Public Medical University' },
      { name: 'Wroclaw Medical University', country: 'Poland', city: 'Wroclaw', notes: 'Public Medical University in Wroclaw' },
      { name: 'Tbilisi State Medical University (TSMU)', country: 'Georgia', city: 'Tbilisi', notes: 'Georgian Medical University' },
      { name: 'Georgian National University (SEU)', country: 'Georgia', city: 'Tbilisi', notes: 'Private Medical Faculty in Tbilisi' },
      { name: 'Georgian American University (GAU)', country: 'Georgia', city: 'Tbilisi', notes: 'International Medical Faculty in Tbilisi' },
      { name: 'Batumi Shota Rustaveli State University', country: 'Georgia', city: 'Batumi', notes: 'State University Medical Faculty' },
      { name: 'NOVA Medical School', country: 'Portugal', city: 'Lisbon', notes: 'Portuguese Medical Faculty (Check Language Rules)' },
      { name: 'Católica Medical School', country: 'Portugal', city: 'Lisbon', notes: 'Portuguese Medical Faculty (Check Language Rules)' },
      { name: 'Lithuanian University of Health Sciences (LSMU)', country: 'Lithuania', city: 'Kaunas', notes: 'Health Sciences University in Kaunas' },
      { name: 'Azerbaijan Medical University', country: 'Azerbaijan', city: 'Baku', notes: 'State Medical Faculty in Baku' },
    ],
    eligibilityAndCriteria: [
      { title: 'Academic Criteria', detail: 'Minimum 50% aggregate in Physics, Chemistry, and Biology (PCB) in 10+2 (40% for SC/ST/OBC category).' },
      { title: 'NEET Qualification', detail: 'Valid NEET-UG qualifying scorecard in the current year or within the permitted validity window as per NMC guidelines.' },
      { title: 'Age Limit', detail: 'Must be at least 17 years of age on or before December 31 of the admission year.' },
      { title: 'Medical Fitness', detail: 'Official medical fitness certificate, including certified negative report for HIV and hepatitis.' },
    ],
    regulatoryCompliance: {
      title: 'National Medical Commission (NMC) Compliance Notice',
      notice: 'Practising medicine in India is governed strictly by the National Medical Commission (NMC) Foreign Medical Graduate Licentiate (FMGL) Regulations, 2021 (https://www.nmc.org.in/).',
      points: [
        'Applicants should verify that their chosen degree structure, duration (minimum 54 months coursework + 12 months internship at the same institution), English medium, and local licensure rules satisfy FMGL Regulations, 2021 before admission.',
        'Check each medical school directly on the World Directory of Medical Schools (https://www.wdoms.org/) prior to remitting fees.',
        'Graduates must clear all applicable statutory screening / National Exit Test (NExT) requirements to register in India.',
      ],
    },
    stepByStepProcess: [
      { stepNumber: 1, title: 'NEET & PCB Verification', description: 'Confirm 10+2 mark sheet and NEET scorecard eligibility.' },
      { stepNumber: 2, title: 'University Shortlisting', description: 'Compare published tuition fees, hostel arrangements, and WDOMS/NMC criteria.' },
      { stepNumber: 3, title: 'Admission Letter & Apostille', description: 'Apply for formal admission letter and complete document apostille via MEA India.' },
      { stepNumber: 4, title: 'Ministry Invitation & Visa', description: 'Submit required immigration invitation paperwork and student visa application.' },
      { stepNumber: 5, title: 'Pre-Departure Orientation', description: 'Receive departure briefing, arrival instructions, and hostel check-in notes.' },
    ],
    whyConsultUs: [
      { title: 'Direct Institutional Fees', description: 'Tuition fees are paid directly to the institution’s official bank account.' },
      { title: 'Hostel & Dining Checklist', description: 'We help candidates request written confirmation of hostel rooms and dining options before travel.' },
      { title: 'Regulatory Checklist Clarity', description: 'We assist applicants in cross-checking programmes against published NMC gazette guidelines (https://www.nmc.org.in/) before enrolment.' },
    ],
    conditionsAndDisclaimers: [
      'NMC licensing in India requires clearing the mandatory NExT exam upon return.',
      'Tuition fee figures are set by respective foreign universities and subject to currency exchange rate variations.',
    ],
    faqs: [
      {
        question: 'Is NEET mandatory for studying MBBS abroad?',
        answer: 'Yes. As per the National Medical Commission (NMC) regulations, any Indian citizen wishing to pursue an undergraduate medical degree outside India must qualify for NEET-UG to be eligible to practise in India upon graduation.',
      },
      {
        question: 'What is the average total package for MBBS in Uzbekistan or Kazakhstan?',
        answer: 'Total tuition fees generally range between INR 15 Lakhs to 25 Lakhs for the complete 5 to 6-year programme, making it significantly more affordable than private medical colleges in India.',
      },
      {
        question: 'Is Indian food available in hostels abroad?',
        answer: 'Yes. The universities we guide in Uzbekistan, Kazakhstan, and Kyrgyzstan feature established Indian student messes serving authentic Indian meals prepared by Indian cooks.',
      },
      {
        question: 'Can graduates practise in other countries besides India?',
        answer: 'Yes. Because these medical universities are listed in the World Directory of Medical Schools (WDOMS), graduates are eligible to appear for licensing exams worldwide, including USMLE (USA), PLAB/UKMLA (UK), and AMC (Australia).',
      },
    ],
    publicationStatus: 'published',
  },

  'phd': {
    id: 'phd',
    slug: 'phd',
    title: 'PhD Abroad Guidance',
    heroHeadline: 'Doctoral Research Proposals & Funded Assistantships in World Universities',
    subtitle: 'Strategic Guidance for Research Fellowships, GTA/GRA Funding & Supervisor Alignment',
    shortDescription: 'Specialised support for doctoral scholars, research proposal structuring, academic supervisor outreach, and student researcher visa filing across North America, Europe, and the UK.',
    badge: 'Doctoral Studies',
    metaTitle: 'PhD Abroad Guidance & Research Fellowships — Visa Convention',
    metaDescription: 'Expert guidance for doctoral scholars applying to funded PhD programmes abroad. Supervisor matching, research proposals, teaching assistantships, and visa dossiers.',
    heroCtaText: 'Request PhD Profile Review',
    heroCtaHref: '#enquiry',
    heroImage: '/assets/images/phd-research.jpg',
    heroImageAlt: 'Doctoral scholar researching in university library with laptop',
    assistanceIncludes: [
      {
        title: 'Research Proposal Structuring',
        description: 'Refining your research statement, literature review, and methodology to meet rigorous international doctoral expectations.',
      },
      {
        title: 'Faculty Supervisor Identification',
        description: 'Matching your academic domain with active principal investigators and funded laboratory groups worldwide.',
      },
      {
        title: 'Supervisor Outreach Strategy',
        description: 'Structuring professional academic correspondence to introduce your profile and secure preliminary faculty interest.',
      },
      {
        title: 'Funded Assistantships Guidance',
        description: 'Targeting Graduate Teaching Assistantships (GTA) and Graduate Research Assistantships (GRA) offering full tuition waivers and living stipends.',
      },
      {
        title: 'Postgraduate Researcher Visa Filing',
        description: 'Preparing the specialised visa dossier required for doctoral researchers, including fellowship award letters and ATAS clearance.',
      },
    ],
    supportedCountries: [
      { name: 'United States', slug: 'usa', highlight: 'Comprehensive 4–5 year funded PhD programmes with full tuition waivers and monthly stipends.' },
      { name: 'Germany', slug: 'germany', highlight: 'Individual and structured PhDs (Max Planck, Fraunhofer, TU9); doctoral candidates at public universities are generally tuition-exempt, paying mandatory semester contributions.' },
      { name: 'United Kingdom', slug: 'united-kingdom', highlight: '3-year research doctorates, Russell Group facilities, 3-year post-study Graduate Route.' },
      { name: 'Ireland', slug: 'ireland', highlight: 'Funded doctoral fellowships in ICT, pharmaceuticals, and environmental sciences.' },
      { name: 'Australia & Canada', slug: 'australia', highlight: 'Prestigious research doctorates with structured post-study stay-back work rights.' },
      { name: 'Latvia', slug: 'latvia', highlight: 'European doctoral research degrees in engineering and management (Riga Technical University, Turiba University).' },
      { name: 'Lithuania', slug: 'lithuania', highlight: 'Funded doctoral positions (Vilnius University, Kaunas University of Technology, Vilnius Tech) with research stipends.' },
      { name: 'Portugal', slug: 'portugal', highlight: 'Doctoral research fellowships funded by national FCT grants (University of Lisbon, University of Porto).' },
    ],
    featuredInstitutions: [
      { name: 'Technical University of Munich', country: 'Germany', city: 'Munich', notes: 'World-Leading Engineering Labs' },
      { name: 'University of Manchester', country: 'United Kingdom', city: 'Manchester', notes: 'Pioneering Research Impact' },
      { name: 'University of Toronto', country: 'Canada', city: 'Toronto', notes: 'Leading AI & Medical Research' },
      { name: 'Trinity College Dublin', country: 'Ireland', city: 'Dublin', notes: 'European Research Council Fellowships' },
      { name: 'Riga Technical University', country: 'Latvia', city: 'Riga', notes: 'Doctoral Engineering & Logistics' },
      { name: 'Turiba University', country: 'Latvia', city: 'Riga', notes: 'Doctoral Business Administration' },
      { name: 'Vilnius University (VU)', country: 'Lithuania', city: 'Vilnius', notes: 'Flagship Research University' },
      { name: 'Kaunas University of Technology (KTU)', country: 'Lithuania', city: 'Kaunas', notes: 'Doctoral Technology & Informatics' },
      { name: 'Vilnius Gediminas Technical University (Vilnius Tech)', country: 'Lithuania', city: 'Vilnius', notes: 'Doctoral Civil & Transport Engineering' },
      { name: 'University of Lisbon', country: 'Portugal', city: 'Lisbon', notes: 'FCT Funded Doctoral Fellowships' },
      { name: 'University of Porto', country: 'Portugal', city: 'Porto', notes: 'Doctoral Engineering & Health Sciences' },
    ],
    eligibilityAndCriteria: [
      { title: 'Master’s Degree', detail: 'A recognised Master’s degree with a strong academic GPA (typically 65%–75%+ or equivalent).' },
      { title: 'Research Statement', detail: 'A 2,000–3,500 word research proposal detailing research questions, methodology, and academic contributions.' },
      { title: 'Academic References', detail: '2 to 3 strong academic reference letters from prior research advisors or university department heads.' },
      { title: 'Language Proficiency', detail: 'IELTS Academic (7.0+ typical) or TOEFL iBT (100+ typical) for teaching assistantship eligibility.' },
    ],
    regulatoryCompliance: {
      title: 'Doctoral Admission & Academic Independence',
      notice: 'PhD admissions depend entirely on faculty supervisor acceptance and departmental peer review.',
      points: [
        'Visa Convention does not guarantee doctoral admission or supervisor acceptance.',
        'Applicants in sensitive STEM fields may require government security clearance (e.g. UK ATAS).',
      ],
    },
    stepByStepProcess: [
      { stepNumber: 1, title: 'Domain Alignment', description: 'Review Master’s dissertation, published papers, and target research topics.' },
      { stepNumber: 2, title: 'Supervisor Shortlisting', description: 'Identify active research faculties with funded vacancies in target countries.' },
      { stepNumber: 3, title: 'Proposal Refinement', description: 'Format research proposal according to specific institutional guidelines.' },
      { stepNumber: 4, title: 'Formal Application', description: 'Submit institutional application with funding/stipend consideration requests.' },
      { stepNumber: 5, title: 'Researcher Visa Filing', description: 'Procure funding letter, ATAS clearance where required, and file researcher visa.' },
    ],
    whyConsultUs: [
      { title: 'Academic Rigour', description: 'We evaluate research proposals against international academic standards.' },
      { title: 'Funding Focus', description: 'We prioritise programmes that provide tuition remission and living stipends.' },
    ],
    conditionsAndDisclaimers: [
      'Doctoral admissions are highly selective and determined solely by faculty academic committees.',
    ],
    faqs: [
      {
        question: 'Are PhD programmes abroad usually funded?',
        answer: 'Yes, in countries like the United States, Germany, and the UK, the majority of STEM doctoral candidates receive institutional funding via Graduate Research Assistantships (GRA), Teaching Assistantships (GTA), or research council grants that waive tuition and pay a monthly living stipend.',
      },
      {
        question: 'How long does an international PhD take to complete?',
        answer: 'Doctoral programmes in the UK, Europe, and Australia typically take 3 to 4 years, whereas PhD programmes in the United States and Canada typically take 4 to 6 years because they incorporate coursework before research candidacy.',
      },
    ],
    publicationStatus: 'published',
  },

  'tourist-visa': {
    id: 'tourist-visa',
    slug: 'tourist-visa',
    title: 'Tourist & Visitor Visa Assistance',
    heroHeadline: 'Meticulous Documentation & Itinerary Planning for Global Leisure & Family Visits',
    subtitle: 'Consular Dossier Preparation with Zero Ambiguity and Complete Veracity',
    shortDescription: 'Guidance on visitor visas, family visit invitations, and tourism dossiers for Schengen, the UK, the USA, Canada, and Australia.',
    badge: 'Travel & Visitor Advisory',
    metaTitle: 'Tourist & Visitor Visa Assistance — Visa Convention Hanumangarh',
    metaDescription: 'Complete documentation guidance for Schengen, UK, USA B1/B2, Canada, and Australia tourist visas. Detailed day-wise travel itineraries and appointment scheduling.',
    heroCtaText: 'Start Tourist Visa Assessment',
    heroCtaHref: '#enquiry',
    heroImage: '/assets/images/hero-landmarks.jpg',
    heroImageAlt: 'International travel landmarks reflected on calm water at sunset',
    assistanceIncludes: [
      {
        title: 'Consulate Requirement Audit',
        description: 'Analysing exact documentation prerequisites for specific national consulates (Schengen, UK, US, Canada, Australia).',
      },
      {
        title: 'Day-Wise Itinerary Planning',
        description: 'Creating realistic day-to-day travel schedules, hotel voucher verification, and sightseeing frameworks.',
      },
      {
        title: 'Financial Ties Verification',
        description: 'Auditing bank statements, Income Tax Returns (ITR), property valuations, and employment leave letters demonstrating ties to India.',
      },
      {
        title: 'Family & Sponsor Invitations',
        description: 'Structuring sponsorship declarations, host proof of status, and accommodation undertakings for family visits.',
      },
      {
        title: 'Portal Filing & Biometrics Booking',
        description: 'Accurate form completion on official embassy portals (CEAC, UKVI, IRCC, ImmiAccount) and VFS/TLS biometrics scheduling.',
      },
    ],
    supportedCountries: [
      { name: 'Schengen Area (29 States)', slug: 'schengen', highlight: 'Single visa granting travel across France, Germany, Italy, Switzerland, and 25 other European nations.' },
      { name: 'United States (B1/B2)', slug: 'usa', highlight: '10-year multiple-entry visitor visa for tourism, family visits, and medical consultations.' },
      { name: 'United Kingdom (Standard Visitor)', slug: 'united-kingdom', highlight: '6-month, 2-year, or 5-year multiple entry visitor visas for family and tourism.' },
      { name: 'Canada (Visitor Visa / V-1)', slug: 'canada', highlight: 'Multiple entry tourist visa often valid up to passport validity.' },
      { name: 'Australia (Subclass 600)', slug: 'australia', highlight: 'Electronic visitor visa with quick turnaround for tourism and family sponsored streams.' },
      { name: 'Dubai & Singapore', slug: 'dubai-singapore', highlight: 'Fast electronic tourist visa processing for short holidays and business trips.' },
    ],
    eligibilityAndCriteria: [
      { title: 'Genuine Visitor Intent', detail: 'Must demonstrate that the visit is temporary and you will return to India upon trip conclusion.' },
      { title: 'Strong Ties to India', detail: 'Documented employment, active business ownership, agricultural land, or primary family obligations.' },
      { title: 'Sufficient Funds', detail: 'Liquid bank balances sufficient to cover flights, lodging, and daily expenses without seeking local employment.' },
      { title: 'Clean Travel Record', detail: 'Valid passport with at least 6 months validity; disclosure of any previous visa refusals.' },
    ],
    regulatoryCompliance: {
      title: 'Consular Adjudication Standards',
      notice: 'Tourist visa decisions rest entirely in the hands of embassy visa officers.',
      points: [
        'Visa Convention does not guarantee tourist visa issuance.',
        'We never manufacture false employment records, bogus tax filings, or fake sponsorship.',
        'Applicants must disclose prior visa rejections truthfully to prevent misrepresentation bans.',
      ],
    },
    stepByStepProcess: [
      { stepNumber: 1, title: 'Category Assessment', description: 'Determine whether your trip falls under Tourism, Family Visit, or Business Conference.' },
      { stepNumber: 2, title: 'Document Verification', description: 'Collect bank statements, ITRs, leave sanction letters, and host invitation records.' },
      { stepNumber: 3, title: 'Application Dossier', description: 'Draft purpose cover letters, day-wise itineraries, and submit online visa forms.' },
      { stepNumber: 4, title: 'Biometrics & Interview', description: 'Attend VFS biometrics centre or US consulate interview with organised original file.' },
      { stepNumber: 5, title: 'Passport Return & Travel', description: 'Receive passport with visa vignette and complete travel insurance setup.' },
    ],
    whyConsultUs: [
      { title: 'Document Discrepancy Elimination', description: 'We thoroughly review bank statements and leave letters to prevent common clerical rejections.' },
      { title: 'Customised Cover Letters', description: 'Every dossier includes an articulate, factual travel statement explaining your purpose.' },
    ],
    conditionsAndDisclaimers: [
      'Tourist visas strictly prohibit local employment or public fund usage in host countries.',
      'Consular fees paid to embassies or VFS are non-refundable regardless of outcome.',
    ],
    faqs: [
      {
        question: 'What is the most common reason for tourist visa refusals?',
        answer: 'The primary reason is failure to demonstrate sufficient economic and social ties to India (under Section 214(b) for the US, or standard genuine visitor criteria for Schengen/Canada). Consular officers must be satisfied that you have compelling reasons to return home.',
      },
      {
        question: 'How much bank balance is recommended for a Schengen or UK tourist visa?',
        answer: 'There is no fixed statutory amount; rather, the balance must reflect your regular income pattern and comfortably cover all estimated trip expenses (typically INR 2.5 to 5 Lakhs minimum for a 2-week European holiday, supported by 6 months of active bank statements and ITRs).',
      },
    ],
    publicationStatus: 'published',
  },

  'work-visa': {
    id: 'work-visa',
    slug: 'work-visa',
    title: 'Work Visa & Permit Guidance',
    heroHeadline: 'Administrative Documentation & Compliance for Sponsored Foreign Employment',
    subtitle: 'Regulatory Guidance for Candidates Holding Valid Foreign Job Offers or Points Eligibility',
    shortDescription: 'Guidance on work permit paperwork, points-based immigration eligibility, and regulatory compliance for candidates holding confirmed foreign job offers or skilled qualifications.',
    badge: 'Work Permit Compliance',
    metaTitle: 'Work Visa & Permit Guidance — Visa Convention Hanumangarh',
    metaDescription: 'Regulatory documentation assistance for UK Skilled Worker, Canada Work Permits, Australia TSS, and European Blue Cards. Strict compliance: document filing only.',
    heroCtaText: 'Verify Work Permit Eligibility',
    heroCtaHref: '#enquiry',
    heroImage: '/assets/images/services/service-work-visa.jpg',
    heroImageAlt: 'Skilled engineering professionals working in a modern technical workshop',
    assistanceIncludes: [
      {
        title: 'Sponsorship Review & Compliance',
        description: 'Auditing foreign employer sponsorship credentials (e.g. UK Certificate of Sponsorship, Canadian LMIA, Australian SBS).',
      },
      {
        title: 'Educational Credential Assessment (ECA)',
        description: 'Guiding academic credential evaluations through official bodies like WES (Canada), ACS (Australia), or ECCTIS (UK).',
      },
      {
        title: 'Work Permit Application Dossier',
        description: 'Preparing online government petitions, police clearance certificates (PCC), and panel physician medical examinations.',
      },
      {
        title: 'Dependent & Family Reunification',
        description: 'Filing accompanying spouse open work permits and dependent children visas.',
      },
    ],
    supportedCountries: [
      { name: 'United Kingdom', slug: 'united-kingdom', highlight: 'Skilled Worker Visa (with valid Certificate of Sponsorship from licensed UK employer).' },
      { name: 'Canada', slug: 'canada', highlight: 'Employer-Specific Work Permits (LMIA-backed) and Post-Graduation Work Permits (PGWP).' },
      { name: 'Australia', slug: 'australia', highlight: 'Temporary Skill Shortage (Subclass 482) and Employer Nomination Scheme (Subclass 186).' },
      { name: 'Germany & EU', slug: 'germany', highlight: 'EU Blue Card for highly qualified professionals and the German Opportunity Card (Chancenkarte).' },
    ],
    eligibilityAndCriteria: [
      { title: 'Confirmed Foreign Job Offer', detail: 'A genuine, written job offer or sponsorship from an authorised employer in the destination country.' },
      { title: 'Relevant Experience & Degrees', detail: 'Documented work history matching the occupational skill classification code (NOC/SOC/ANZSCO).' },
      { title: 'Language Competence', detail: 'Meeting the mandatory language benchmark specified by the national work permit stream (IELTS General / PTE).' },
      { title: 'Police Clearance (PCC)', detail: 'Clean criminal record check issued by the Regional Passport Office (RPO).' },
    ],
    regulatoryCompliance: {
      title: 'MANDATORY STATUTORY RECRUITMENT DISCLOSURE',
      notice: 'Visa Convention provides administrative visa documentation assistance ONLY.',
      points: [
        'Visa Convention is NOT an overseas recruitment agency and does NOT arrange, broker, or sell foreign jobs.',
        'We do not accept placement fees for employment offers.',
        'Clients must already possess an authorised job offer, eligible employer sponsorship, or qualify independently for points-tested skilled immigration.',
      ],
    },
    stepByStepProcess: [
      { stepNumber: 1, title: 'Offer Letter Verification', description: 'Review employer sponsorship licence, job classification code, and prevailing wage thresholds.' },
      { stepNumber: 2, title: 'Credentials & PCC', description: 'Complete official educational credential assessments and obtain police clearances.' },
      { stepNumber: 3, title: 'Dossier Submission', description: 'File official work permit petition with the destination immigration department.' },
      { stepNumber: 4, title: 'Biometrics & Processing', description: 'Attend visa appointment and track application through official government queues.' },
    ],
    whyConsultUs: [
      { title: 'Regulatory Precision', description: 'Ensuring your job duties match official immigration occupational classification codes.' },
      { title: 'Zero Misleading Promises', description: 'We strictly protect clients from fraudulent job offers and bogus work visa schemes.' },
    ],
    conditionsAndDisclaimers: [
      'Employers must hold active sponsorship licences with the respective government departments.',
      'Visa Convention rejects fraudulent job offer letters and bogus LMIA documents.',
    ],
    faqs: [
      {
        question: 'Does Visa Convention arrange jobs or placements in foreign countries?',
        answer: 'No. Visa Convention is an education and visa documentation advisory, not a foreign manpower recruitment agency. We assist professionals who already hold genuine employer sponsorships or qualify independently for points-tested immigration streams.',
      },
      {
        question: 'What is an LMIA in Canada?',
        answer: 'A Labour Market Impact Assessment (LMIA) is a document that an employer in Canada may need to obtain before hiring a foreign worker, demonstrating that no Canadian citizen or permanent resident was available to fill the position.',
      },
    ],
    publicationStatus: 'published',
  },

  'flight-booking': {
    id: 'flight-booking',
    slug: 'flight-booking',
    title: 'Air Ticket & Flight Reservation Assistance',
    heroHeadline: 'Student Baggage Assistance & Genuine Airline Itinerary Holds',
    subtitle: 'Airline Reservation Coordination Without Fabricated Bookings',
    shortDescription: 'International flight reservation and ticketing assistance covering student baggage allowances, itinerary holds, and transit route planning.',
    badge: 'Aviation & Travel Coordination',
    metaTitle: 'Flight Reservation & Student Baggage Assistance — Visa Convention',
    metaDescription: 'Legitimate international flight booking assistance for students and travellers. Student baggage allowances and genuine temporary itinerary holds.',
    heroCtaText: 'Enquire for Flight Itineraries',
    heroCtaHref: '#enquiry',
    heroImage: '/assets/images/flight-hero-aviation.jpg',
    heroImageAlt: 'Commercial passenger airplane wing above sunset clouds seen from cabin window',
    assistanceIncludes: [
      {
        title: 'Student Baggage Optimisation',
        description: 'Checking student airfare categories that may include 40kg to 46kg (2 pieces of 23kg) checked baggage allowance on participating carriers.',
      },
      {
        title: 'Temporary Airline Itinerary Holds',
        description: 'Arranging legitimate, time-limited airline reservation holds suitable for visa application planning without purchasing non-refundable tickets upfront.',
      },
      {
        title: 'Optimal Layover & Transit Routing',
        description: 'Routing flights through airports that avoid unnecessary transit-visa complications or overnight terminal transfers.',
      },
      {
        title: 'Date Rescheduling & Cancellation Care',
        description: 'Coordinating airline schedule changes and ticket modifications in line with carrier fare rules.',
      },
    ],
    supportedCountries: [
      { name: 'Transatlantic Routes (Canada & USA)', slug: 'transatlantic', highlight: 'Direct and 1-stop flights via Europe or the Middle East with generous student allowances.' },
      { name: 'UK & European Routes', slug: 'europe-flights', highlight: 'Non-stop and convenient connections to London, Manchester, Frankfurt, and Dublin.' },
      { name: 'Oceania (Australia & NZ)', slug: 'oceania-flights', highlight: 'Smooth transit routes through Southeast Asian aviation hubs.' },
      { name: 'Central Asia & CIS (MBBS Routes)', slug: 'central-asia', highlight: 'Specialised student group departures to Tashkent, Almaty, Bishkek, and Russia.' },
    ],
    eligibilityAndCriteria: [
      { title: 'Passport Bio Page', detail: 'Clear, legible copy of valid passport with at least 6 months validity.' },
      { title: 'Approved Visa', detail: 'Copy of valid student, visitor, or work visa vignette (required for confirmed e-ticket issuance).' },
      { title: 'Student ID / Offer Letter', detail: 'Required by airlines to validate student discount fares and extra baggage waivers.' },
    ],
    regulatoryCompliance: {
      title: 'STRICT TRAVEL DOCUMENT INTEGRITY',
      notice: 'All reservations are issued through standard airline reservation systems and carrier ticketing channels.',
      points: [
        'Visa Convention strictly refuses to create or distribute fake flight tickets or fabricated PNR numbers.',
        'Itineraries provided for visa applications are time-limited airline hold reservations.',
        'Ticket cancellation and date change fees are governed strictly by airline fare rules.',
      ],
    },
    stepByStepProcess: [
      { stepNumber: 1, title: 'Route & Date Enquiry', description: 'Share your intended travel dates, origin, destination, and baggage requirements.' },
      { stepNumber: 2, title: 'Fare Comparison', description: 'Compare direct vs. connecting flights across international carriers.' },
      { stepNumber: 3, title: 'Reservation / Ticketing', description: 'Hold a temporary itinerary for application planning or arrange confirmed ticketing once your visa is issued.' },
      { stepNumber: 4, title: 'Pre-Travel Checklist', description: 'Receive terminal briefing, web check-in guidelines, and meal selections.' },
    ],
    whyConsultUs: [
      { title: 'Student Baggage Guidance', description: 'We help departing scholars compare airline fare rules and baggage allowances before booking.' },
      { title: 'Legitimate Airline Hold Itineraries', description: 'Genuine, carrier-generated temporary itinerary holds without fabricated PNR strings (validity depends on fare rules).' },
    ],
    conditionsAndDisclaimers: [
      'Airline flight schedules and baggage rules are subject to change by respective carriers.',
      'Confirmed airline tickets are subject to airline-specific cancellation policies.',
    ],
    faqs: [
      {
        question: 'What is the difference between Temporary Reservation Holds (Dummy Tickets) and Fake PNRs?',
        answer: 'Visa Convention strictly refuses to generate fake tickets or fabricated PNRs, which lead to visa refusals. Through our Dummy Tickets assistance, we help arrange genuine, temporary itinerary reservations for visa documentation, while our Confirmed Tickets service handles airline-issued bookings with paid e-ticket numbers.',
      },
      {
        question: 'How do students get extra luggage allowance on international flights?',
        answer: 'Major international carriers offer special student fares that increase standard baggage allowances from 23kg to 40kg–46kg (two checked bags of 23kg each). We book directly under these student fare codes using your university offer letter and student visa.',
      },
    ],
    publicationStatus: 'published',
  },

  'additional-services': {
    id: 'additional-services',
    slug: 'additional-services',
    title: 'Additional Documentation & Administrative Services',
    heroHeadline: 'Administrative Documentation & Consular File Assistance',
    subtitle: 'Passport Applications, Document Attestation, PCC, Translations & Auxiliary Support',
    shortDescription: 'Structured documentation assistance for international travel and study files, including passport application coordination, MEA apostille, police clearance certificates (PCC), certified translations, and administrative financial filing support.',
    badge: 'Documentation Services',
    metaTitle: 'Additional Services — Passport, Apostille, PCC & Translations | Visa Convention',
    metaDescription: 'Administrative documentation assistance in Hanumangarh: passport filing, MEA apostille, PCC support, certified translations, and ITR financial guidance.',
    heroCtaText: 'Request Documentation Assistance',
    heroCtaHref: '#enquiry',
    heroImage: '',
    heroImageAlt: 'Visa Convention Additional Documentation & Visa Services Guide',
    assistanceIncludes: [
      {
        id: 'passport-assistance',
        title: 'Passport Application Assistance',
        description: 'Complete assistance for fresh passport applications, renewals, tatkaal filings, appointment booking at Passport Seva Kendra (PSK/POPSK), and document readiness.',
      },
      {
        id: 'itr-filing',
        title: 'ITR Filing Assistance',
        description: 'Assisting applicants with documentation of income tax returns, net worth statements, and asset records required for consular financial proof.',
      },
      {
        id: 'company-registration',
        title: 'Company Registration Assistance',
        description: 'Compiling incorporation records, GST filings, and business documentation for corporate travellers and international trade visitors.',
      },
      {
        id: 'pcc-assistance',
        title: 'Police Clearance Certificate (PCC)',
        description: 'Application filing, PSK appointment scheduling, and document checklist review for international travel and immigration PCC dossiers.',
      },
      {
        id: 'document-apostille',
        title: 'Document Apostille',
        description: 'Guidance and administrative facilitation for Ministry of External Affairs (MEA) apostille, state education department verifications, and embassy legalisations.',
      },
      {
        id: 'document-translation',
        title: 'Document Translation',
        description: 'Facilitating certified translation of academic records, civil certificates, and affidavits required by foreign embassies and universities.',
      },
    ],
    supportedCountries: [
      { name: 'Global Coverage', slug: 'global', highlight: 'Facilitation across all destination countries and Indian consular jurisdictions.' },
    ],
    eligibilityAndCriteria: [
      { title: 'Original Proof Documents', detail: 'Valid Aadhaar, educational certificates, or PAN cards as required by respective government authorities.' },
      { title: 'Government Portal Compliance', detail: 'Filing through official government platforms (Passport Seva, MEA e-Sanad, State Attestation portals).' },
    ],
    regulatoryCompliance: {
      title: 'Administrative Advisory Disclosure',
      notice: 'Visa Convention provides administrative document compilation and procedural filing support. We are an independent consultancy and not a government issuing office.',
      points: [
        'Passport and PCC issuance decisions are the sole sovereign prerogative of the Ministry of External Affairs and police authorities.',
        'Apostilles and authentications are formally executed through authorised government channels.',
      ],
    },
    stepByStepProcess: [
      { stepNumber: 1, title: 'Document Audit', description: 'Review existing identification, civil records, or academic certificates against official requirements.' },
      { stepNumber: 2, title: 'Portal Filing & Slot Booking', description: 'Complete online application forms and book appointments at the appropriate Passport Seva or attestation centre.' },
      { stepNumber: 3, title: 'Submission & Follow-Up', description: 'Guide applicant through centre visit protocol, physical document submission, and tracking.' },
    ],
    whyConsultUs: [
      { title: 'Error-Free Filing', description: 'Avoid common clerical rejections and appointment rescheduling delays with meticulous pre-submission checks in Hanumangarh.' },
    ],
    conditionsAndDisclaimers: [
      'Document processing timelines and verifications depend entirely on respective government departments and consular authorities.',
    ],
    faqs: [
      {
        question: 'What is the difference between MEA Apostille and Embassy Attestation?',
        answer: 'An Apostille is an international certificate recognised by Hague Apostille Convention member countries (such as Germany, the UK, and Italy). Non-Hague nations require bilateral Embassy Legalisation following state and MEA attestation.',
      },
      {
        question: 'Can Visa Convention issue passports or Police Clearance Certificates?',
        answer: 'No. Passports and PCCs are issued exclusively by the Ministry of External Affairs and Government of India police authorities. Visa Convention provides professional administrative file preparation, online application submission, and appointment booking assistance.',
      },
    ],
    publicationStatus: 'published',
  },
};

export function getDetailedService(slug: string): DetailedService | undefined {
  return detailedServicesData[slug];
}
