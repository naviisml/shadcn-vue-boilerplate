import { reactive } from "vue"

export function useCookie() {
  function assign(target, ...sources) {
    for (const source of sources) {
      for (const key in source) {
        target[key] = source[key]
      }
    }
    return target
  }

  const defaultConverter = {
    read(value) {
      if (value[0] === '"') {
        value = value.slice(1, -1)
      }
      return value.replace(/(%[\dA-F]{2})+/gi, decodeURIComponent)
    },
    write(value) {
      return encodeURIComponent(value).replace(
        /%(2[346BF]|3[AC-F]|40|5[BDE]|60|7[BCD])/g,
        decodeURIComponent
      )
    }
  }

  const defaultAttributes = reactive({ path: "/" })

  function set(name, value, attributes = {}) {
    if (typeof document === "undefined") {
      return
    }

    attributes = assign({}, defaultAttributes, attributes)

    if (typeof attributes.expires === "number") {
      attributes.expires = new Date(Date.now() + attributes.expires * 864e5)
    }
    if (attributes.expires) {
      attributes.expires = attributes.expires.toUTCString()
    }

    name = encodeURIComponent(name)
      .replace(/%(2[346B]|5E|60|7C)/g, decodeURIComponent)
      .replace(/[()]/g, escape)

    let stringifiedAttributes = ""
    for (const attributeName in attributes) {
      if (!attributes[attributeName]) {
        continue
      }

      stringifiedAttributes += "; " + attributeName

      if (attributes[attributeName] === true) {
        continue
      }

      stringifiedAttributes += "=" + attributes[attributeName].split(";")[0]
    }

    document.cookie = name + "=" + defaultConverter.write(value, name) + stringifiedAttributes
  }

  function get(name) {
    if (typeof document === "undefined" || (arguments.length && !name)) {
      return
    }

    const cookies = document.cookie ? document.cookie.split("; ") : []
    const jar = {}
    for (const cookie of cookies) {
      const parts = cookie.split("=")
      const value = parts.slice(1).join("=")

      try {
        const found = decodeURIComponent(parts[0])
        jar[found] = defaultConverter.read(value, found)

        if (name === found) {
          return jar[name]
        }
      } catch (e) {
        console.error(e)
      }
    }

    return name ? jar[name] : jar
  }

  function remove(name, attributes = {}) {
    set(name, "", assign({}, attributes, { expires: -1 }))
  }

  function withAttributes(attributes) {
    return {
      set: (name, value) => set(name, value, assign({}, defaultAttributes, attributes)),
      get,
      remove: (name) => remove(name, assign({}, defaultAttributes, attributes)),
    }
  }

  function withConverter(converter) {
    const customConverter = assign({}, defaultConverter, converter)

    function customSet(name, value, attributes = {}) {
      set(name, customConverter.write(value), attributes)
    }

    function customGet(name) {
      return get(name, customConverter.read)
    }

    return {
      set: customSet,
      get: customGet,
      remove,
    }
  }

  return {
    set,
    get,
    remove,
    withAttributes,
    withConverter,
  }
}
