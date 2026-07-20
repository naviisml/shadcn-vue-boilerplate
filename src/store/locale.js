import { i18n } from "@/plugins/i18n"

// state
export const state = {
  locale: localStorage.getItem("Accept-Language") || "en",
  locales: {
    "en": "English",
    "nl": "Nederlands",
  }
}

// getters
export const getters = {
  locale: state => state.locale,
  locales: state => state.locales
}

// mutations
export const mutations = {
  ["SET_LOCALE"] (state, { locale }) {
    if (!state.locales[locale]) {
      return false
    }

    // store state
    state.locale = locale

    // store cookie
    // localStorage.setItem("Accept-Language", state.locale, { sameSite: "Lax", secure: true })
    localStorage.setItem("Accept-Language", state.locale)

    // switch i18n locale
    i18n.global.locale.value = state.locale
  },
}

// actions
export const actions = {
  setLocale ({ commit }, payload) {
    commit("SET_LOCALE", payload)
  },
}

export const namespaced = true
