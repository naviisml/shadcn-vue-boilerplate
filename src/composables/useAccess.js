// composables/useAccess.js
import { unref } from "vue"

export const useAccess = (access = {}) => {
  const matchAccess = (key, granted) => {
    const parts = key.split(".")
    for (let i = 1; i <= parts.length; i++) {
	  const prefix = parts.slice(0, i).join(".")
	  if (granted[`${prefix}.*`] || granted[prefix]) return true
    }
    return granted["*"] || false
  }

  const hasSomeAccess = (...keys) =>
    keys.some(key => matchAccess(key, unref(access) || {}))

  const hasAccess = (...keys) =>
    keys.every(key => matchAccess(key, unref(access) || {}))

  return {
    hasAccess,
    hasSomeAccess,
  }
}