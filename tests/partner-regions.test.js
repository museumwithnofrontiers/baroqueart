import { describe, expect, it, vi } from 'vitest'
import { ref } from 'vue'

// The partner lists come ready in the package (`partner_lists.json`, built by
// the exporter: groups by country and region, legacy's order, the associated
// partners under them). The site only reads its page language's lists and
// gives each entry this website's route. The values are markers, not legacy's.

const lists = ref({
  museum: {
    en: [
      { label: 'Austria', main: [{ id: 'd', label: 'Delta Museum, Vienna' }], associated: [] },
      { label: 'Italy / Bologna', main: [{ id: 'c', label: 'Gamma Museum, Bologna' }], associated: [{ id: 'g', label: 'Further Associated Museums' }] },
    ],
    it: [{ label: 'Austria', main: [{ id: 'd', label: 'Delta Museum, Vienna' }], associated: [] }],
  },
})

vi.mock('../src/composables/data.js', () => ({
  useData: () => ({
    countryLabel: (id) => id,
    entity: (name) => (name === 'partner_lists' ? lists : ref(null)),
    md: (text) => text,
    mdInline: (text) => text,
  }),
}))

const { listsAbout, partnerListGroups } = await import('../src/composables/partner.js')

describe('partner lists', () => {
  it("reads the page language's groups and routes each entry to its partner page", () => {
    const groups = partnerListGroups('museum', 'en')
    expect(groups.map((group) => group.label)).toEqual(['Austria', 'Italy / Bologna'])
    expect(groups[1].main).toEqual([{ id: 'c', label: 'Gamma Museum, Bologna', to: { name: 'partner', params: { id: 'c' } } }])
    expect(groups[1].associated[0].to).toEqual({ name: 'partner', params: { id: 'g' } })
    expect(partnerListGroups('museum', 'it').map((group) => group.label)).toEqual(['Austria'])
  })

  it('lists nothing for a type or language the package has no list for', () => {
    expect(partnerListGroups('institution', 'en')).toEqual([])
  })

  it("offers the About tab unless the package says not to", () => {
    expect(listsAbout({ lists_about: false })).toBe(false)
    expect(listsAbout({ lists_about: true })).toBe(true)
  })
})
