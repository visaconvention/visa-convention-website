import {
  DEFAULT_INSTITUTION_TYPE,
  type RawCompactUni,
  type HydratedCompactUni,
  type CountryIndexMeta,
  hydrateCompactUni,
  formatStudyLevelLabel,
} from './university-index-shared';

export type { HydratedCompactUni, CountryIndexMeta };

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

export function buildUniversityCardElement(u: HydratedCompactUni, activeLevel = ''): HTMLElement {
  const wrapper = document.createElement('div');
  wrapper.className = 'university-item min-w-0 self-start w-full';

  const uniId = `uni-${u.s || u.n.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
  const card = document.createElement('div');
  card.className =
    'university-accordion-card card-premium min-w-0 self-start rounded-xl border border-brand-border bg-white shadow-2xs hover:border-brand-navy/60 transition-[border-color,box-shadow] duration-[140ms] overflow-hidden w-full text-left';
  card.setAttribute('data-university-card', '');
  card.setAttribute('data-university-name', u.n);
  card.setAttribute('data-university-slug', u.s || '');
  card.setAttribute('data-country-name', u.cn);
  card.setAttribute('data-country-slug', u.cs);

  const showSpecificType = Boolean(u.it && u.it !== DEFAULT_INSTITUTION_TYPE);
  const hasMeaningfulDetails = Boolean(
    showSpecificType ||
    u.ds ||
    (u.lv && u.lv.length > 0) ||
    u.ws ||
    u.hd === 1 ||
    (u.ct && u.ct !== u.cn)
  );
  const levelQuery = activeLevel ? `&level=${encodeURIComponent(activeLevel)}` : '';
  const contactHref = `/contact/?service=study-visa&country=${encodeURIComponent(u.cs)}&university=${encodeURIComponent(u.n)}${levelQuery}`;

  if (!hasMeaningfulDetails) {
    const directA = document.createElement('a');
    directA.href = contactHref;
    directA.className = 'w-full min-h-[52px] sm:min-h-[58px] p-3 sm:p-3.5 text-left flex items-center justify-between gap-3 rounded-xl focus-visible:outline-2 focus-visible:outline-brand-blue focus-visible:-outline-offset-2 transition-colors hover:bg-slate-50/70';
    const nameSpan = document.createElement('span');
    nameSpan.className = 'text-xs sm:text-sm font-bold text-brand-navy leading-snug break-words flex-1 min-w-0';
    nameSpan.textContent = u.n;
    const eqSpan = document.createElement('span');
    eqSpan.className = 'text-[11px] font-semibold text-brand-red shrink-0 whitespace-nowrap';
    eqSpan.textContent = 'Enquire →';
    directA.appendChild(nameSpan);
    directA.appendChild(eqSpan);
    card.appendChild(directA);
    wrapper.appendChild(card);
    return wrapper;
  }

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className =
    'uni-toggle-btn w-full min-h-[52px] sm:min-h-[58px] p-3 sm:p-3.5 text-left flex items-center justify-between gap-3 rounded-xl focus-visible:outline-2 focus-visible:outline-brand-blue focus-visible:-outline-offset-2 cursor-pointer transition-colors hover:bg-slate-50/70';
  btn.setAttribute('aria-expanded', 'false');
  btn.setAttribute('aria-controls', `uni-content-${uniId}`);
  btn.id = `uni-header-${uniId}`;

  const titleWrap = document.createElement('div');
  titleWrap.className = 'flex-1 min-w-0 pr-1';
  const h3 = document.createElement('h3');
  h3.className =
    'text-xs sm:text-sm font-bold text-brand-navy leading-snug block break-words group-hover:text-brand-blue transition-colors';
  h3.textContent = u.n;
  titleWrap.appendChild(h3);

  const chevronWrap = document.createElement('div');
  chevronWrap.className =
    'w-6 h-6 rounded-full bg-brand-bg flex items-center justify-center text-brand-subtle group-hover:bg-brand-navy group-hover:text-white transition-colors shrink-0 uni-chevron-circle';
  chevronWrap.innerHTML =
    '<svg class="w-3.5 h-3.5 transition-transform duration-200 uni-chevron text-brand-navy" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 9l-7 7-7-7" /></svg>';

  btn.appendChild(titleWrap);
  btn.appendChild(chevronWrap);
  card.appendChild(btn);

  const drawer = document.createElement('div');
  drawer.id = `uni-content-${uniId}`;
  drawer.className =
    'uni-drawer hidden border-t border-brand-border/70 p-3.5 sm:p-4 bg-slate-50/60 space-y-3 text-left';
  drawer.setAttribute('role', 'region');
  drawer.setAttribute('aria-labelledby', `uni-header-${uniId}`);

  const metaRow = document.createElement('div');
  metaRow.className = 'flex flex-wrap items-start justify-between gap-2';
  const countryBadge = document.createElement('span');
  countryBadge.className =
    'inline-flex flex-wrap items-center text-[11px] font-bold uppercase tracking-wider text-brand-blue bg-white px-2 py-0.5 rounded-md border border-brand-blue/20 break-words';
  countryBadge.textContent = u.cn;
  if (u.ct && u.ct !== u.cn) {
    const citySpan = document.createElement('span');
    citySpan.className = 'text-brand-muted font-normal ml-1';
    citySpan.textContent = `• ${u.ct}`;
    countryBadge.appendChild(citySpan);
  }
  metaRow.appendChild(countryBadge);
  drawer.appendChild(metaRow);

  if (showSpecificType) {
    const typeRow = document.createElement('div');
    typeRow.className = 'text-xs text-brand-muted flex flex-wrap items-center gap-1.5 pt-0.5';
    const typeSpan = document.createElement('span');
    typeSpan.className = 'font-medium text-slate-700';
    typeSpan.textContent = u.it;
    typeRow.appendChild(typeSpan);
    drawer.appendChild(typeRow);
  }

  if (u.ds) {
    const descP = document.createElement('p');
    descP.className = 'text-xs sm:text-sm text-brand-muted leading-relaxed font-normal break-words';
    descP.textContent = u.ds;
    drawer.appendChild(descP);
  }

  if (u.lv && u.lv.length > 0) {
    const lvWrap = document.createElement('div');
    lvWrap.className = 'flex flex-wrap gap-1.5 pt-1';
    u.lv.forEach((lvl) => {
      const badge = document.createElement('span');
      badge.className =
        'text-[10px] sm:text-[11px] font-medium bg-white text-slate-700 border border-slate-200 px-2 py-0.5 rounded';
      badge.textContent = formatStudyLevelLabel(lvl);
      lvWrap.appendChild(badge);
    });
    drawer.appendChild(lvWrap);
  }

  if (u.sb && u.sb.length > 0) {
    const sbWrap = document.createElement('div');
    sbWrap.className = 'text-xs text-brand-muted';
    const sbLabel = document.createElement('span');
    sbLabel.className = 'font-semibold text-brand-navy';
    sbLabel.textContent = 'Disciplines: ';
    sbWrap.appendChild(sbLabel);
    sbWrap.appendChild(document.createTextNode(u.sb.join(', ')));
    drawer.appendChild(sbWrap);
  }

  const actionBar = document.createElement('div');
  actionBar.className =
    'pt-3 border-t border-brand-border/70 flex flex-wrap items-center justify-between gap-2.5 text-xs';

  const leftActions = document.createElement('div');
  if (u.ws) {
    const portalLink = document.createElement('a');
    portalLink.href = u.ws;
    portalLink.target = '_blank';
    portalLink.rel = 'noopener noreferrer';
    portalLink.className =
      'text-brand-muted hover:text-brand-navy transition-colors inline-flex items-center gap-1 py-1 px-1.5 rounded hover:bg-slate-100 text-[11px] font-medium';
    portalLink.title = `Visit official ${u.n} website`;
    portalLink.textContent = 'Official Website';
    portalLink.insertAdjacentHTML(
      'beforeend',
      '<svg class="w-3 h-3 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>'
    );
    leftActions.appendChild(portalLink);
  }
  actionBar.appendChild(leftActions);

  const rightActions = document.createElement('div');
  rightActions.className = 'flex items-center gap-2.5 ml-auto';

  if (u.hd === 1) {
    const pairWrap = document.createElement('div');
    pairWrap.className = 'flex items-center gap-2';

    const guidanceA = document.createElement('a');
    guidanceA.href = contactHref;
    guidanceA.className = 'text-[11px] font-bold text-brand-red hover:underline py-1 px-1';
    guidanceA.textContent = 'Get Guidance';

    const profileA = document.createElement('a');
    profileA.href = `/universities/${encodeURIComponent(u.s)}/${activeLevel ? `?level=${encodeURIComponent(activeLevel)}` : ''}`;
    profileA.setAttribute('data-uni-profile-link', u.s || '');
    profileA.className =
      'font-bold text-brand-blue hover:text-brand-navy transition-colors inline-flex items-center gap-1 group/link text-xs py-1 px-1';
    profileA.textContent = 'View Profile';
    profileA.insertAdjacentHTML(
      'beforeend',
      '<svg class="w-3.5 h-3.5 vc-arrow group-hover/link:translate-x-[2px] transition-transform duration-[140ms]" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" /></svg>'
    );

    pairWrap.appendChild(guidanceA);
    pairWrap.appendChild(profileA);
    rightActions.appendChild(pairWrap);
  } else {
    const reqA = document.createElement('a');
    reqA.href = contactHref;
    reqA.className =
      'font-semibold text-brand-red hover:text-red-700 transition-colors inline-flex items-center gap-1 group/btn text-xs py-1 px-1';
    reqA.textContent = 'Get Application Guidance';
    reqA.insertAdjacentHTML(
      'beforeend',
      '<svg class="w-3.5 h-3.5 vc-arrow group-hover/btn:translate-x-[2px] transition-transform duration-[140ms]" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>'
    );
    rightActions.appendChild(reqA);
  }

  actionBar.appendChild(rightActions);
  drawer.appendChild(actionBar);
  card.appendChild(drawer);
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
