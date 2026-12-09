import { languageLabels, mwnfLinks, offeredLanguages, useDataPackage } from '@museumwnf/viewer-core'
import { DATABASE_QUERY_REFS, mwnfSocialLinks } from '@museumwnf/viewer-layout'
import { StandaloneGlobalDatabaseSearch, StandaloneShell } from '@museumwnf/viewer-layout/standalone'
import { DATABASE_SCOPE, databaseQuery } from './composables/database.js'

// The chrome is legacy's own pictures, kept in this repository under
// theme/assets/ (decision D7; theme/assets/SOURCES.md names where each one
// was taken from), handed to the layout as one map that Vite builds and
// fingerprints. The config below names a file by its path under theme/assets/.
const chrome = import.meta.glob('../theme/assets/**/*.{jpg,jpeg,png,gif,svg}', {
  eager: true, query: '?url', import: 'default',
})

// The whole declaration of this website. Before it mounts, the website reads
// nothing from its package but the manifest: the languages it offers, their
// labels and its name come from `manifest.site`, and every record is loaded
// by the route that reads it.

const { manifest } = useDataPackage()

// The languages the package declares for this site, kept where the item
// translations actually carry them. An item sheet may offer more — whatever
// languages the record itself carries — from its own switcher, without
// touching the site language.
const languages = offeredLanguages()

// A route says which section it belongs to (kebab-case, one per top-level
// menu entry); the shell reads it through viewer-core's `useSection()` to
// mark the active menu entry, rather than deriving it from the path.
const meta = (section, entities = []) => ({ section, entities })

// ADR 009: the records a route names (`<slug>-<short id>` in the address; the
// router hands the view the full UUID), and the entity each is found in. A
// collection is named by its title.
const ITEM_REF = { id: 'items' }
const PARTNER_REF = { id: 'partners' }
const COLLECTION = { entity: 'collections', name: 'title' }
const EXHIBITION_REFS = { exhibitionId: COLLECTION, themeId: COLLECTION }

// An address ADR 009 renamed: shared and bookmarked, it redirects, with its
// parameters and query.
const renamed = (path, name) => ({ path, redirect: (to) => ({ name, params: to.params, query: to.query, hash: to.hash }) })

export default {
  // The dataset package this website renders. Must match the alias in
  // vite.config.js and the dependency in package.json.
  datasetPackage: '@museumwnf/baroqueart-data',

  siteName: manifest.site?.names?.en ?? 'Baroque Art',

  // The deployed origin, read by `sourceUrl()` for the citation permalink and
  // the source credit's link. GitHub Pages serves this repo at
  // museumwithnofrontiers.github.io/<repo>, the same base path the build's BASE_PATH sets
  // in vite.config.js — this changes if the site ever moves to its own domain.
  site: { origin: 'https://museumwithnofrontiers.github.io/baroqueart' },

  // The legacy host this site replaces: once baroqueart.museumwnf.org points
  // here, an old address (`/database_item.php?id=object;BAR;…`,
  // `/pm_partner.php?id=…`, `/exhibitions/BAR/<folder>/`) opens the page it
  // names, from this site's own fixed list (src/legacyPaths.js, written with
  // scripts/legacy-paths.mjs; src/legacyAddresses.js, opened in main.js), with
  // the build's 404 page from vite.config.js. Until then it does nothing.
  // (Read from its address: a bare `a.b.c` string reads as a text key to the
  // texts check.)
  oldAddresses: {
    legacyHost: new URL('https://baroqueart.museumwnf.org').host,
    origin: 'https://museumwithnofrontiers.github.io/baroqueart',
  },

  // All pages are website-specific views (below) — no generic entity pages.
  features: {
    entities: [],
    // "Add to My Collection" under the item sheet's pictures (inventory-app #2427).
    myCollection: true,
  },

  languages,

  // The header's link to the global search (viewer-core `globalSearch`), which
  // starts narrowed to this site's records (`site=baroqueart`), as legacy's
  // Database did.
  globalSearch: { site: true },

  // viewer-layout's standalone family shell: legacy Discover Baroque Art's
  // chrome (index.php, dbaTemplates/, includes/header_bottom.php), read from
  // `standalone` below. Every text in this file is an entry of locales/,
  // extracted from legacy by inventory-app's `scripts/site-i18n`
  // (`extract:standalone`).
  shell: StandaloneShell,

  chrome,

  standalone: {
    // The logo links to the MWNF portal, as legacy's did.
    logo: {
      src: 'logo_bar_en.png',
      alt: 'baroqueart.identity.title',
      href: mwnfLinks.portal,
      print: 'logo_print.gif',
    },
    heading: 'baroqueart.identity.heading',
    headerLinks: [
      { label: 'baroqueart.nav.portal', href: mwnfLinks.portal },
      { label: 'baroqueart.nav.home', to: { name: 'home' }, on: 'inner' },
    ],
    banner: { home: 'banner.jpg', inner: 'banner_inside.jpg' },
    // libs/config.inc.php offers English only: no switcher.
    languages: false,
    copyright: 'baroqueart.footer.copyright',
    // The band above the footer on the home page (dbaTemplates/bottomSection1.php):
    // legacy's two words, its country names linked to the Partners page.
    sponsors: {
      on: 'home',
      columns: [{ width: 12, text: 'baroqueart.home.cooperation' }],
    },
    // The home page's two columns (dbaTemplates/leftLink.php, randomText.php):
    // the one side link, and the item of the day.
    home: {
      links: [
        { label: 'baroqueart.home.credits', href: mwnfLinks.credits },
      ],
      highlight: {
        // Any of the package's records with a picture of its own, the same all
        // day: the inventory names no featured records.
        list: 'random',
        heading: 'baroqueart.home.highlight',
        alsoKnownAs: 'baroqueart.home.alsoKnownAs',
        action: 'baroqueart.home.viewDescription',
        route: 'item',
        // Legacy's own picture of the day (libs/class.homepage_item.inc.php):
        // random_image/DBA_new/1.jpg to 75.jpg, a cycle of its own by the day
        // of the year, kept under theme/assets/.
        pictures: Array.from({ length: 75 }, (_, i) => `random_image/DBA_new/${i + 1}.jpg`),
        // Legacy's place line (dbaTemplates/randomText.php), as the package
        // composes it (`place_line`).
        place: (record, text) => text.place_line ?? '',
      },
    },
  },

  // The menu, in legacy's order (index.php, includes/header_bottom.php): each
  // label an entry name, the entry whose `section` matches the route's
  // `meta.section` marked active. My Collection leaves for the portal, as
  // legacy's did. It sits under the home page's picture, and above every
  // other page's band.
  navigation: {
    languages: languageLabels(languages),
    links: [
      { section: 'permanent-collection', label: 'baroqueart.nav.permanentCollection', to: { name: 'permanent-collection' } },
      { section: 'database', label: 'baroqueart.nav.database', to: { name: 'database' } },
      { section: 'exhibitions', label: 'baroqueart.nav.exhibitions', to: { name: 'exhibitions' } },
      { section: 'partners', label: 'baroqueart.nav.partners', to: { name: 'partners' } },
      { section: 'timeline', label: 'baroqueart.nav.timeline', to: { name: 'timeline' } },
      { label: 'baroqueart.nav.myCollection', href: mwnfLinks.myCollection, external: true },
    ],
    placement: ({ section }) => (section === 'home' ? 'after-banner' : 'before-banner'),
    // Legacy's footer links to the MWNF portal (includes/footer.php), in its
    // order; only Language Policy and Cookies open in a new tab, as on legacy.
    // The copyright line and the year follow (`standalone.copyright`).
    footerLinks: [
      { label: 'core.footer.aboutMwnf', href: mwnfLinks.about },
      { label: 'core.footer.contact', href: mwnfLinks.contact },
      { label: 'core.footer.legalNotice', href: mwnfLinks.legalNotice },
      { label: 'core.footer.credits', href: mwnfLinks.credits },
      { label: 'core.footer.languagePolicy', href: 'https://www.museumwnf.org/about/language-policy', external: true },
      { label: 'core.footer.cookies', href: mwnfLinks.cookies, external: true },
    ],
    // Legacy's six social-network icons, after the footer line.
    socialLinks: mwnfSocialLinks,
    // The title on each section's band (legacy's SectionTitle() per page).
    sectionTitles: {
      'permanent-collection': 'baroqueart.section.permanentCollection',
      database: 'baroqueart.section.database',
      partners: 'baroqueart.section.partners',
      timeline: 'baroqueart.nav.timeline',
      sponsors: 'baroqueart.sponsors.title',
      // mwnf_credit.php prints its own "Credits", the footer's word.
      credits: 'core.footer.credits',
    },
  },

  // The route map: every route named, kebab-case sections, the package id in
  // the path, and the page and every filter in the query. Each route declares
  // the entities its view reads, so the router loads them before the view is
  // created and no page renders against records that are not there yet.
  //
  // The 'home' name replaces viewer-core's generic home route.
  extraViews: [
    {
      path: '/',
      name: 'home',
      component: () => import('@museumwnf/viewer-layout/standalone').then((family) => family.StandaloneHome),
      meta: meta('home', ['items', 'countries']),
    },
    {
      path: '/permanent-collection',
      name: 'permanent-collection',
      component: () => import('./views/PermanentCollectionSearch.vue'),
      meta: meta('permanent-collection', ['items', 'countries', 'partners']),
    },
    {
      path: '/permanent-collection/results',
      name: 'permanent-collection-results',
      component: () => import('./views/PermanentCollectionResults.vue'),
      meta: meta('permanent-collection', ['items', 'countries', 'partners']),
    },
    {
      // The Database: the global search, narrowed to this site's records
      // (`StandaloneGlobalDatabaseSearch`); a switch opens it to every MWNF site.
      path: '/database',
      name: 'database',
      component: StandaloneGlobalDatabaseSearch,
      props: { scope: DATABASE_SCOPE },
      // Its index filters on the full UUIDs.
      meta: { ...meta('database'), queryRefs: DATABASE_QUERY_REFS },
    },
    {
      // The old results page's addresses, kept: the same search on the Database.
      path: '/database/results',
      name: 'database-results',
      redirect: (to) => ({ name: 'database', query: databaseQuery(to.query) }),
      meta: meta('database'),
    },
    {
      // hcr.php: the item's timeline window the item sheet opens, drawn alone
      // as legacy's window was.
      path: '/item/:id/timeline',
      name: 'item-timeline',
      component: () => import('./views/ItemTimeline.vue'),
      props: (route) => ({ id: decodeURIComponent(route.params.id) }),
      meta: { ...meta('timeline', ['items', 'timeline_events', 'countries']), bare: true, refs: ITEM_REF },
    },
    {
      path: '/timeline',
      name: 'timeline',
      component: () => import('./views/TimelineEntrance.vue'),
      // 'items' feeds the country list: legacy's lists the countries with
      // events and Baroque Art objects (composables/timeline.js). Without it,
      // a visit that starts here would list no country at all.
      meta: meta('timeline', ['timelines', 'timeline_events', 'countries', 'items']),
    },
    {
      path: '/timeline/results',
      name: 'timeline-results',
      component: () => import('./views/TimelineResults.vue'),
      // 'items' is read only to decide whether the gallery cross-link
      // appears (decision D1) — the results themselves are events.
      meta: meta('timeline', ['timelines', 'timeline_events', 'countries', 'items']),
    },
    {
      path: '/timeline/gallery',
      name: 'timeline-gallery',
      component: () => import('./views/TimelineGallery.vue'),
      // Same three entities the Permanent Collection results route reads:
      // this page renders the same row, scoped rather than re-described.
      meta: meta('timeline', ['items', 'countries', 'partners']),
    },
    {
      path: '/partners',
      name: 'partners',
      component: () => import('./views/PartnersEntrance.vue'),
      meta: meta('partners', ['items', 'partners', 'countries']),
    },
    {
      path: '/partners/results',
      name: 'partners-results',
      component: () => import('./views/PartnersResults.vue'),
      meta: meta('partners', ['partners', 'countries', 'partner_lists']),
    },
    {
      // Legacy's Local Sponsors page (atrium_sponsor_detail.php?id=BAR&flg=local),
      // opened from the Partners page. Website copy, not inventory data:
      // its rows come from legacy through the extraction, its logos from
      // theme/assets/sponsors.
      path: '/sponsors',
      name: 'sponsors',
      component: () => import('./views/SponsorsPage.vue'),
      meta: meta('sponsors'),
    },
    {
      path: '/partner/:id',
      name: 'partner',
      component: () => import('./views/PartnerDetail.vue'),
      props: (route) => ({ id: decodeURIComponent(route.params.id) }),
      meta: { ...meta('partners', ['partners', 'items', 'countries']), refs: PARTNER_REF },
    },
    {
      // Legacy's pm_museum_items.php / pm_institution_items.php: a partner's
      // objects or monuments.
      path: '/partner/:id/items',
      name: 'partner-items',
      component: () => import('./views/PartnerItems.vue'),
      props: (route) => ({ id: decodeURIComponent(route.params.id) }),
      meta: { ...meta('partners', ['partners', 'items', 'countries']), refs: PARTNER_REF },
    },
    {
      // Legacy's own credits page (mwnf_credit.php), which no menu entry
      // opens: other MWNF sites link to it. Its text is legacy's, extracted.
      path: '/credits',
      name: 'credits',
      component: () => import('./views/CreditsPage.vue'),
      meta: meta('credits'),
    },
    {
      // The Virtual Exhibitions' landing page (exhibitions/BAR/index.php) had
      // a frame of its own, which the page draws: the shell leaves it bare.
      path: '/exhibitions',
      name: 'exhibitions',
      component: () => import('./views/ExhibitionsEntrance.vue'),
      meta: { ...meta('exhibitions', ['collections']), bare: true },
    },
    // Each exhibition is a website of its own now (the package's `url`): the
    // addresses this site gave its pages lead there.
    {
      path: '/exhibition/:exhibitionId',
      name: 'exhibition',
      component: () => import('./views/ExhibitionMoved.vue'),
      props: true,
      meta: { ...meta('exhibitions', ['collections']), refs: EXHIBITION_REFS },
    },
    {
      path: '/exhibition/:exhibitionId/introduction',
      name: 'exhibition-introduction',
      component: () => import('./views/ExhibitionMoved.vue'),
      props: true,
      meta: { ...meta('exhibitions', ['collections']), refs: EXHIBITION_REFS },
    },
    {
      path: '/exhibition/:exhibitionId/theme/:themeId',
      name: 'exhibition-theme',
      component: () => import('./views/ExhibitionMoved.vue'),
      props: true,
      meta: { ...meta('exhibitions', ['collections']), refs: EXHIBITION_REFS },
    },
    {
      path: '/item/:id',
      name: 'item',
      component: () => import('./views/ItemDetail.vue'),
      props: (route) => ({ id: decodeURIComponent(route.params.id) }),
      // No single nav entry owns this page — it opens from the Permanent
      // Collection, the Database search and Exhibitions alike — but its own
      // full-text lookup is the Database entry, so that is the section it
      // carries (matching carpets' item route, itself under 'database').
      // 'timeline_events' decides whether the sheet offers the item's timeline.
      meta: { ...meta('database', ['items', 'collections', 'partners', 'countries', 'glossary', 'timeline_events']), refs: ITEM_REF },
    },
    // 3.x's exhibition addresses.
    renamed('/exhibitions/:exhibitionId', 'exhibition'),
    renamed('/exhibitions/:exhibitionId/introduction', 'exhibition-introduction'),
    renamed('/exhibitions/:exhibitionId/theme/:themeId', 'exhibition-theme'),
  ],

  // Its routes are the canonical ones; legacy's addresses are a fixed list
  // of their own (`oldAddresses` above).
  legacyRoutes: [],
}
