import { store } from "@/store"

export default async (to, from, next) => {
  try {
    if (!store.getters["auth/check"] && store.getters["auth/token"]) {
      await store.dispatch("auth/fetchUser")
    }
  } catch (e) {
    console.error("Guard failed:", e)
  }

  next()
}
