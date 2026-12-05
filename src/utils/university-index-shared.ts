export interface RawCompactUni {
  n: string;
  s: string;
  cs: string;
  lv?: string[];
  sb?: string[];
  ct?: string;
  it?: string;
  tu?: string;
  rk?: string;
  ds?: string;
  ws?: string;
  hd?: number;
}

export interface HydratedCompactUni {
  n: string;
  s: string;
  cs: string;
  cn: string;
  co: string;
  lv: string[];
  sb: string[];
  ct: string;
  it: string;
  tu?: string;
  rk?: string;
  ds: string;
  ws?: string;
  hd?: number;
}

export interface CountryIndexMeta {
  name: string;
  continent: string;
}

export const DEFAULT_STUDY_LEVELS = ['Bachelors', 'Masters'];
export const DEFAULT_SUBJECTS = ['Business', 'Science', 'Technology'];
export const DEFAULT_CITY = 'Campus Location Provided on Request';
export const DEFAULT_INSTITUTION_TYPE = 'Higher Education Institution';

const BOILERPLATE_DESC_PREFIXES = [
  'Accredited higher education institution in ',
  'Accredited institution in ',
  'University or higher education institution in ',
  'Higher education institution in ',
  'Medical university in ',
];

const BOILERPLATE_DESC_SUFFIXES = [
  'eligible for student visa application guidance through Visa Convention.',
  'for which Visa Convention provides admissions counselling, eligibility screening, and student visa advisory.',
  'independent admissions counselling and student visa application guidance.',
];

const BOILERPLATE_INST_TYPES = new Set([
  'Accredited University',
  'Accredited Higher Education Institution',
  DEFAULT_INSTITUTION_TYPE,
]);

export function sameStringArray(a: string[] | undefined, b: string[]): boolean {
  if (!Array.isArray(a) || a.length !== b.length) return false;
  for (let i = 0; i < b.length; i++) {
    if (a[i] !== b[i]) return false;
  }
  return true;
}

export function isBoilerplateDescription(desc: string | undefined): boolean {
  if (!desc || !desc.trim()) return true;
  const trimmed = desc.trim();
  return (
    BOILERPLATE_DESC_PREFIXES.some((p) => trimmed.startsWith(p)) ||
    BOILERPLATE_DESC_SUFFIXES.some((s) => trimmed.endsWith(s))
  );
}

export function normalizeInstitutionType(rawType: string | undefined): string {
  if (!rawType || BOILERPLATE_INST_TYPES.has(rawType.trim())) {
    return DEFAULT_INSTITUTION_TYPE;
  }
  return rawType.trim();
}

export function formatDefaultDescription(name: string, countryName: string): string {
  return `${name} (${countryName}) — listed in our directory for independent admissions counselling and student visa application guidance.`;
}

export function hydrateCompactUni(
  raw: RawCompactUni,
  countryMetaBySlug: Record<string, CountryIndexMeta>
): HydratedCompactUni {
  const meta = countryMetaBySlug[raw.cs] || { name: raw.cs, continent: 'other' };
  const countryName = meta.name;
  return {
    n: raw.n,
    s: raw.s,
    cs: raw.cs,
    cn: countryName,
    co: meta.continent,
    lv: raw.lv && raw.lv.length > 0 ? raw.lv : DEFAULT_STUDY_LEVELS,
    sb: raw.sb && raw.sb.length > 0 ? raw.sb : DEFAULT_SUBJECTS,
    ct: raw.ct || DEFAULT_CITY,
    it: raw.it || DEFAULT_INSTITUTION_TYPE,
    ...(raw.tu ? { tu: raw.tu } : {}),
    ...(raw.rk ? { rk: raw.rk } : {}),
    ds: raw.ds || formatDefaultDescription(raw.n, countryName),
    ...(raw.ws ? { ws: raw.ws } : {}),
    ...(raw.hd ? { hd: raw.hd } : {}),
  };
}
