import { describe, expect, it } from 'vitest'
import { itemSheetSpec } from '../src/composables/sheet.js'

// The item sheet's own rows, over a hand-built record and translation: the
// fields the legacy-parity story (inventory-app#2233) added to the package —
// the free-text Period / Dynasty line, the artist's life data and the rights
// line — read the way legacy `database_item.php` printed them.

const object = { id: 'o1', type: 'object', artist_names: ['Andreas Matthäus'] }
const monument = { id: 'm1', type: 'monument' }

const row = (list, key) => list.find((f) => f.key === key)
const fieldsOf = (record) => itemSheetSpec.fields({ record })
const sectionsOf = (record) => itemSheetSpec.sections({ record })

describe('item sheet spec', () => {
  it('prints the free-text Period / Dynasty line without its ending period', () => {
    for (const record of [object, monument]) {
      const field = row(fieldsOf(record), 'dynasty')
      expect(field.label).toBe('baroqueart.sheet.periodDynasty')
      expect(field.value({ record, text: { dynasty: 'Baroque.' } })).toBe('Baroque')
      expect(field.value({ record, text: {} })).toBe('')
    }
  })

  it("prints legacy's Location line as the package composes it (`place_line`)", () => {
    for (const record of [object, monument]) {
      const value = row(fieldsOf(record), 'location').value
      expect(value({ record, text: { place_line: 'Governor’s Palace, Brno, Moravia, Czech Republic', location: 'ignored' } }))
        .toBe('Governor’s Palace, Brno, Moravia, Czech Republic')
      expect(value({ record, text: { location: 'Brno' } })).toBe('')
    }
  })

  it('puts the dynasty after the dimensions on an object and after the architects on a monument', () => {
    const keys = (record) => fieldsOf(record).map((f) => f.key)
    expect(keys(object).indexOf('dynasty')).toBe(keys(object).indexOf('dimensions') + 1)
    expect(keys(monument).indexOf('dynasty')).toBe(keys(monument).indexOf('architects') + 1)
  })

  it("prints the artist line the package composes (artist_line), the page language's own", () => {
    expect(row(fieldsOf(object), 'artists').value).toBe('artist_line')
  })

  it("prints the record's own materials line, and the type under its own heading", () => {
    const fields = fieldsOf(object)
    const materials = row(fields, 'materials')
    expect(materials.label).toBe('baroqueart.sheet.materials')
    expect(materials.value({ record: object, text: { materials: ['Silver, gilded; enamel.'], type: 'Monstrance' } })).toEqual([
      'Silver, gilded; enamel.',
    ])
    expect(materials.join).toBe('; ')
    expect(row(fields, 'type')).toMatchObject({ label: 'baroqueart.sheet.type', value: 'type' })
    const keys = fields.map((f) => f.key)
    expect(keys.indexOf('type')).toBeGreaterThan(keys.indexOf('provenance'))
    expect(keys.indexOf('type')).toBeGreaterThan(keys.indexOf('workshop'))
  })

  it("prints the period of activity between the type and the place of production, without its ending period", () => {
    const fields = fieldsOf(object)
    const period = row(fields, 'periodOfActivity')
    expect(period.label).toBe('baroqueart.sheet.periodOfActivity')
    expect(period.value({ record: object, text: { period_activity: '17th century.' } })).toBe('17th century')
    const keys = fields.map((f) => f.key)
    expect(keys.indexOf('periodOfActivity')).toBe(keys.indexOf('type') + 1)
    expect(keys.indexOf('placeOfProduction')).toBe(keys.indexOf('periodOfActivity') + 1)
  })

  it('closes both sheets with the rights line', () => {
    for (const record of [object, monument]) {
      expect(sectionsOf(record).at(-1)).toMatchObject({ key: 'copyright', label: 'baroqueart.sheet.copyrightInformation', value: 'copyright' })
    }
  })
})
