import { CATALOGUE_DATE_MODE, CATALOGUE_PAGE_SIZE, dateRange, removeEndingPoint, useDataPackage } from '@museumwnf/viewer-core'
import { useData } from './data.js'

// The catalogue spec: what this website's lists filter and search on. The
// engine — query state, options, dates, pages, the keyword grammar, the
// fields of the legacy search form, the result row — is viewer-core's
// catalogue layer and viewer-layout's views; what is declared here is only
// what is this website's: the two facets of the Permanent Collection, and
// the `permanentCollectionResultsSpec` that composes them for viewer-layout's
// `CatalogueResultsView`. Two entrances and two results pages read this one
// declaration.

const { countries, countryLabel, itemRoute, itemRow, partnerLabel, partners } = useData()

// ── The facets of the Permanent Collection ─────────────────────────────────
//
// Countries and institutions by name. A value the reference entity does not
// carry is not offered: the label would be an id.

export const FACETS = {
  country: {
    field: 'country_id',
    label: countryLabel,
    include: (id) => (countries.value ?? []).some((c) => c.id === id),
  },
  partner: {
    field: 'partner_id',
    label: partnerLabel,
    include: (id) => (partners.value ?? []).some((p) => p.id === id),
  },
  // Legacy's Province list (pclist_all.php): the package's value for each
  // record (`facet_province`).
  province: {
    values: (item) => [item.facet_province ?? ''].filter(Boolean),
    label: (value) => value,
  },
}

// ── Legacy's dates ──────────────────────────────────────────────────────────
//
// The results page's Start and End Date lists: the package's period and its
// steps (`manifest.site.period`). Legacy filtered only when both were
// picked; one alone takes the list's other end.
export const PERIOD = useDataPackage().manifest.site.period
export const QUARTER_CENTURIES = Array.from(
  { length: Math.floor((PERIOD.end - PERIOD.start) / PERIOD.step) + 1 },
  (_, i) => PERIOD.start + PERIOD.step * i,
)

export function dateWindow(filters) {
  if (!filters.begin && !filters.end) return null
  return {
    begin: filters.begin || String(QUARTER_CENTURIES[0]),
    end: filters.end || String(QUARTER_CENTURIES[QUARTER_CENTURIES.length - 1]),
  }
}

// ── The Permanent Collection, as a spec ─────────────────────────────────────
//
// What viewer-layout's `CatalogueResultsView` renders on
// `/permanent-collection/results`: the two facets over every record, as
// legacy offered them, the two years, the standalone date rule,
// chronological order, twenty rows a page, and legacy's count phrased as
// "[N objects, M monuments]". Every text is an entry name; the check that
// every name resolves reads them here.

// The row: the thumbnail, the name, the country, the date and the holder,
// the holder only when the package carries the partner, so a label is
// never an id. Shared with the Timeline gallery (composables/timeline.js).
export const itemRecord = (item) => itemRow(item, ['country', 'dates', 'holder'])

// The Permanent Collection's order, as the package ranks it (`sort_rank`:
// the start date, a record with none first, then the MWNF reference).
const rank = (item) => (Number.isFinite(item.sort_rank) ? item.sort_rank : Infinity)
export function rankOrder(list) {
  return [...list].sort((a, b) => rank(a) - rank(b))
}

// Legacy's tile (pclist_all.php): the name; the date, cut at 150 characters,
// and the free-text dynasty; the artist; the holding museum; the location,
// the province and the country's name, each without its ending period.
export function resultTile(item, { tr, renderInline }) {
  const text = tr('items', item.id)
  const plain = (value) => removeEndingPoint(String(value ?? '').replace(/[\r\n]/g, ''))
  let date = String(text.dates ?? '').replace(/[\r\n]/g, '')
  if (date.length > 150) date = `${date.slice(0, 150)}. . .`
  const dates = [date, plain(text.dynasty)].filter(Boolean).join(', ')
  return {
    id: item.id,
    to: itemRoute(item),
    image: item.images?.[0]?.url ?? '',
    name: renderInline(plain(text.name ?? item.internal_name)),
    lines: [dates ? renderInline(dates) : '', text.artist ? renderInline(plain(text.artist)) : ''].filter(Boolean),
    holder: text.holder ? renderInline(plain(text.holder)) : '',
    location: renderInline(text.place_line ?? ''),
  }
}

// The timeline gallery's and a partner's items' tile (hcr_gallery.php,
// pm_museum_items.php, pm_institution_items.php): as the catalogue's, but
// the date whole and without its ending period, and no artist.
export function galleryTile(item, context) {
  const text = context.tr('items', item.id)
  const plain = (value) => removeEndingPoint(String(value ?? '').replace(/[\r\n]/g, ''))
  const dates = [plain(text.dates), plain(text.dynasty)].filter(Boolean).join(', ')
  return { ...resultTile(item, context), lines: dates ? [context.renderInline(dates)] : [] }
}

export const permanentCollectionResultsSpec = {
  entity: 'items',
  keys: ['country', 'province', 'partner', 'begin', 'end'],
  facets: FACETS,
  facetScope: 'all',
  narrow: (list, filters) => {
    const window = dateWindow(filters)
    return window ? dateRange(list, { ...window, mode: CATALOGUE_DATE_MODE }) : list
  },
  sort: rankOrder,
  pageSize: CATALOGUE_PAGE_SIZE,
  record: resultTile,
  // The count is in the heading, as legacy's "[N Objects, M Monuments]".
  summary: () => [],
  empty: 'baroqueart.pcr.empty',
}
