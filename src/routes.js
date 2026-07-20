import HomePage from "./pages/HomePage.vue"

// Load all module route definitions
const modules = import.meta.glob("@/modules/**/routes.js", { eager: true })

const defaultRoutes = [
  {
    path: "/",
    name: "home",
    component: HomePage,
    meta: {
      layout: "MinimalLayout",
    },
  },
]

/**
 * Recursively merge route groups by `group` property.
 * If child names overlap, module routes override base children.
 */
const mergeGroupsRecursively = (moduleGroups) => {
  const merged = [
    ...defaultRoutes
  ]

  for (const mod of moduleGroups) {
    const groupName = mod.group
    if (!groupName) {
      // no group, push as standalone route
      merged.push(mod)
      continue
    }

    // find matching group by name
    const existingIndex = merged.findIndex(r => r.group === groupName)
    if (existingIndex === -1) {
      merged.push(mod)
    } else {
      const existing = merged[existingIndex]

      // merge children — module children overwrite by name
      const mergedChildren = [
        ...(existing.children ?? []),
        ...(mod.children ?? [])
      ].reduce((acc, child) => {
        const idx = acc.findIndex(c => c.name === child.name)
        if (idx !== -1) acc[idx] = child
        else acc.push(child)
        return acc
      }, [])

      merged[existingIndex] = {
        ...existing,
        ...mod, // module may override base meta or path
        children: mergedChildren
      }
    }
  }

  return merged
}

/**
 * Build the full route list dynamically
 */
export const buildRoutes = () => {
  const excludedModules = [] // example list

  const moduleRoutes = Object.entries(modules)
    .filter(([path]) => {
      // Extract module folder name from path
      // "@/modules/auth/routes.js" -> "auth"
      const match = path.match(/@\/modules\/([^/]+)\//)
      const moduleName = match?.[1]

      return !excludedModules.includes(moduleName)
    })
    .map(([, mod]) => mod.default)
    .flat()
    .filter(Boolean)

  return mergeGroupsRecursively(moduleRoutes)
}

// Export the built routes
export const routes = buildRoutes()
