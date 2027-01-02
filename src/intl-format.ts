import type { FormatLocales } from "./format-args"

/**
 * Maximum number of `Intl` objects that a formatter with a locale function keeps.
 *
 * It limits the memory when the function returns arbitrary locales, such as those of the `Accept-Language` header.
 */
export const maxCachedIntlFormats = 100

/**
 * Create a function that returns the `Intl` object for the current locales.
 *
 * For fixed locales, it creates the object immediately.
 * For a locale function, it calls that function every time, and creates an object when the locales are not in the cache.
 */
export function createIntlFormatGetter<IntlFormat>(
  locales: FormatLocales,
  createIntlFormat: (locales: Intl.LocalesArgument) => IntlFormat,
): () => IntlFormat {
  if (typeof locales !== "function") {
    const intlFormat = createIntlFormat(locales)
    return () => intlFormat
  }

  // Cached by locale rather than only the last one: see contributing/decisions/formatting/cache-by-locale.md.
  const cache = new Map<string, IntlFormat>()

  return function getIntlFormat() {
    const currentLocales = locales()
    // Compare by text, so that new but equal arrays and `Intl.Locale` objects reuse an object.
    const key = String(currentLocales)
    let intlFormat = cache.get(key)
    if (intlFormat === undefined) {
      intlFormat = createIntlFormat(currentLocales)
      if (cache.size >= maxCachedIntlFormats) {
        cache.clear()
      }
      cache.set(key, intlFormat)
    }
    return intlFormat
  }
}
