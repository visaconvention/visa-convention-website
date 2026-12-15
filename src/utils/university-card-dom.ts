import {
  DEFAULT_INSTITUTION_TYPE,
  type RawCompactUni,
  type HydratedCompactUni,
  type CountryIndexMeta,
  hydrateCompactUni,
} from './university-index-shared';

export type { HydratedCompactUni, CountryIndexMeta };

export interface CardRenderOptions {
  showCountry?: boolean;
}

const FALLBACK_FLAG_BY_SLUG: Record<string, string> = {
  australia: 'au',
  austria: 'at',
  azerbaijan: 'az',
  belgium: 'be',
  canada: 'ca',
  croatia: 'hr',
  cyprus: 'cy',
  'czech-republic': 'cz',
  denmark: 'dk',
  finland: 'fi',
  france: 'fr',
  georgia: 'ge',
  germany: 'de',
  greece: 'gr',
  hungary: 'hu',
  ireland: 'ie',
  italy: 'it',
  japan: 'jp',
  kazakhstan: 'kz',
  kyrgyzstan: 'kg',
  latvia: 'lv',
  lithuania: 'lt',
  malta: 'mt',
  mauritius: 'mu',
  moldova: 'md',
  netherlands: 'nl',
  'new-zealand': 'nz',
  poland: 'pl',
  portugal: 'pt',
  romania: 'ro',
  russia: 'ru',
  singapore: 'sg',
  'south-korea': 'kr',
  spain: 'es',
  sweden: 'se',
  switzerland: 'ch',
  'united-kingdom': 'gb',
  usa: 'us',
  uzbekistan: 'uz',
};

let cachedRawIndex: RawCompactUni[] | null = null;
let indexFetchPromise: Promise<RawCompactUni[]> | null = null;

export function parseCountryMetaScript(elementId = 'country-meta-json'): Record<string, CountryIndexMeta> {
  const el = document.getElementById(elementId);
  if (!el || !el.textContent) return {};
  try {
    return JSON.parse(el.textContent) as Record<string, CountryIndexMeta>;
  } catch {
    return {};
  }
}

export async function fetchUniIndex(
  countryMetaBySlug: Record<string, CountryIndexMeta>
): Promise<HydratedCompactUni[]> {
  if (!cachedRawIndex) {
    if (!indexFetchPromise) {
      indexFetchPromise = fetch('/data/universities-index.json', {
        headers: { Accept: 'application/json' },
      }).then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<RawCompactUni[]>;
      });
    }
    cachedRawIndex = await indexFetchPromise;
  }
  return cachedRawIndex.map((raw) => hydrateCompactUni(raw, countryMetaBySlug));
}

export function buildUniversityCardElement(
  u: HydratedCompactUni,
  options: CardRenderOptions = {}
): HTMLElement {
  const showCountry = options.showCountry !== false;
  const wrapper = document.createElement('div');
  wrapper.className = 'university-item min-w-0 self-start w-full';

  const uniId = `uni-${u.s || u.n.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
  const card = document.createElement('article');
  card.className =
    'university-accordion-card card-premium min-w-0 self-start rounded-xl border border-brand-border bg-white shadow-2xs hover:border-brand-navy/60 transition-[border-color,box-shadow] duration-[140ms] overflow-hidden w-full text-left flex flex-col';
  card.setAttribute('data-university-card', '');
  card.setAttribute('data-university-name', u.n);
  card.setAttribute('data-university-slug', u.s || '');
  card.setAttribute('data-country-name', u.cn);
  card.setAttribute('data-country-slug', u.cs);

  const showSpecificType = Boolean(u.it && u.it !== DEFAULT_INSTITUTION_TYPE);
  const hasCity = Boolean(u.ct && u.ct !== u.cn);
  const hasMultiCampus = Boolean(Array.isArray(u.cl) && u.cl.length > 1);
  const hasMeaningfulDetails = Boolean(
    showSpecificType ||
    u.ds ||
    u.ws ||
    u.hd === 1 ||
    hasMultiCampus
  );

  const params = new URLSearchParams({
    service: 'study-visa',
    country: u.cs,
    university: u.n,
  });
  if (u.s) params.set('universityId', u.s);
  const contactHref = `/contact/?${params.toString()}#enquiry`;
  const flagCode = (u.fc || FALLBACK_FLAG_BY_SLUG[u.cs] || '').toLowerCase();

  // Header content (non-interactive; zero nested interactive elements)
  const body = document.createElement('div');
  body.className = 'p-3 sm:p-3.5 pb-2.5 flex-1 min-w-0 space-y-1.5';

  const h3 = document.createElement('h3');
  h3.className = 'text-xs sm:text-sm font-bold text-brand-navy leading-snug break-words';
  h3.textContent = u.n;
  body.appendChild(h3);

  if (showCountry || hasCity) {
    const meta = document.createElement('p');
    meta.className = 'flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[11px] leading-snug text-brand-muted';

    if (showCountry) {
      if (flagCode) {
        const img = document.createElement('img');
        img.src = `/assets/flags/${flagCode}.svg`;
        img.alt = '';
        img.setAttribute('aria-hidden', 'true');
        img.width = 16;
        img.height = 12;
        img.loading = 'lazy';
        img.decoding = 'async';
        img.className = 'w-4 h-3 rounded-[2px] object-cover shrink-0 border border-slate-300/70';
        meta.appendChild(img);
      }
      const countrySpan = document.createElement('span');
      countrySpan.className = 'font-semibold text-brand-navy/90';
      countrySpan.textContent = u.cn;
      meta.appendChild(countrySpan);
    }

    if (hasCity) {
      if (showCountry) {
        const sep = document.createElement('span');
        sep.setAttribute('aria-hidden', 'true');
        sep.className = 'text-slate-400';
        sep.textContent = '·';
        meta.appendChild(sep);
      }
      const citySpan = document.createElement('span');
      citySpan.className = showCountry ? 'text-brand-muted' : 'font-medium text-brand-muted';
      citySpan.textContent = u.ct;
      meta.appendChild(citySpan);
    }

    body.appendChild(meta);
  }

  card.appendChild(body);

  // Standardised Action Row (always visible, predictable across every card)
  const footer = document.createElement('div');
  footer.className = 'px-3 sm:px-3.5 py-2 border-t border-brand-border/60 flex items-center justify-between gap-2 bg-slate-50/40';

  const enquireA = document.createElement('a');
  enquireA.href = contactHref;
  enquireA.className = 'inline-flex items-center gap-1 min-h-[36px] py-1 pr-1 text-[11px] sm:text-xs font-bold text-brand-red hover:text-red-700 hover:underline rounded focus-visible:outline-2 focus-visible:outline-brand-blue focus-visible:outline-offset-2 whitespace-nowrap';
  enquireA.setAttribute(
    'aria-label',
    `Enquire about ${u.n} in ${u.cn}${hasCity ? `, ${u.ct}` : ''}`
  );
  enquireA.textContent = 'Enquire →';
  footer.appendChild(enquireA);

  if (hasMeaningfulDetails) {
    const toggleBtn = document.createElement('button');
    toggleBtn.type = 'button';
    toggleBtn.id = `uni-header-${uniId}`;
    toggleBtn.className =
      'uni-toggle-btn inline-flex items-center gap-1 min-h-[36px] py-1 px-2 rounded-lg text-[11px] font-semibold text-brand-blue hover:bg-white hover:text-brand-navy transition-colors focus-visible:outline-2 focus-visible:outline-brand-blue focus-visible:outline-offset-2 cursor-pointer shrink-0';
    toggleBtn.setAttribute('aria-expanded', 'false');
    toggleBtn.setAttribute('aria-controls', `uni-content-${uniId}`);
    toggleBtn.setAttribute('aria-label', `Details for ${u.n} in ${u.cn}`);
    toggleBtn.innerHTML =
      '<span>Details</span><svg class="w-3 h-3 transition-transform duration-200 uni-chevron text-brand-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 9l-7 7-7-7" /></svg>';
    footer.appendChild(toggleBtn);
  }

  card.appendChild(footer);

  if (hasMeaningfulDetails) {
    const drawer = document.createElement('div');
    drawer.id = `uni-content-${uniId}`;
    drawer.className =
      'uni-drawer hidden border-t border-brand-border/70 p-3 sm:p-3.5 bg-slate-50/70 space-y-2.5 text-left';
    drawer.setAttribute('role', 'region');
    drawer.setAttribute('aria-labelledby', `uni-header-${uniId}`);

    if (showSpecificType) {
      const typeP = document.createElement('p');
      typeP.className = 'text-xs font-medium text-slate-700';
      typeP.textContent = u.it;
      drawer.appendChild(typeP);
    }

    if (hasMultiCampus && Array.isArray(u.cl)) {
      const campusWrap = document.createElement('div');
      campusWrap.className = 'space-y-1.5';
      campusWrap.setAttribute('aria-label', 'Choose a campus');
      const label = document.createElement('p');
      label.className = 'text-[11px] font-semibold text-brand-navy';
      label.textContent = 'Campuses:';
      campusWrap.appendChild(label);
      const chips = document.createElement('div');
      chips.className = 'flex flex-wrap gap-1.5';
      for (const campus of u.cl) {
        const cp = new URLSearchParams(params);
        cp.set('campus', campus);
        const ca = document.createElement('a');
        ca.href = `/contact/?${cp.toString()}#enquiry`;
        ca.className =
          'inline-flex items-center px-2 py-1 rounded-md bg-white border border-brand-border text-[11px] font-semibold text-brand-blue hover:border-brand-blue hover:text-brand-navy transition-colors';
        ca.textContent = `${campus} →`;
        chips.appendChild(ca);
      }
      campusWrap.appendChild(chips);
      drawer.appendChild(campusWrap);
    }

    if (u.ds) {
      const descP = document.createElement('p');
      descP.className = 'text-xs text-brand-muted leading-relaxed font-normal break-words';
      descP.textContent = u.ds;
      drawer.appendChild(descP);
    }

    if (u.ws || u.hd === 1) {
      const linksRow = document.createElement('div');
      linksRow.className = 'pt-2 border-t border-brand-border/60 flex flex-wrap items-center justify-between gap-2 text-xs';

      if (u.ws) {
        const portalLink = document.createElement('a');
        portalLink.href = u.ws;
        portalLink.target = '_blank';
        portalLink.rel = 'noopener noreferrer';
        portalLink.className =
          'text-brand-muted hover:text-brand-navy transition-colors inline-flex items-center gap-1 py-1 text-[11px] font-medium hover:underline';
        portalLink.title = `Visit official ${u.n} website`;
        portalLink.textContent = 'Official Website';
        portalLink.insertAdjacentHTML(
          'beforeend',
          '<svg class="w-3 h-3 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>'
        );
        linksRow.appendChild(portalLink);
      }

      if (u.hd === 1) {
        const profileA = document.createElement('a');
        profileA.href = `/universities/${encodeURIComponent(u.s)}/`;
        profileA.setAttribute('data-uni-profile-link', u.s || '');
        profileA.className =
          'ml-auto font-bold text-brand-blue hover:text-brand-navy transition-colors inline-flex items-center gap-1 group/link text-xs py-1';
        profileA.textContent = 'View Profile';
        profileA.insertAdjacentHTML(
          'beforeend',
          '<svg class="w-3.5 h-3.5 vc-arrow group-hover/link:translate-x-[2px] transition-transform duration-[140ms]" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" /></svg>'
        );
        linksRow.appendChild(profileA);
      }

      drawer.appendChild(linksRow);
    }

    card.appendChild(drawer);
  }

  wrapper.appendChild(card);
  return wrapper;
}

export function bindUniversityGridInteractions(gridEl: HTMLElement): void {
  if (gridEl.dataset.vcUniBound === 'true') return;
  gridEl.dataset.vcUniBound = 'true';

  gridEl.addEventListener('click', (e) => {
    const target = e.target as HTMLElement | null;
    const navLink = target?.closest<HTMLAnchorElement>('a[href^="/universities/"], a[href^="/contact/"]');
    if (navLink && gridEl.contains(navLink)) {
      const card = navLink.closest<HTMLElement>('.university-accordion-card');
      const slug = card?.getAttribute('data-university-slug') || '';
      try {
        sessionStorage.setItem(
          'vc_uni_dir_return',
          JSON.stringify({
            url: `${window.location.pathname}${window.location.search}`,
            scrollY: window.scrollY,
            slug,
            pendingRestore: true,
          })
        );
      } catch {}
      return;
    }

    const btn = target?.closest<HTMLButtonElement>('.uni-toggle-btn');
    if (!btn || !gridEl.contains(btn)) return;

    e.preventDefault();
    const card = btn.closest<HTMLElement>('.university-accordion-card');
    const drawer = card?.querySelector<HTMLElement>('.uni-drawer');
    const chevron = card?.querySelector<HTMLElement>('.uni-chevron');
    if (!card || !drawer) return;

    const isExpanded = btn.getAttribute('aria-expanded') === 'true';

    gridEl.querySelectorAll<HTMLElement>('.university-accordion-card').forEach((otherCard) => {
      if (otherCard !== card) {
        const otherBtn = otherCard.querySelector<HTMLElement>('.uni-toggle-btn');
        const otherDrawer = otherCard.querySelector<HTMLElement>('.uni-drawer');
        const otherChevron = otherCard.querySelector<HTMLElement>('.uni-chevron');
        if (otherBtn && otherDrawer) {
          otherBtn.setAttribute('aria-expanded', 'false');
          otherDrawer.classList.add('hidden');
          otherChevron?.classList.remove('rotate-180');
          otherCard.classList.remove('ring-2', 'ring-brand-blue/30', 'border-brand-blue');
        }
      }
    });

    if (isExpanded) {
      btn.setAttribute('aria-expanded', 'false');
      drawer.classList.add('hidden');
      chevron?.classList.remove('rotate-180');
      card.classList.remove('ring-2', 'ring-brand-blue/30', 'border-brand-blue');
    } else {
      btn.setAttribute('aria-expanded', 'true');
      drawer.classList.remove('hidden');
      chevron?.classList.add('rotate-180');
      card.classList.add('ring-2', 'ring-brand-blue/30', 'border-brand-blue');
    }
  });
}

export function restoreUniversityReturnState(gridEl: HTMLElement | null): void {
  if (!gridEl) return;
  try {
    const raw = sessionStorage.getItem('vc_uni_dir_return');
    if (!raw) return;
    const saved = JSON.parse(raw);
    const currentUrl = `${window.location.pathname}${window.location.search}`;
    if (!saved || !saved.pendingRestore || saved.url !== currentUrl) return;

    saved.pendingRestore = false;
    sessionStorage.setItem('vc_uni_dir_return', JSON.stringify(saved));

    if (saved.slug) {
      const targetCard = gridEl.querySelector<HTMLElement>(
        `.university-accordion-card[data-university-slug="${saved.slug}"]`
      );
      const targetBtn = targetCard?.querySelector<HTMLButtonElement>('.uni-toggle-btn');
      if (targetBtn && targetBtn.getAttribute('aria-expanded') !== 'true') {
        targetBtn.click();
      }
    }

    if (typeof saved.scrollY === 'number' && saved.scrollY > 0) {
      requestAnimationFrame(() => {
        window.scrollTo({ top: saved.scrollY, behavior: 'auto' });
      });
    }
  } catch {}
}
