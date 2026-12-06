// The Database page is the global search, narrowed to this site (inventory-app
// ADR 005 point 12; viewer-layout's `StandaloneGlobalDatabaseSearch`). The
// addresses the site's own Database results page wrote before it
// (`/database/results?q=…&field=…`) keep working: each of their keys goes to
// the global search's own name. The refine row's fourth keyword has no place
// there and is dropped.
const KEYS = {
  q: 'q', field: 'in',
  q2: 'q2', field2: 'in2', op2: 'op2',
  q3: 'q3', field3: 'in3', op3: 'op3',
  from: 'since', to: 'until',
  searchlanguage: 'searchlang',
  lang: 'lang',
}

/** The global search's query for an old `/database/results` query. */
export function databaseQuery(old = {}) {
  const query = {}
  for (const [key, value] of Object.entries(old)) {
    if (key in KEYS && value !== undefined && value !== null && value !== '') query[KEYS[key]] = value
  }
  return query
}

/** The search's scope: this site's records, legacy's Database default. */
export const DATABASE_SCOPE = Object.freeze({ site: 'baroqueart' })
