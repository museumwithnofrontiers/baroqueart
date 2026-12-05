import { CATALOGUE_PAGE_SIZE, partnerView, removeEndingPoint } from '@museumwnf/viewer-core'
import { useData } from './data.js'
import { galleryTile, rankOrder } from './catalogue.js'

// The partner pages: the partner lists on `/partners/results` (legacy's
// pm_partner_list.php, PartnersResults.vue), the profile on `/partner/:id`
// (pm_partner.php, viewer-layout's `StandalonePartnerPage`) and a partner's
// objects on `/partner/:id/items`. What is declared here is only this
// website's: the lists' groups, the partner's view-model with this
// website's routes, and the objects page's records.

const { countryLabel, entity, md, mdInline } = useData()
const partnerLists = entity('partner_lists')

/**
 * The partner lists of one type in the page's language, as the package
 * ships them (`partner_lists.json`): per group its heading, its partners and
 * their associated partners, each with its label and this website's route.
 */
export function partnerListGroups(type, language) {
  const groups = partnerLists.value?.[type]?.[language] ?? []
  const entry = (partner) => ({ ...partner, to: { name: 'partner', params: { id: partner.id } } })
  return groups.map((group) => ({ label: group.label, main: group.main.map(entry), associated: group.associated.map(entry) }))
}

// Where a partner's "View Objects"/"View Monuments" lands: legacy's
// pm_museum_items.php and pm_institution_items.php (PartnerItems.vue).
export function partnerObjectsLink(partner) {
  return { name: 'partner-items', params: { id: partner.id } }
}

// The partner profile's pill to that page (PartnerDetail.vue): a museum's
// objects, an institution's monuments, for a partner that holds any.
export function partnerItemsLink(partner) {
  if (!partner?.item_count) return null
  return {
    label: partner.type === 'institution' ? 'baroqueart.pp.viewMonuments' : 'baroqueart.pp.viewObjects',
    to: partnerObjectsLink(partner),
  }
}

// The profile's view-model, read as legacy's pm_partner.php printed it: the
// name, the city and the contact lines without their ending period.
const plain = (value) => (value ? removeEndingPoint(String(value)) : value)
export function partnerProfileView(partner, text) {
  const own = text ?? {}
  const view = partnerViewOf(partner, {
    ...own,
    ...Object.fromEntries(['name', 'city', 'address', 'phone', 'fax', 'email'].map((key) => [key, plain(own[key])])),
  })
  view.persons = view.persons.map((person) =>
    Object.fromEntries(Object.entries(person).map(([key, value]) => [key, typeof value === 'string' ? plain(value) : value])),
  )
  return view
}

// The About tab, as the package says (`lists_about`: none for legacy's
// "Further Associated" entries).
export const listsAbout = (partner) => partner?.lists_about !== false

// That page's records: a museum's objects, an institution's monuments, as
// the package lists them (`item_ids`, in the Permanent Collection's order),
// in its tile, twenty a page.
export function partnerItemsSpec(partner) {
  const ids = new Set(partner?.item_ids ?? [])
  return {
    entity: 'items',
    keys: [],
    scope: (item) => ids.has(item.id),
    sort: rankOrder,
    pageSize: CATALOGUE_PAGE_SIZE,
    record: galleryTile,
    summary: () => [],
    empty: 'baroqueart.pcr.empty',
  }
}

// The partner's view-model, which `PartnerPanel` renders on the partner page
// and under an item's holder text: this website's country label, its
// renderers (the glossary-bound ones) and its two routes.
export function partnerViewOf(partner, text) {
  return partnerView(partner, text, {
    countryLabel,
    md,
    mdInline,
    route: (p) => ({ name: 'partner', params: { id: p.id } }),
    objectsRoute: partnerObjectsLink,
  })
}
