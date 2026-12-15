import type { University, StudyLevel, UniversityRelationship, PublicationStatus } from '../types';
import rawDataset from '../../client-content/universities/universities.json';
import {
  DEFAULT_INSTITUTION_TYPE,
  isBoilerplateDescription,
  normalizeInstitutionType,
} from '../utils/university-index-shared';

export const COUNTRY_UNI_PAGE_SIZE = 12;

interface RawUniversityRecord {
  id: string;
  name: string;
  slug: string;
  countryId: string;
  countrySlug: string;
  countryName: string;
  city?: string;
  officialWebsite?: string;
  institutionType?: string;
  studyLevels?: string[];
  subjectAreas?: string[];
  courses?: string[];
  admissionInformation?: string;
  tuitionInformation?: string;
  scholarshipInformation?: string;
  featured?: boolean;
  relationshipStatus?: string;
  logoAsset?: string;
  coverImage?: string;
  sourceLinks?: any[];
  lastReviewed?: string;
  publicationStatus?: string;
  hasDetailedProfile?: boolean;
  aliases?: string[];
  successorId?: string;
  successorSlug?: string;
  statusReason?: string;
  statusSource?: string;
  worldRanking?: string;
  averageTuition?: string;
  description?: string;
  popularDisciplines?: string[];
  campusLocations?: string[];
}

function normalizeUniversity(raw: RawUniversityRecord): University {
  const studyLevels = (Array.isArray(raw.studyLevels) ? raw.studyLevels : []) as StudyLevel[];
  const subjectAreas = Array.isArray(raw.subjectAreas)
    ? raw.subjectAreas
    : (raw.popularDisciplines || []);
  const relationshipStatus: UniversityRelationship = 'listed_for_guidance';
  const publicationStatus: PublicationStatus =
    raw.publicationStatus === 'draft' || raw.publicationStatus === 'archived' || raw.publicationStatus === 'hold'
      ? raw.publicationStatus
      : 'published';

  return {
    id: raw.id,
    name: raw.name,
    slug: raw.slug,
    countryId: raw.countryId,
    countrySlug: raw.countrySlug,
    countryName: raw.countryName,
    city: raw.city && raw.city !== 'Campus Location Provided on Request' ? raw.city : '',
    officialWebsite: raw.officialWebsite || undefined,
    institutionType: normalizeInstitutionType(raw.institutionType) || DEFAULT_INSTITUTION_TYPE,
    studyLevels,
    subjectAreas,
    courses: Array.isArray(raw.courses) ? raw.courses : [],
    admissionInformation: raw.admissionInformation || '',
    tuitionInformation: raw.tuitionInformation || raw.averageTuition || '',
    scholarshipInformation: raw.scholarshipInformation || undefined,
    featured: Boolean(raw.featured),
    relationshipStatus,
    logoAsset: raw.logoAsset || undefined,
    coverImage: raw.coverImage || undefined,
    sourceLinks: Array.isArray(raw.sourceLinks) ? raw.sourceLinks : [],
    lastReviewed: raw.lastReviewed || '',
    publicationStatus,
    hasDetailedProfile: Boolean(raw.hasDetailedProfile),
    ...(Array.isArray(raw.aliases) && raw.aliases.length ? { aliases: raw.aliases } : {}),
    ...(raw.successorId ? { successorId: raw.successorId } : {}),
    ...(raw.successorSlug ? { successorSlug: raw.successorSlug } : {}),
    worldRanking: raw.worldRanking || undefined,
    averageTuition: raw.averageTuition && raw.averageTuition !== 'Varies by programme' ? raw.averageTuition : '',
    description: !isBoilerplateDescription(raw.description)
      ? (raw.description as string)
      : '',
    popularDisciplines: subjectAreas,
    campusLocations: raw.campusLocations || (raw.city ? [raw.city] : []),
  };
}

export const universitiesData: University[] = ((rawDataset as any).universities || []).map(normalizeUniversity);

/**
 * Returns all published institutions from the directory dataset.
 */
export function getAllUniversities(): University[] {
  return universitiesData.filter(u => u.publicationStatus === 'published');
}

/**
 * Returns only institutions with curated, rich profile pages.
 * Used for static page generation in /universities/[university]/
 * to strictly prevent low-value / thin-content pages.
 */
export function getDetailedProfileUniversities(): University[] {
  return universitiesData.filter(u => u.hasDetailedProfile === true && u.publicationStatus === 'published');
}

/**
 * Find university by slug.
 */
export function getUniversityBySlug(slug: string): University | undefined {
  const normalized = slug.trim().toLowerCase();
  return universitiesData.find(u => u.slug.toLowerCase() === normalized);
}

/**
 * Retrieve universities by country ID.
 */
export function getUniversitiesByCountryId(countryId: string): University[] {
  return universitiesData.filter(u => u.countryId === countryId && u.publicationStatus === 'published');
}

/**
 * Retrieve universities by country slug.
 */
export function getUniversitiesByCountrySlug(countrySlug: string): University[] {
  const normalized = countrySlug.trim().toLowerCase();
  return universitiesData.filter(u => u.countrySlug.toLowerCase() === normalized && u.publicationStatus === 'published');
}

/**
 * Retrieve featured universities for homepage and highlight strips.
 */
export function getFeaturedUniversities(): University[] {
  return universitiesData.filter(u => u.featured && u.publicationStatus === 'published');
}

/**
 * Retrieve distinct countries present in the universities dataset with counts.
 */
export function getDistinctCountries(): { id: string; slug: string; name: string; count: number }[] {
  const map = new Map<string, { id: string; slug: string; name: string; count: number }>();
  
  for (const u of universitiesData) {
    if (u.publicationStatus !== 'published') continue;
    const existing = map.get(u.countrySlug);
    if (existing) {
      existing.count++;
    } else {
      map.set(u.countrySlug, {
        id: u.countryId,
        slug: u.countrySlug,
        name: u.countryName,
        count: 1,
      });
    }
  }

  return Array.from(map.values()).sort((a, b) => a.name.localeCompare(b.name));
}
