import { createApp } from "vue"

import App from "./App.vue"
import { i18n } from "@/plugins/i18n"
import { router } from "@/router.js"
import { store } from "@/store.js"

import "./plugins/axios.js"

import "./css/app.css"

export const appInstance = () => {
  return createApp(App)
    .use(router)
    .use(store)
    .use(i18n)
}

export const createAppInstance = (el) => {
  return appInstance()
    .mount(el) 
}

// Attach to global for iframe use
if (typeof window !== "undefined") {
  window.ThemePlugin = { createAppInstance }
}
