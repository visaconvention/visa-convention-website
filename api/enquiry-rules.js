/**
 * Visa Convention — Single Authoritative Service & Destination Compatibility Rules
 * Shared by both frontend EnquiryForm.astro and Vercel Serverless Function api/enquiry.js.
 */

export const SERVICE_IDS = [
  'study-visa',
  'mbbs',
  'phd',
  'tourist-visa',
  'work-visa',
  'flight-booking',
  'additional-services',
  'business-partnership',
];

export const SERVICE_LABELS = {
  'study-visa': 'Study Visa',
  'mbbs': 'MBBS Abroad',
  'phd': 'PhD Abroad',
  'tourist-visa': 'Tourist / Visitor Visa',
  'work-visa': 'Work Visa Documentation',
  'flight-booking': 'Air Ticket / Flight Reservation',
  'additional-services': 'Additional Services',
  'business-partnership': 'Business & Institutional Enquiry (B2B)',
};

export const SERVICE_HEADINGS = {
  'study-visa': 'Study Visa Enquiry',
  'mbbs': 'MBBS Abroad Enquiry',
  'phd': 'PhD Abroad Enquiry',
  'tourist-visa': 'Tourist Visa Enquiry',
  'work-visa': 'Work Visa Documentation Enquiry',
  'flight-booking': 'Flight Assistance Enquiry',
  'additional-services': 'Additional Services Enquiry',
  'business-partnership': 'Business & Institutional Enquiry',
};

export const TOURIST_COUNTRIES = [
  {
    "slug": "afghanistan",
    "name": "Afghanistan"
  },
  {
    "slug": "albania",
    "name": "Albania"
  },
  {
    "slug": "andorra",
    "name": "Andorra"
  },
  {
    "slug": "argentina",
    "name": "Argentina"
  },
  {
    "slug": "armenia",
    "name": "Armenia"
  },
  {
    "slug": "australia",
    "name": "Australia"
  },
  {
    "slug": "austria",
    "name": "Austria"
  },
  {
    "slug": "azerbaijan",
    "name": "Azerbaijan"
  },
  {
    "slug": "bahrain",
    "name": "Bahrain"
  },
  {
    "slug": "bangladesh",
    "name": "Bangladesh"
  },
  {
    "slug": "belarus",
    "name": "Belarus"
  },
  {
    "slug": "belgium",
    "name": "Belgium"
  },
  {
    "slug": "bhutan",
    "name": "Bhutan"
  },
  {
    "slug": "bosnia-and-herzegovina",
    "name": "Bosnia and Herzegovina"
  },
  {
    "slug": "brazil",
    "name": "Brazil"
  },
  {
    "slug": "brunei",
    "name": "Brunei"
  },
  {
    "slug": "bulgaria",
    "name": "Bulgaria"
  },
  {
    "slug": "cambodia",
    "name": "Cambodia"
  },
  {
    "slug": "canada",
    "name": "Canada"
  },
  {
    "slug": "china",
    "name": "China"
  },
  {
    "slug": "colombia",
    "name": "Colombia"
  },
  {
    "slug": "croatia",
    "name": "Croatia"
  },
  {
    "slug": "cyprus",
    "name": "Cyprus"
  },
  {
    "slug": "czech-republic",
    "name": "Czech Republic"
  },
  {
    "slug": "denmark",
    "name": "Denmark"
  },
  {
    "slug": "estonia",
    "name": "Estonia"
  },
  {
    "slug": "finland",
    "name": "Finland"
  },
  {
    "slug": "france",
    "name": "France"
  },
  {
    "slug": "georgia",
    "name": "Georgia"
  },
  {
    "slug": "germany",
    "name": "Germany"
  },
  {
    "slug": "greece",
    "name": "Greece"
  },
  {
    "slug": "hungary",
    "name": "Hungary"
  },
  {
    "slug": "iceland",
    "name": "Iceland"
  },
  {
    "slug": "indonesia",
    "name": "Indonesia"
  },
  {
    "slug": "iran",
    "name": "Iran"
  },
  {
    "slug": "iraq",
    "name": "Iraq"
  },
  {
    "slug": "ireland",
    "name": "Ireland"
  },
  {
    "slug": "israel",
    "name": "Israel"
  },
  {
    "slug": "italy",
    "name": "Italy"
  },
  {
    "slug": "japan",
    "name": "Japan"
  },
  {
    "slug": "jordan",
    "name": "Jordan"
  },
  {
    "slug": "kazakhstan",
    "name": "Kazakhstan"
  },
  {
    "slug": "kuwait",
    "name": "Kuwait"
  },
  {
    "slug": "kyrgyzstan",
    "name": "Kyrgyzstan"
  },
  {
    "slug": "laos",
    "name": "Laos"
  },
  {
    "slug": "latvia",
    "name": "Latvia"
  },
  {
    "slug": "liechtenstein",
    "name": "Liechtenstein"
  },
  {
    "slug": "lithuania",
    "name": "Lithuania"
  },
  {
    "slug": "luxembourg",
    "name": "Luxembourg"
  },
  {
    "slug": "malaysia",
    "name": "Malaysia"
  },
  {
    "slug": "maldives",
    "name": "Maldives"
  },
  {
    "slug": "malta",
    "name": "Malta"
  },
  {
    "slug": "mexico",
    "name": "Mexico"
  },
  {
    "slug": "moldova",
    "name": "Moldova"
  },
  {
    "slug": "monaco",
    "name": "Monaco"
  },
  {
    "slug": "mongolia",
    "name": "Mongolia"
  },
  {
    "slug": "montenegro",
    "name": "Montenegro"
  },
  {
    "slug": "myanmar",
    "name": "Myanmar"
  },
  {
    "slug": "nepal",
    "name": "Nepal"
  },
  {
    "slug": "netherlands",
    "name": "Netherlands"
  },
  {
    "slug": "new-zealand",
    "name": "New Zealand"
  },
  {
    "slug": "north-korea",
    "name": "North Korea"
  },
  {
    "slug": "north-macedonia",
    "name": "North Macedonia"
  },
  {
    "slug": "norway",
    "name": "Norway"
  },
  {
    "slug": "oman",
    "name": "Oman"
  },
  {
    "slug": "peru",
    "name": "Peru"
  },
  {
    "slug": "philippines",
    "name": "Philippines"
  },
  {
    "slug": "poland",
    "name": "Poland"
  },
  {
    "slug": "portugal",
    "name": "Portugal"
  },
  {
    "slug": "qatar",
    "name": "Qatar"
  },
  {
    "slug": "romania",
    "name": "Romania"
  },
  {
    "slug": "russia",
    "name": "Russia"
  },
  {
    "slug": "san-marino",
    "name": "San Marino"
  },
  {
    "slug": "saudi-arabia",
    "name": "Saudi Arabia"
  },
  {
    "slug": "serbia",
    "name": "Serbia"
  },
  {
    "slug": "singapore",
    "name": "Singapore"
  },
  {
    "slug": "slovakia",
    "name": "Slovakia"
  },
  {
    "slug": "slovenia",
    "name": "Slovenia"
  },
  {
    "slug": "south-korea",
    "name": "South Korea"
  },
  {
    "slug": "spain",
    "name": "Spain"
  },
  {
    "slug": "sri-lanka",
    "name": "Sri Lanka"
  },
  {
    "slug": "sweden",
    "name": "Sweden"
  },
  {
    "slug": "switzerland",
    "name": "Switzerland"
  },
  {
    "slug": "syria",
    "name": "Syria"
  },
  {
    "slug": "tajikistan",
    "name": "Tajikistan"
  },
  {
    "slug": "thailand",
    "name": "Thailand"
  },
  {
    "slug": "turkey",
    "name": "Turkey"
  },
  {
    "slug": "turkmenistan",
    "name": "Turkmenistan"
  },
  {
    "slug": "ukraine",
    "name": "Ukraine"
  },
  {
    "slug": "uae",
    "name": "United Arab Emirates"
  },
  {
    "slug": "united-kingdom",
    "name": "United Kingdom"
  },
  {
    "slug": "usa",
    "name": "United States"
  },
  {
    "slug": "uzbekistan",
    "name": "Uzbekistan"
  },
  {
    "slug": "vatican-city",
    "name": "Vatican City"
  },
  {
    "slug": "vietnam",
    "name": "Vietnam"
  },
  {
    "slug": "yemen",
    "name": "Yemen"
  }
];

export const WORK_COUNTRIES = [
  {
    "slug": "bahrain",
    "name": "Bahrain"
  },
  {
    "slug": "greece",
    "name": "Greece"
  },
  {
    "slug": "israel",
    "name": "Israel"
  },
  {
    "slug": "kuwait",
    "name": "Kuwait"
  },
  {
    "slug": "latvia",
    "name": "Latvia"
  },
  {
    "slug": "oman",
    "name": "Oman"
  },
  {
    "slug": "poland",
    "name": "Poland"
  },
  {
    "slug": "portugal",
    "name": "Portugal"
  },
  {
    "slug": "romania",
    "name": "Romania"
  },
  {
    "slug": "saudi-arabia",
    "name": "Saudi Arabia"
  },
  {
    "slug": "slovakia",
    "name": "Slovakia"
  },
  {
    "slug": "slovenia",
    "name": "Slovenia"
  },
  {
    "slug": "uae",
    "name": "United Arab Emirates"
  },
  {
    "slug": "uzbekistan",
    "name": "Uzbekistan"
  }
];

export const STUDY_COUNTRIES = [
  {
    "slug": "australia",
    "name": "Australia"
  },
  {
    "slug": "austria",
    "name": "Austria"
  },
  {
    "slug": "azerbaijan",
    "name": "Azerbaijan"
  },
  {
    "slug": "belgium",
    "name": "Belgium"
  },
  {
    "slug": "canada",
    "name": "Canada"
  },
  {
    "slug": "croatia",
    "name": "Croatia"
  },
  {
    "slug": "cyprus",
    "name": "Cyprus"
  },
  {
    "slug": "czech-republic",
    "name": "Czech Republic"
  },
  {
    "slug": "denmark",
    "name": "Denmark"
  },
  {
    "slug": "finland",
    "name": "Finland"
  },
  {
    "slug": "france",
    "name": "France"
  },
  {
    "slug": "georgia",
    "name": "Georgia"
  },
  {
    "slug": "germany",
    "name": "Germany"
  },
  {
    "slug": "greece",
    "name": "Greece"
  },
  {
    "slug": "hungary",
    "name": "Hungary"
  },
  {
    "slug": "ireland",
    "name": "Ireland"
  },
  {
    "slug": "italy",
    "name": "Italy"
  },
  {
    "slug": "japan",
    "name": "Japan"
  },
  {
    "slug": "kazakhstan",
    "name": "Kazakhstan"
  },
  {
    "slug": "kyrgyzstan",
    "name": "Kyrgyzstan"
  },
  {
    "slug": "latvia",
    "name": "Latvia"
  },
  {
    "slug": "lithuania",
    "name": "Lithuania"
  },
  {
    "slug": "malta",
    "name": "Malta"
  },
  {
    "slug": "mauritius",
    "name": "Mauritius"
  },
  {
    "slug": "moldova",
    "name": "Moldova"
  },
  {
    "slug": "netherlands",
    "name": "Netherlands"
  },
  {
    "slug": "new-zealand",
    "name": "New Zealand"
  },
  {
    "slug": "poland",
    "name": "Poland"
  },
  {
    "slug": "portugal",
    "name": "Portugal"
  },
  {
    "slug": "romania",
    "name": "Romania"
  },
  {
    "slug": "russia",
    "name": "Russia"
  },
  {
    "slug": "singapore",
    "name": "Singapore"
  },
  {
    "slug": "south-korea",
    "name": "South Korea"
  },
  {
    "slug": "spain",
    "name": "Spain"
  },
  {
    "slug": "sweden",
    "name": "Sweden"
  },
  {
    "slug": "switzerland",
    "name": "Switzerland"
  },
  {
    "slug": "united-kingdom",
    "name": "United Kingdom"
  },
  {
    "slug": "usa",
    "name": "United States"
  },
  {
    "slug": "uzbekistan",
    "name": "Uzbekistan"
  }
];

export const MBBS_COUNTRIES = [
  {
    "slug": "azerbaijan",
    "name": "Azerbaijan"
  },
  {
    "slug": "georgia",
    "name": "Georgia"
  },
  {
    "slug": "kazakhstan",
    "name": "Kazakhstan"
  },
  {
    "slug": "kyrgyzstan",
    "name": "Kyrgyzstan"
  },
  {
    "slug": "latvia",
    "name": "Latvia"
  },
  {
    "slug": "lithuania",
    "name": "Lithuania"
  },
  {
    "slug": "moldova",
    "name": "Moldova"
  },
  {
    "slug": "poland",
    "name": "Poland"
  },
  {
    "slug": "portugal",
    "name": "Portugal"
  },
  {
    "slug": "russia",
    "name": "Russia"
  },
  {
    "slug": "uzbekistan",
    "name": "Uzbekistan"
  }
];

export const GENERAL_COUNTRIES = [
  {
    "slug": "afghanistan",
    "name": "Afghanistan"
  },
  {
    "slug": "albania",
    "name": "Albania"
  },
  {
    "slug": "andorra",
    "name": "Andorra"
  },
  {
    "slug": "argentina",
    "name": "Argentina"
  },
  {
    "slug": "armenia",
    "name": "Armenia"
  },
  {
    "slug": "australia",
    "name": "Australia"
  },
  {
    "slug": "austria",
    "name": "Austria"
  },
  {
    "slug": "azerbaijan",
    "name": "Azerbaijan"
  },
  {
    "slug": "bahrain",
    "name": "Bahrain"
  },
  {
    "slug": "bangladesh",
    "name": "Bangladesh"
  },
  {
    "slug": "belarus",
    "name": "Belarus"
  },
  {
    "slug": "belgium",
    "name": "Belgium"
  },
  {
    "slug": "bhutan",
    "name": "Bhutan"
  },
  {
    "slug": "bosnia-and-herzegovina",
    "name": "Bosnia and Herzegovina"
  },
  {
    "slug": "brazil",
    "name": "Brazil"
  },
  {
    "slug": "brunei",
    "name": "Brunei"
  },
  {
    "slug": "bulgaria",
    "name": "Bulgaria"
  },
  {
    "slug": "cambodia",
    "name": "Cambodia"
  },
  {
    "slug": "canada",
    "name": "Canada"
  },
  {
    "slug": "china",
    "name": "China"
  },
  {
    "slug": "colombia",
    "name": "Colombia"
  },
  {
    "slug": "croatia",
    "name": "Croatia"
  },
  {
    "slug": "cyprus",
    "name": "Cyprus"
  },
  {
    "slug": "czech-republic",
    "name": "Czech Republic"
  },
  {
    "slug": "denmark",
    "name": "Denmark"
  },
  {
    "slug": "estonia",
    "name": "Estonia"
  },
  {
    "slug": "finland",
    "name": "Finland"
  },
  {
    "slug": "france",
    "name": "France"
  },
  {
    "slug": "georgia",
    "name": "Georgia"
  },
  {
    "slug": "germany",
    "name": "Germany"
  },
  {
    "slug": "greece",
    "name": "Greece"
  },
  {
    "slug": "hungary",
    "name": "Hungary"
  },
  {
    "slug": "iceland",
    "name": "Iceland"
  },
  {
    "slug": "indonesia",
    "name": "Indonesia"
  },
  {
    "slug": "iran",
    "name": "Iran"
  },
  {
    "slug": "iraq",
    "name": "Iraq"
  },
  {
    "slug": "ireland",
    "name": "Ireland"
  },
  {
    "slug": "israel",
    "name": "Israel"
  },
  {
    "slug": "italy",
    "name": "Italy"
  },
  {
    "slug": "japan",
    "name": "Japan"
  },
  {
    "slug": "jordan",
    "name": "Jordan"
  },
  {
    "slug": "kazakhstan",
    "name": "Kazakhstan"
  },
  {
    "slug": "kuwait",
    "name": "Kuwait"
  },
  {
    "slug": "kyrgyzstan",
    "name": "Kyrgyzstan"
  },
  {
    "slug": "laos",
    "name": "Laos"
  },
  {
    "slug": "latvia",
    "name": "Latvia"
  },
  {
    "slug": "liechtenstein",
    "name": "Liechtenstein"
  },
  {
    "slug": "lithuania",
    "name": "Lithuania"
  },
  {
    "slug": "luxembourg",
    "name": "Luxembourg"
  },
  {
    "slug": "malaysia",
    "name": "Malaysia"
  },
  {
    "slug": "maldives",
    "name": "Maldives"
  },
  {
    "slug": "malta",
    "name": "Malta"
  },
  {
    "slug": "mauritius",
    "name": "Mauritius"
  },
  {
    "slug": "mexico",
    "name": "Mexico"
  },
  {
    "slug": "moldova",
    "name": "Moldova"
  },
  {
    "slug": "monaco",
    "name": "Monaco"
  },
  {
    "slug": "mongolia",
    "name": "Mongolia"
  },
  {
    "slug": "montenegro",
    "name": "Montenegro"
  },
  {
    "slug": "myanmar",
    "name": "Myanmar"
  },
  {
    "slug": "nepal",
    "name": "Nepal"
  },
  {
    "slug": "netherlands",
    "name": "Netherlands"
  },
  {
    "slug": "new-zealand",
    "name": "New Zealand"
  },
  {
    "slug": "north-korea",
    "name": "North Korea"
  },
  {
    "slug": "north-macedonia",
    "name": "North Macedonia"
  },
  {
    "slug": "norway",
    "name": "Norway"
  },
  {
    "slug": "oman",
    "name": "Oman"
  },
  {
    "slug": "peru",
    "name": "Peru"
  },
  {
    "slug": "philippines",
    "name": "Philippines"
  },
  {
    "slug": "poland",
    "name": "Poland"
  },
  {
    "slug": "portugal",
    "name": "Portugal"
  },
  {
    "slug": "qatar",
    "name": "Qatar"
  },
  {
    "slug": "romania",
    "name": "Romania"
  },
  {
    "slug": "russia",
    "name": "Russia"
  },
  {
    "slug": "san-marino",
    "name": "San Marino"
  },
  {
    "slug": "saudi-arabia",
    "name": "Saudi Arabia"
  },
  {
    "slug": "serbia",
    "name": "Serbia"
  },
  {
    "slug": "singapore",
    "name": "Singapore"
  },
  {
    "slug": "slovakia",
    "name": "Slovakia"
  },
  {
    "slug": "slovenia",
    "name": "Slovenia"
  },
  {
    "slug": "south-korea",
    "name": "South Korea"
  },
  {
    "slug": "spain",
    "name": "Spain"
  },
  {
    "slug": "sri-lanka",
    "name": "Sri Lanka"
  },
  {
    "slug": "sweden",
    "name": "Sweden"
  },
  {
    "slug": "switzerland",
    "name": "Switzerland"
  },
  {
    "slug": "syria",
    "name": "Syria"
  },
  {
    "slug": "tajikistan",
    "name": "Tajikistan"
  },
  {
    "slug": "thailand",
    "name": "Thailand"
  },
  {
    "slug": "turkey",
    "name": "Turkey"
  },
  {
    "slug": "turkmenistan",
    "name": "Turkmenistan"
  },
  {
    "slug": "ukraine",
    "name": "Ukraine"
  },
  {
    "slug": "uae",
    "name": "United Arab Emirates"
  },
  {
    "slug": "united-kingdom",
    "name": "United Kingdom"
  },
  {
    "slug": "usa",
    "name": "United States"
  },
  {
    "slug": "uzbekistan",
    "name": "Uzbekistan"
  },
  {
    "slug": "vatican-city",
    "name": "Vatican City"
  },
  {
    "slug": "vietnam",
    "name": "Vietnam"
  },
  {
    "slug": "yemen",
    "name": "Yemen"
  }
];

export const SERVICE_DESTINATIONS = {
  'study-visa': STUDY_COUNTRIES,
  'mbbs': MBBS_COUNTRIES,
  'phd': STUDY_COUNTRIES,
  'tourist-visa': TOURIST_COUNTRIES,
  'work-visa': WORK_COUNTRIES,
  'flight-booking': GENERAL_COUNTRIES,
  'additional-services': GENERAL_COUNTRIES,
  'business-partnership': [],
};

// Map free-form minimal/flight service names submitted outside main EnquiryForm
export const MINIMAL_ALLOWED_SERVICES = new Set([
  'Passport Application Assistance',
  'ITR Filing For VISA',
  'Company Registration For VISA',
  'Police Clearance Certificate (PCC)',
  'Document Apostille',
  'Document Translation',
  'Flight Reservations (Dummy Tickets)',
  'Confirmed Flight Tickets',
]);

export const FLIGHT_ALLOWED_SERVICES = new Set([
  'reservation-hold',
  'confirmed-ticket',
]);

export function getAllowedCountriesForService(serviceId) {
  return SERVICE_DESTINATIONS[serviceId] || [];
}

export function isCountryAllowedForService(serviceId, countrySlug) {
  if (!countrySlug || countrySlug === 'other') return true;
  if (serviceId === 'business-partnership') return false;
  const list = getAllowedCountriesForService(serviceId);
  if (!list.length) return false;
  return list.some((c) => c.slug === countrySlug);
}

export function isStudyService(serviceId) {
  return serviceId === 'study-visa' || serviceId === 'mbbs' || serviceId === 'phd';
}
