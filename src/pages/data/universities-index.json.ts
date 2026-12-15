import type { APIRoute } from 'astro';
import { getAllUniversities } from '../../data/universities';
import {
  DEFAULT_CITY,
  DEFAULT_INSTITUTION_TYPE,
  isBoilerplateDescription,
  normalizeInstitutionType,
  type RawCompactUni,
} from '../../utils/university-index-shared';

export const GET: APIRoute = async () => {
  const universities = getAllUniversities();

  const compactRecords: RawCompactUni[] = universities.map((uni) => {
    const record: RawCompactUni = {
      n: uni.name,
      s: uni.slug,
      cs: uni.countrySlug,
    };

    if (
      uni.city &&
      uni.city !== DEFAULT_CITY &&
      uni.city !== 'Various Cities' &&
      uni.city !== uni.countryName
    ) {
      record.ct = uni.city;
    }
    const cleanType = normalizeInstitutionType(uni.institutionType);
    if (cleanType !== DEFAULT_INSTITUTION_TYPE) {
      record.it = cleanType;
    }
    if (uni.description && !isBoilerplateDescription(uni.description)) {
      record.ds = uni.description;
    }
    if (uni.officialWebsite) {
      record.ws = uni.officialWebsite;
    }
    if (uni.hasDetailedProfile) {
      record.hd = 1;
    }
    if (Array.isArray(uni.aliases) && uni.aliases.length > 0) {
      record.al = uni.aliases;
    }
    if (Array.isArray(uni.campusLocations) && uni.campusLocations.length > 1) {
      record.cl = uni.campusLocations;
    }

    return record;
  });

  return new Response(JSON.stringify(compactRecords), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400',
    },
  });
};
