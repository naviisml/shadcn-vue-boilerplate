import { createI18n } from "vue-i18n"

export const appLocale = window?.config?.appLocale ?? "en_US"

// the i18n instance
export const i18n = createI18n({
  warnHtmlMessage: false,
  legacy: false,
  globalInjection: true,
  fallbackLocale: appLocale,
  locale: appLocale,
  messages: loadMessages()
})

/**
 * Load the locale messages
 *
 * @return  {boolean}
 */
export function loadMessages() {
  const rootFiles = import.meta.glob("@/languages/*/*.json", { eager: true, import: "default" })
  const moduleFiles = import.meta.glob("@/modules/**/languages/*/*.json", { eager: true, import: "default" })

  const files = { ...rootFiles, ...moduleFiles }

  const translations = {}

  for (const file in files) {
    const parts = file.split("/")

    const locale = parts[parts.length - 2]                   // e.g. "en"
    const filename = parts[parts.length - 1].replace(".json", "")  // e.g. "common"

    // Ensure locale object exists
    translations[locale] = translations[locale] || {}

    const moduleIndex = parts.indexOf("modules")

    if (moduleIndex !== -1) {
      const moduleName = parts[moduleIndex + 1] // e.g. "users"

      // Ensure module exists
      translations[locale][moduleName] = translations[locale][moduleName] || {}

      // Assign messages
      translations[locale][moduleName][filename] = files[file]

    } else {
      // Root language file
      translations[locale][filename] = files[file]
    }
  }

  return translations
}
