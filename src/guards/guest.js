import { store } from "@/store"

export default async (to, from, next) => {
  if (store.getters["auth/user"]) {
    return next({ name: "dashboard" })
  }

  next()
}
