import { describe, expect, it } from 'vitest'
import { legacyRoute, openOldAddress } from '../src/legacyAddresses.js'
import { LEGACY_PATHS } from '../src/legacyPaths.js'

const HOST = 'https://baroqueart.museumwnf.org'
const firstItem = Object.entries(LEGACY_PATHS.items)[0]
const firstPartner = Object.entries(LEGACY_PATHS.partners)[0]

describe("legacy baroqueart.museumwnf.org's addresses", () => {
  it('opens an item sheet from the list, in its language', () => {
    const [key, id] = firstItem
    const [kind, project, country, holder, number] = key.split(';')
    const legacyId = `${kind};${project.toUpperCase()};${country};${holder.replace(/^m/, 'M')};${number};it`
    expect(legacyRoute(`${HOST}/database_item.php?id=${encodeURIComponent(legacyId)}`, LEGACY_PATHS)).toBe(`/item/${id}?lang=it`)
  })

  it('opens a partner page from the list', () => {
    const [key, id] = firstPartner
    const [kind, partner, country] = key.split(';')
    expect(legacyRoute(`${HOST}/pm_partner.php?id=${partner};${country}&type=${kind}&theme=BAR`, LEGACY_PATHS)).toBe(`/partner/${id}`)
  })

  it('has every shipped record with a legacy address', () => {
    expect(Object.keys(LEGACY_PATHS.items)).toHaveLength(597)
    expect(Object.keys(LEGACY_PATHS.partners)).toHaveLength(47)
  })

  it('carries a Database search over to the Database', () => {
    expect(legacyRoute(`${HOST}/database_results.php?keyword1=angel&field1=keyword&keyword2=Brno&field2=location&cond2=AND&date_from=1600&searchlanguage=cs`, LEGACY_PATHS))
      .toBe('/database?q=angel&in=keyword&q2=Brno&in2=location&op2=AND&since=1600&searchlang=cs')
    expect(legacyRoute(`${HOST}/database_results.php`, LEGACY_PATHS)).toBe('/database')
  })

  it('sends a virtual exhibition to its mini-site', () => {
    expect(legacyRoute(`${HOST}/exhibitions/BAR/Reformation/index.php`, LEGACY_PATHS))
      .toBe('https://museumwithnofrontiers.github.io/baroqueart-reformation/')
    expect(legacyRoute(`${HOST}/exhibitions/BAR/`, LEGACY_PATHS)).toBe('/exhibitions')
  })

  it("opens a virtual exhibition's deep pages on its mini-site's own (pass 10, e4b)", () => {
    const site = 'https://museumwithnofrontiers.github.io/baroqueart-devotion/'
    expect(legacyRoute(`${HOST}/exhibitions/BAR/devotion/exhibition.php?theme=2&page=3`, LEGACY_PATHS)).toBe(`${site}#/exhibition/2/3`)
    expect(legacyRoute(`${HOST}/exhibitions/BAR/devotion/exhibition.php?theme=4`, LEGACY_PATHS)).toBe(`${site}#/exhibition/4`)
    expect(legacyRoute(`${HOST}/exhibitions/BAR/devotion/exhibition.php?theme=x&page=0`, LEGACY_PATHS)).toBe(`${site}#/exhibition/1`)
    expect(legacyRoute(`${HOST}/exhibitions/BAR/Devotion/introduction.php`, LEGACY_PATHS)).toBe(`${site}#/introduction`)
    expect(legacyRoute(`${HOST}/exhibitions/BAR/devotion/credits.php`, LEGACY_PATHS)).toBe(`${site}#/credits`)
    expect(legacyRoute(`${HOST}/exhibitions/BAR/devotion/map.php`, LEGACY_PATHS)).toBe(`${site}#/map`)
    expect(legacyRoute(`${HOST}/exhibitions/BAR/devotion/zoom.php?img=x.jpg`, LEGACY_PATHS)).toBe(site)
    expect(legacyRoute(`${HOST}/exhibitions/BAR/devotion/`, LEGACY_PATHS)).toBe(site)
    expect(legacyRoute(`${HOST}/exhibitions/BAR/devotion`, LEGACY_PATHS)).toBe(site)
  })

  it('opens the pages by name, and nothing for an unknown record or page', () => {
    expect(legacyRoute(`${HOST}/pc_entrance.php`, LEGACY_PATHS)).toBe('/permanent-collection')
    expect(legacyRoute(`${HOST}/pm_partner_list.php?type=museum`, LEGACY_PATHS)).toBe('/partners/results?type=museum')
    expect(legacyRoute(`${HOST}/database_item.php?id=object;BAR;xx;Mus99;1;en`, LEGACY_PATHS)).toBeNull()
    expect(legacyRoute(`${HOST}/nothing.php`, LEGACY_PATHS)).toBeNull()
  })
})

describe('openOldAddress', () => {
  const site = { legacyHost: 'baroqueart.museumwnf.org', origin: 'https://museumwithnofrontiers.github.io/baroqueart' }
  const win = (pathname, search = '', hash = '') => {
    const calls = { replaced: null, moved: null }
    return {
      calls,
      location: { pathname, search, hash, replace: (href) => { calls.moved = href } },
      history: { state: null, replaceState: (_s, _t, url) => { calls.replaced = url } },
    }
  }

  it('turns an old address into the route', async () => {
    const w = win('/baroqueart/pc_entrance.php')
    expect(await openOldAddress(site, w, async () => LEGACY_PATHS)).toBe('/baroqueart/#/permanent-collection')
    expect(w.calls.replaced).toBe('/baroqueart/#/permanent-collection')
  })

  it('moves to a mini-site', async () => {
    const w = win('/baroqueart/exhibitions/BAR/devotion/')
    await openOldAddress(site, w, async () => LEGACY_PATHS)
    expect(w.calls.moved).toBe('https://museumwithnofrontiers.github.io/baroqueart-devotion/')
  })

  it('does nothing on the home, with a route, or without a legacy host', async () => {
    expect(await openOldAddress(site, win('/baroqueart/'), async () => LEGACY_PATHS)).toBeNull()
    expect(await openOldAddress(site, win('/baroqueart/', '', '#/database'), async () => LEGACY_PATHS)).toBeNull()
    expect(await openOldAddress({}, win('/baroqueart/pc_entrance.php'), async () => LEGACY_PATHS)).toBeNull()
  })
})
