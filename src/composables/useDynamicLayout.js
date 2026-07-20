import { ref, computed } from "vue"
import { useRoute, useRouter } from "vue-router"

const layoutFiles = import.meta.glob("@/layouts/*.vue", { eager: true })

const resolveLayout = (key) => {
  const match = Object.keys(layoutFiles).find((p) =>
    p.endsWith(`/${key}.vue`)
  )
  return match ? layoutFiles[match].default : null
}

export const useDynamicLayout = () => {
  const route = useRoute()
  const router = useRouter()
  const loading = ref(true)

  const layoutComponent = computed(() => {
    const key = route.meta.layout || "stylesheet"
    return resolveLayout(key)
  })

  const setLoading = (state) => (loading.value = state)

  router.isReady().then(() => setLoading(false))
  router.beforeEach(() => setLoading(true))
  router.afterEach(() => setLoading(false))

  return { loading, layoutComponent, route }
}