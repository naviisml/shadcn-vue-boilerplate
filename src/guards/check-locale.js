import { store } from "@/store"

export default async (to, from, next) => {
  const locale = store.getters["locale/locale"]

  store.dispatch("locale/setLocale", locale)
			
  next()
}
