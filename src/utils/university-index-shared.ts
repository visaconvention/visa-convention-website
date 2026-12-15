export interface RawCompactUni {
  n: string;
  s: string;
  cs: string;
  ct?: string;
  it?: string;
  ds?: string;
  ws?: string;
  hd?: number;
  al?: string[];
  cl?: string[];
}

export interface HydratedCompactUni {
  n: string;
  s: string;
  cs: string;
  cn: string;
  co: string;
  fc?: string;
  ct: string;
  it: string;
  ds: string;
  ws?: string;
  hd?: number;
  al?: string[];
  cl?: string[];
}

export interface CountryIndexMeta {
  name: string;
  continent: string;
  flagCode?: string;
}

export const DEFAULT_CITY = '';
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

export function formatStudyLevelLabel(level: string): string {
  const trimmed = String(level || '').trim();
  if (/^bachelors$/i.test(trimmed)) return "Bachelor's";
  if (/^masters$/i.test(trimmed)) return "Master's";
  return trimmed;
}

export function formatDefaultDescription(_name: string, _countryName: string): string {
  return '';
}

export function hydrateCompactUni(
  raw: RawCompactUni,
  countryMetaBySlug: Record<string, CountryIndexMeta>
): HydratedCompactUni {
  const meta = countryMetaBySlug[raw.cs] || { name: raw.cs, continent: 'other' };
  return {
    n: raw.n,
    s: raw.s,
    cs: raw.cs,
    cn: meta.name,
    co: meta.continent,
    ...(meta.flagCode ? { fc: meta.flagCode } : {}),
    ct: raw.ct || '',
    it: raw.it || DEFAULT_INSTITUTION_TYPE,
    ds: raw.ds || '',
    ...(raw.ws ? { ws: raw.ws } : {}),
    ...(raw.hd ? { hd: raw.hd } : {}),
    ...(Array.isArray(raw.al) && raw.al.length ? { al: raw.al } : {}),
    ...(Array.isArray(raw.cl) && raw.cl.length > 1 ? { cl: raw.cl } : {}),
  };
}
