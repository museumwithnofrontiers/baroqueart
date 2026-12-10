import { buildAddress, parseSiteAddress, useCollectionTree } from '@museumwnf/viewer-core'
import { useData } from './data.js'

// The Exhibitions tree — exhibitions-root → exhibition → theme → page. Each
// exhibition is a website of its own now, a mini-site (inventory-app#2390):
// this site lists them and links to them. The package says where each one
// lives: an exhibition's, a theme's and a page's `url` on its mini-site, and
// an item's `on_display_in`, the exhibition pages that place it.

const { tr } = useData()

// The whole tree, read by the list and by the old exhibition addresses.
export const exhibitionsTree = useCollectionTree({ purpose: 'exhibitions-root', entity: 'collections' })

/**
 * A mini-site address in the page language, its first segment (ADR 009), built
 * by viewer-core's builder from the package's address; null without one.
 */
export function inLanguage(url, language) {
  if (!url) return null
  const address = parseSiteAddress(url)
  return buildAddress({ base: address?.base ?? url, path: address?.path ?? '/', lang: language || address?.lang || null })
}

/** An exhibition's, a theme's or a page's address on its mini-site, in the page language. */
export function exhibitionHref(collectionId, language) {
  return inLanguage(exhibitionsTree.byId.value.get(collectionId)?.url, language)
}

// What legacy's item sheet listed under "On display in › Exhibitions"
// (modules/database_item.php): every exhibition page that places the item,
// once per exhibition and theme, the first such page — as the package lists
// them — with the exhibition's and the theme's titles.
export function exhibitionLinksForItem(record) {
  const title = (id) => tr('collections', id).title ?? exhibitionsTree.byId.value.get(id)?.internal_name ?? ''
  return (record?.on_display_in ?? []).map((link) => ({
    url: link.url,
    label: title(link.exhibition_id),
    // Legacy's link read "Exhibition | *Theme*": the theme's title too.
    theme: title(link.theme_id),
  }))
}
