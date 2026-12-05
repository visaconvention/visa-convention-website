import type { APIRoute } from 'astro';
import { getAllUniversities } from '../../data/universities';
import {
  DEFAULT_CITY,
  DEFAULT_INSTITUTION_TYPE,
  DEFAULT_STUDY_LEVELS,
  DEFAULT_SUBJECTS,
  isBoilerplateDescription,
  normalizeInstitutionType,
  sameStringArray,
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

    if (!sameStringArray(uni.studyLevels, DEFAULT_STUDY_LEVELS)) {
      record.lv = uni.studyLevels;
    }
    if (!sameStringArray(uni.subjectAreas, DEFAULT_SUBJECTS)) {
      record.sb = uni.subjectAreas;
    }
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
    if (uni.averageTuition && uni.averageTuition !== 'Varies by programme') {
      record.tu = uni.averageTuition;
    }
    if (uni.worldRanking) {
      record.rk = uni.worldRanking;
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
