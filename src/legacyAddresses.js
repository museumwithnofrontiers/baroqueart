// Legacy baroqueart.museumwnf.org's addresses, from this site's own fixed list
// (inventory-app pass 8, e4), not from viewer-core's shared table: an item
// sheet (database_item.php?id=<object|monument>;BAR;<country>;<holder>;<number>;<language>,
// legacy's most-linked page) and a partner page (pm_partner.php?id=<partner>;<country>&type=…)
// from src/legacyPaths.js; a Database search (database_results.php, its
// keyword/field/cond/date keys) on the Database; the other pages by their
// script name; a virtual exhibition (exhibitions/BAR/<folder>/…) on its own
// mini-site, at the address below: its exhibition pages, introduction,
// credits and map on the mini-site's own (pass 10, e4b), any other page on
// its home.

import { buildAddress } from '@museumwnf/viewer-core'

const PAGES = {
  '/': '/', '/index.php': '/',
  '/database.php': '/database',
  '/partners.php': '/partners', '/pm_partner_list.php': '/partners/results',
  '/pc_entrance.php': '/permanent-collection', '/pclist_all.php': '/permanent-collection/results',
  '/hcr_home.php': '/timeline', '/atrium_sponsor_detail.php': '/sponsors', '/mwnf_credit.php': '/credits',
  '/exhibitions/bar': '/exhibitions', '/exhibitions/bar/': '/exhibitions', '/exhibitions/bar/index.php': '/exhibitions',
}
// The query keys a page's new route reads as legacy's did.
const KEPT_QUERY = { '/partners/results': ['type'] }

// Legacy's virtual exhibitions, each a mini-site of its own now (its legacy folder, lower case).
const MINISITES = {
  absolutism: 'baroqueart-absolutism',
  bourgeoisie: 'baroqueart-bourgeoisie',
  devotion: 'baroqueart-devotion',
  enlightenment: 'baroqueart-enlightenment',
  ephemera: 'baroqueart-ephemera',
  languages_baroque: 'baroqueart-languages-baroque',
  reformation: 'baroqueart-reformation',
  travelling_and_exotism: 'baroqueart-travelling-and-exotism',
}
const MINISITE_ORIGIN = 'https://museumwithnofrontiers.github.io'
// A mini-site's pages by legacy's script name (viewer-layout's minisiteRoutes).
const MINISITE_PAGES = { 'introduction.php': '/introduction', 'credits.php': '/credits', 'map.php': '/map' }
// Legacy's theme and page numbers, 1-based as the mini-site's: a missing or
// bad one was the first (generic_exhibition.php).
const ordinal = (value) => (/^\d+$/.test(value ?? '') && Number(value) > 0 ? Number(value) : 1)

/** A page of a mini-site: exhibition.php?theme=N&page=M, introduction.php, credits.php, map.php; its home otherwise. */
function minisitePage(home, page, params) {
  if (page === 'exhibition.php') {
    const theme = ordinal(params.get('theme'))
    const number = ordinal(params.get('page'))
    return buildAddress({ base: home, path: `/theme/${theme}${number > 1 ? `/${number}` : ''}`, lang: null })
  }
  return MINISITE_PAGES[page] ? buildAddress({ base: home, path: MINISITE_PAGES[page], lang: null }) : home
}

// database_results.php's keys and the Database's.
const SEARCH_KEYS = {
  keyword1: 'q', field1: 'in', keyword2: 'q2', field2: 'in2', cond2: 'op2',
  keyword3: 'q3', field3: 'in3', cond3: 'op3', date_from: 'from', date_to: 'to', searchlanguage: 'searchlang',
}

// Legacy wrote a language as MWNF did; the site offers ISO 639-1. They differ
// for Swedish (se), Chinese (ch) and Slovenian (sv).
const LANGUAGES = { se: 'sv', ch: 'zh', sv: 'sl' }
function language(code) {
  if (!/^[a-z]{2}$/i.test(code ?? '')) return null
  const lang = code.toLowerCase()
  return LANGUAGES[lang] ?? lang
}

/**
 * Where a legacy address (a URL on the legacy host) goes: a route of this
 * site (`/item/<id>`), an address of another site (a mini-site, `https://…`),
 * or null. `paths` is src/legacyPaths.js's list.
 */
export function legacyRoute(href, paths) {
  let url
  try {
    url = new URL(href)
  } catch {
    return null
  }
  const script = decodeURIComponent(url.pathname).trim().toLowerCase() || '/'
  const id = (url.searchParams.get('id') ?? '').split(';').map((part) => part.trim().toLowerCase())
  if (script === '/database_item.php') {
    const [kind, project, country, holder, number, lang] = id
    const item = paths.items[`${kind.replace(/s$/, '')};${project};${country};${holder};${number}`]
    if (!item) return null
    const code = language(lang)
    return `/item/${item}${code ? `?lang=${code}` : ''}`
  }
  if (script === '/pm_partner.php') {
    const [partner, country] = id
    const kind = (url.searchParams.get('type') ?? 'museum').toLowerCase()
    const record = paths.partners[`${kind};${partner};${country}`]
    return record ? `/partner/${record}` : null
  }
  if (script === '/database_results.php') {
    const query = new globalThis.URLSearchParams()
    for (const [key, name] of Object.entries(SEARCH_KEYS)) {
      const value = url.searchParams.get(key)
      if (value) query.set(name, value)
    }
    const search = query.toString()
    return search ? `/database?${search}` : '/database'
  }
  const [, folder, page = ''] = /^\/exhibitions\/bar\/([^/]+)\/([^/]*)/.exec(script.replace(/\/?$/, '/')) ?? []
  if (folder && MINISITES[folder]) return minisitePage(`${MINISITE_ORIGIN}/${MINISITES[folder]}/`, page, url.searchParams)
  const route = PAGES[script]
  if (!route) return null
  const keep = (KEPT_QUERY[route] ?? []).filter((key) => url.searchParams.has(key))
  return keep.length ? `${route}?${keep.map((key) => `${key}=${encodeURIComponent(url.searchParams.get(key))}`).join('&')}` : route
}

/**
 * Once the legacy host points at this site, an old link reaches the build's
 * 404 page, which is the site: before the router starts, the address becomes
 * `<base>#<route>`, or the mini-site's address. An address that names nothing
 * goes to the not-found page. Does nothing without `legacyHost`, on the
 * site's home, or when the address already has a route. Resolves to the
 * address it moved to, or null. The list loads only then, so a visit to the
 * site itself never fetches it.
 */
export async function openOldAddress(
  { legacyHost, origin } = {},
  win = typeof window === 'undefined' ? undefined : window,
  loadPaths = () => import('./legacyPaths.js').then((m) => m.LEGACY_PATHS),
) {
  if (!legacyHost || !win?.location || !win.history?.replaceState) return null
  const { pathname, search, hash } = win.location
  if (hash && hash !== '#' && hash !== '#/') return null
  let base = '/'
  try {
    base = new URL(origin).pathname.replace(/\/?$/, '/')
  } catch {
    // No origin: the site is served at the root.
  }
  if (!pathname.startsWith(base)) return null
  const rest = `/${pathname.slice(base.length)}`
  if (rest === '/' || rest === '/index.html' || rest === '/404.html') return null
  const route = legacyRoute(`https://${legacyHost}${rest}${search}`, await loadPaths()) ?? rest
  if (route.startsWith('https://')) {
    win.location.replace(route)
    return route
  }
  const target = `${base}#${route}`
  win.history.replaceState(win.history.state, '', target)
  return target
}
