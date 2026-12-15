/**
 * Normalised, accent-insensitive, alias-aware, relevance-ranked search helper.
 * Zero dependencies. Safe for both Astro SSR and client-side browser bundles.
 */

export function normalizeSearchText(raw: string): string {
  return String(raw || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/['’`]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

export function normalizeSearchQuery(raw: string): string {
  // Collapse dotted abbreviations like U.K. -> uk, U.S.A. -> usa before punctuation split
  const collapsed = String(raw || '').replace(/\b([a-zA-Z])\.(?=[a-zA-Z]\b|\s|$)/g, '$1');
  return normalizeSearchText(collapsed);
}

const COUNTRY_ALIAS_TO_CANONICAL: Record<string, string[]> = {
  uk: ['united kingdom'],
  gb: ['united kingdom'],
  britain: ['united kingdom'],
  'great britain': ['united kingdom'],
  usa: ['united states', 'united states of america'],
  us: ['united states', 'united states of america'],
  america: ['united states', 'united states of america'],
  uae: ['united arab emirates'],
  czechia: ['czech republic'],
  holland: ['netherlands'],
  nz: ['new zealand'],
};

export interface SearchableInstitution {
  n: string;
  s: string;
  cs: string;
  cn: string;
  ct: string;
  al?: string[];
  cl?: string[];
}

function getTokens(norm: string): string[] {
  return norm ? norm.split(' ').filter(Boolean) : [];
}

function extractAcronyms(rawName: string): { explicit: Set<string>; initials: Set<string> } {
  const explicit = new Set<string>();
  const initials = new Set<string>();
  const parenMatches = String(rawName || '').match(/\(([^)]+)\)/g) || [];
  for (const m of parenMatches) {
    const inner = normalizeSearchText(m);
    if (inner && inner.length <= 16) {
      explicit.add(inner);
      const compact = inner.replace(/\s+/g, '');
      if (compact.length <= 14) explicit.add(compact);
    }
  }
  const stop = new Set(['of', 'and', 'the', 'in', 'at', 'for', 'to', 'de', 'la', 'des', 'et', 'du', 'fur', 'und']);
  const words = normalizeSearchText(rawName.replace(/\([^)]*\)/g, ' '))
    .split(' ')
    .filter((w) => w && !stop.has(w));
  if (words.length >= 2 && words.length <= 6) {
    initials.add(words.map((w) => w[0]).join(''));
  }
  return { explicit, initials };
}

/**
 * Computes a relevance score for an institution against a raw user query.
 * Higher score = stronger match; 0 = no match.
 *
 * Tier order:
 *   1000: Exact normalised institution name
 *    800: Exact country name, country alias (UK/USA/UAE/Czechia), or exact acronym (KTU/TRU/VU)
 *    600: Institution name begins with query (word-safe for short queries)
 *    400: Whole-word / full token match in name or city
 *    200: Partial substring match (ONLY for queries >= 4 chars, never short aliases!)
 */
export function scoreInstitutionMatch(u: SearchableInstitution, rawQuery: string): number {
  const q = normalizeSearchQuery(rawQuery);
  if (!q) return 1;

  const qTokens = getTokens(q);
  const nameNorm = normalizeSearchText(u.n);
  const cityNorm = normalizeSearchText(u.ct);
  const campusNormList = Array.isArray(u.cl) ? u.cl.map((c) => normalizeSearchText(c)).filter(Boolean) : [];
  const aliasNormList = Array.isArray(u.al) ? u.al.map((a) => normalizeSearchText(a)).filter(Boolean) : [];
  const countryNorm = normalizeSearchText(u.cn);
  const slugNorm = normalizeSearchText(u.cs);
  const nameTokens = getTokens(nameNorm);
  const cityTokens = getTokens(cityNorm);
  const campusTokens = campusNormList.flatMap((c) => getTokens(c));
  const aliasTokens = aliasNormList.flatMap((a) => getTokens(a));
  const countryTokens = getTokens(countryNorm);
  const acronyms = extractAcronyms(u.n);

  // 1. Exact institution name
  if (nameNorm === q) return 1000;

  // 1b. Exact former / merged / acronym alias match
  if (aliasNormList.includes(q)) return 950;

  // 2. Exact acronym match (explicit parenthetical acronyms like "(VU)" rank above derived initials)
  if (!COUNTRY_ALIAS_TO_CANONICAL[q]) {
    if (acronyms.explicit.has(q)) return 920;
    if (acronyms.initials.has(q)) return 880;
  }

  // 3. Exact country alias match (strict: "uk" -> United Kingdom only, never Duke / University of Kansas)
  const aliasTargets = COUNTRY_ALIAS_TO_CANONICAL[q];
  if (aliasTargets) {
    return aliasTargets.some((t) => countryNorm === t || slugNorm === t) ? 850 : 0;
  }

  // Exact country name / slug
  if (countryNorm === q || slugNorm === q) return 820;

  // 4. Exact verified city / campus match (splits multi-campus values like "Sydney & Brisbane")
  const cityParts = cityNorm
    ? String(u.ct || '')
        .split(/\s*(?:,|&|\/|\band\b)\s*/i)
        .map((p) => normalizeSearchText(p))
        .filter(Boolean)
    : [];
  if (cityNorm) {
    if (cityNorm === q) return 750;
    if (cityParts.includes(q)) return 750;
  }
  if (campusNormList.includes(q)) return 740;

  // 4b. Combined verified city/campus + country/alias match (e.g. "London UK", "London Canada")
  if (qTokens.length >= 2) {
    const matchesCountryOrAlias = (tok: string) => {
      if (countryTokens.includes(tok) || slugNorm === tok) return true;
      const tAliases = COUNTRY_ALIAS_TO_CANONICAL[tok];
      return Boolean(tAliases && tAliases.some((a) => countryNorm === a || slugNorm === a));
    };
    const hasCountryTok = qTokens.some(matchesCountryOrAlias);
    const nonCountryQuery = qTokens.filter((qt) => !matchesCountryOrAlias(qt)).join(' ');
    if (hasCountryTok && nonCountryQuery) {
      if (cityParts.includes(nonCountryQuery) || campusNormList.includes(nonCountryQuery)) {
        return 790;
      }
      if (nameNorm.includes(nonCountryQuery) && qTokens.every((qt) => matchesCountryOrAlias(qt) || nameTokens.includes(qt) || aliasTokens.includes(qt))) {
        return 770;
      }
    }
    // Check two-word country names (e.g. "united kingdom", "united states", "new zealand")
    const twoWordCountrySuffixes = ['united kingdom', 'united states', 'new zealand', 'south korea', 'czech republic', 'united arab emirates'];
    for (const cName of twoWordCountrySuffixes) {
      if (countryNorm === cName && q.endsWith(` ${cName}`)) {
        const locPart = q.slice(0, -(cName.length + 1)).trim();
        if (locPart && (cityParts.includes(locPart) || campusNormList.includes(locPart))) {
          return 790;
        }
      }
    }
  }

  // Multi-word alias expansion inside query (e.g. "uk london")
  const isShort = q.length <= 3 && qTokens.length === 1;

  // 5. Institution name starts with query
  if (isShort) {
    if (nameTokens[0] === q) return 600;
  } else if (nameNorm.startsWith(q)) {
    return 600;
  } else if (aliasNormList.some((a) => a.startsWith(q))) {
    return 560;
  }

  // 4. Whole-word match(es) — every query token matches a whole token (or alias country)
  const allTokensWhole = qTokens.every((qt) => {
    if (
      nameTokens.includes(qt) ||
      cityTokens.includes(qt) ||
      campusTokens.includes(qt) ||
      aliasTokens.includes(qt) ||
      countryTokens.includes(qt)
    ) return true;
    const tAliases = COUNTRY_ALIAS_TO_CANONICAL[qt];
    if (tAliases && tAliases.some((a) => countryNorm === a || slugNorm === a)) return true;
    return acronyms.explicit.has(qt) || acronyms.initials.has(qt);
  });
  if (allTokensWhole) return 400;

  // Short queries (<= 3 chars, single token) MUST match whole token / acronym / country alias — NEVER raw substring!
  if (isShort || aliasTargets) {
    return 0;
  }

  // 5. Partial substring match for longer queries (>= 4 chars) across name, city, aliases, campuses, country
  const combined = `${nameNorm} ${cityNorm} ${campusNormList.join(' ')} ${aliasNormList.join(' ')} ${countryNorm}`;
  const allTokensPartial = qTokens.every((qt) => {
    if (qt.length <= 2) {
      return nameTokens.includes(qt) || cityTokens.includes(qt) || countryTokens.includes(qt);
    }
    return combined.includes(qt);
  });
  if (allTokensPartial) return 200;

  return 0;
}

export function searchAndRankInstitutions<T extends SearchableInstitution>(
  list: T[],
  rawQuery: string
): T[] {
  const q = normalizeSearchQuery(rawQuery);
  if (!q) return list;
  const scored: Array<{ item: T; score: number; idx: number }> = [];
  for (let i = 0; i < list.length; i++) {
    const score = scoreInstitutionMatch(list[i], q);
    if (score > 0) scored.push({ item: list[i], score, idx: i });
  }
  scored.sort((a, b) => b.score - a.score || a.item.n.localeCompare(b.item.n, 'en') || a.idx - b.idx);
  return scored.map((s) => s.item);
}

/**
 * Normalised, alias-aware matcher for country/destination lists.
 */
export function matchesDestinationQuery(
  rawName: string,
  rawQuery: string,
  extraTerms = ''
): boolean {
  const q = normalizeSearchQuery(rawQuery);
  if (!q) return true;

  const qTokens = getTokens(q);
  const nameNorm = normalizeSearchText(rawName);
  const extraNorm = normalizeSearchText(extraTerms);
  const allTokens = new Set([...getTokens(nameNorm), ...getTokens(extraNorm)]);

  const aliasTargets = COUNTRY_ALIAS_TO_CANONICAL[q];
  if (aliasTargets) {
    if (aliasTargets.some((t) => nameNorm === t || extraNorm.includes(t))) return true;
  }

  if (q.length <= 3 && qTokens.length === 1) {
    return allTokens.has(q);
  }

  const combined = `${nameNorm} ${extraNorm}`;
  return qTokens.every((qt) => {
    if (qt.length <= 2) return allTokens.has(qt);
    const tAlias = COUNTRY_ALIAS_TO_CANONICAL[qt];
    if (tAlias && tAlias.some((a) => nameNorm === a || extraNorm.includes(a))) return true;
    return combined.includes(qt);
  });
}
