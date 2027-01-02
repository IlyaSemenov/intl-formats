import { describe, expect, mock, test } from "bun:test"

import { createIntlFormatGetter, maxCachedIntlFormats } from "./intl-format"

/**
 * Create a mock that returns a new object for each call, as the constructors of `Intl` do.
 */
function mockCreateIntlFormat() {
  return mock((locales: Intl.LocalesArgument) => ({ locales }))
}

describe("createIntlFormatGetter", () => {
  test("fixed locales", () => {
    const createIntlFormat = mockCreateIntlFormat()
    const getIntlFormat = createIntlFormatGetter("de", createIntlFormat)
    expect(createIntlFormat).toHaveBeenCalledTimes(1)
    expect(getIntlFormat()).toEqual({ locales: "de" })
    expect(getIntlFormat()).toBe(getIntlFormat())
    expect(createIntlFormat).toHaveBeenCalledTimes(1)
  })

  describe("locale function", () => {
    test("defers reading the locale and creating the object until the first use", () => {
      const getLocale = mock(() => "de")
      const createIntlFormat = mockCreateIntlFormat()
      const getIntlFormat = createIntlFormatGetter(getLocale, createIntlFormat)
      expect(getLocale).not.toHaveBeenCalled()
      expect(createIntlFormat).not.toHaveBeenCalled()
      getIntlFormat()
      expect(getLocale).toHaveBeenCalledTimes(1)
      expect(createIntlFormat).toHaveBeenCalledTimes(1)
    })

    test("reuses the object of each locale", () => {
      let locale = "de"
      const createIntlFormat = mockCreateIntlFormat()
      const getIntlFormat = createIntlFormatGetter(() => locale, createIntlFormat)
      const formatDe = getIntlFormat()
      locale = "en"
      const formatEn = getIntlFormat()
      expect(formatDe).toEqual({ locales: "de" })
      expect(formatEn).toEqual({ locales: "en" })

      expect(getIntlFormat()).toBe(formatEn)
      locale = "de"
      expect(getIntlFormat()).toBe(formatDe)
      expect(createIntlFormat).toHaveBeenCalledTimes(2)
    })

    test.each<[string, () => Intl.LocalesArgument, () => Intl.LocalesArgument]>([
      ["Intl.Locale", () => new Intl.Locale("de"), () => new Intl.Locale("en")],
      ["array", () => ["de", "en"], () => ["en", "de"]],
      ["undefined", () => undefined, () => "en"],
    ])("compares locales by value: %s", (_, getLocales1, getLocales2) => {
      let getLocales = getLocales1
      const getIntlFormat = createIntlFormatGetter(() => getLocales(), mockCreateIntlFormat())
      const format1 = getIntlFormat()
      expect(getIntlFormat()).toBe(format1)
      getLocales = getLocales2
      expect(getIntlFormat()).not.toBe(format1)
    })

    test("limits the number of cached objects", () => {
      let locale = "x-0"
      const createIntlFormat = mockCreateIntlFormat()
      const getIntlFormat = createIntlFormatGetter(() => locale, createIntlFormat)
      const format0 = getIntlFormat()
      for (let i = 1; i < maxCachedIntlFormats; i++) {
        locale = `x-${i}`
        getIntlFormat()
      }
      locale = "x-0"
      expect(getIntlFormat()).toBe(format0)

      locale = `x-${maxCachedIntlFormats}`
      getIntlFormat()
      locale = "x-0"
      expect(getIntlFormat()).not.toBe(format0)
    })
  })
})
