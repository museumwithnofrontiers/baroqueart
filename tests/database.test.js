import { describe, expect, it } from 'vitest'
import { DATABASE_SCOPE, databaseQuery } from '../src/composables/database.js'

describe('the old Database results address', () => {
  it('maps each key to the global search', () => {
    expect(databaseQuery({ q: 'a', field: 'name', q3: 'c', field3: 'artist', op3: 'OR', from: '1500', to: '1800' }))
      .toEqual({ q: 'a', in: 'name', q3: 'c', in3: 'artist', op3: 'OR', since: '1500', until: '1800' })
  })

  it('drops the refine row, unknown and empty keys', () => {
    expect(databaseQuery({ q: 'a', q4: 'b', field4: 'name', op4: 'AND', x: '1', q2: '' })).toEqual({ q: 'a' })
  })

  it('narrows the search to this site', () => {
    expect(DATABASE_SCOPE).toEqual({ site: 'baroqueart' })
  })
})
