import { computed } from "vue"
import { useRouter } from "vue-router"

export function useRoutes() {
  const router = useRouter()

  const routes = computed(() => router.getRoutes())

  function toArray(value) {
    if (!value) return []
    return Array.isArray(value) ? value : [value]
  }

  /**
   * Prefix matcher with support for:
   * - "*" → deep match
   * - "%" → single segment match
   */
  function matchesPrefix(route, prefixes) {
    if (!route.name) return false

    return prefixes.some(prefix => {
      // % → only next segment (no "." or "-")
      if (prefix.endsWith("%")) {
        const base = prefix.slice(0, -1)

        if (!route.name.startsWith(base)) return false

        const rest = route.name.slice(base.length)

        return (
          rest.length > 0 &&
          !rest.includes(".") &&
          !rest.includes("-")
        )
      }

      // * → deep match
      if (prefix.endsWith("*")) {
        const base = prefix.slice(0, -1)
        return route.name.startsWith(base)
      }

      // default → startsWith
      return route.name.startsWith(prefix)
    })
  }

  /**
   * Name matcher (exact + children)
   */
  function matchesName(route, names) {
    if (!route.name) return false

    return names.some(name =>
      route.name === name
    )
  }

  /**
   * Group matcher (self + parent)
   */
  function matchesGroup(route, groups) {
    return groups.some(group =>
      route.meta?.group === group ||
      route.parent?.meta?.group === group
    )
  }

  /**
   * Main getter (OR logic)
   */
  function getRoutes({ name, prefix, group } = {}) {
    const names = toArray(name)
    const prefixes = toArray(prefix)
    const groups = toArray(group)

    return routes.value.filter(route => {
      if (!route.name) return false

      // no filters → return all
      if (!names.length && !prefixes.length && !groups.length) {
        return true
      }

      const nameMatch = names.length
        ? matchesName(route, names)
        : false

      const prefixMatch = prefixes.length
        ? matchesPrefix(route, prefixes)
        : false

      const groupMatch = groups.length
        ? matchesGroup(route, groups)
        : false

      return nameMatch || prefixMatch || groupMatch
    })
  }

  return {
    routes,
    getRoutes,
  }
}