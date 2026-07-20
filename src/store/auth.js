// auth.js
import { useCookie } from "@/composables/useCookie"

const Cookie = useCookie()

// state
export const state = {
  check: false,
  user: null,
  token: Cookie.get("Sanctum-Token") || null
}

// getters
export const getters = {
  check: state => state.check,
  user: state => state.user,
  token: state => state.token
}

// mutations
export const mutations = {
  SET_TOKEN(state, token) {
    state.token = token

    if (token) {
      Cookie.set("Sanctum-Token", token, { expires: 7 })
    } else {
      Cookie.remove("Sanctum-Token")
    }
  },

  SET_USER(state, user) {
    state.user = user
    state.check = !!user
  }
}

// actions
export const actions = {
  setToken({ commit }, { token }) {
    commit("SET_TOKEN", token)
  },

  setUser({ commit }, { user }) {
    commit("SET_USER", user)
  },

  async fetchUser({ dispatch }) {
    console.error('No login endpoint')
    // await me().then((data) => {
    //   dispatch("setUser", { user: data })
    // }).catch(async () => {
    //   await dispatch("logout")
    // })
  },

  async logout({ dispatch }) {
    try {
      console.error('No logout endpoint')
      // await logout()
    } catch (e) {
      console.error("Logout failed:", e)
    } finally {
      dispatch("setUser", { user: null })
      dispatch("setToken", { token: null })
    }
  },
}

export const namespaced = true