import type { APIRoute } from 'astro';
import { getAllUniversities } from '../../data/universities';
import { getCountryBySlug } from '../../data/countries';

export const GET: APIRoute = async () => {
  const universities = getAllUniversities();

  const compactRecords = universities.map((uni) => {
    const country = getCountryBySlug(uni.countrySlug);
    const continent = (country?.continent || '').toLowerCase();
    const defaultDesc = `Accredited institution in ${uni.countryName} eligible for student visa application guidance through Visa Convention.`;
    const defaultType = 'Accredited Higher Education Institution';

    const record: Record<string, unknown> = {
      n: uni.name,
      s: uni.slug,
      cs: uni.countrySlug,
      cn: uni.countryName,
      co: continent,
      lv: uni.studyLevels,
      sb: uni.subjectAreas,
    };

    if (uni.city && uni.city !== 'Campus Location Provided on Request') {
      record.ct = uni.city;
    }
    if (uni.institutionType && uni.institutionType !== defaultType) {
      record.it = uni.institutionType;
    }
    if (uni.averageTuition && uni.averageTuition !== 'Varies by program') {
      record.tu = uni.averageTuition;
    }
    if (uni.worldRanking) {
      record.rk = uni.worldRanking;
    }
    if (uni.description && uni.description !== defaultDesc) {
      record.ds = uni.description;
    }
    if (uni.officialWebsite) {
      record.ws = uni.officialWebsite;
    }
    if (uni.hasDetailedProfile) {
      record.hd = 1;
    }

    return record;
  });

  return new Response(JSON.stringify(compactRecords), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
};
