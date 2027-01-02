import { describe, expect, test } from "bun:test"

import { createNumberFormat, createNumberFormatFactory } from "./number"

describe("createNumberFormat", () => {
  test("formats", () => {
    const format1 = createNumberFormat("en", { minimumFractionDigits: 2 })
    const format2 = createNumberFormat("en", { minimumFractionDigits: 4 })
    expect(format1(12345)).toBe("12,345.00")
    expect(format2(12345)).toBe("12,345.0000")
  })

  test("input types", () => {
    const format = createNumberFormat("en", { minimumFractionDigits: 2 })
    expect(format(12345)).toBe("12,345.00")
    expect(format(12345678901234567890123456789n)).toBe("12,345,678,901,234,567,890,123,456,789.00")
    expect(format("12345678901234567890123456789.56789")).toBe(
      "12,345,678,901,234,567,890,123,456,789.568",
    )
    expect(format({ valueOf: () => "12345678901234567890.12" })).toBe(
      "12,345,678,901,234,567,890.12",
    )
  })

  test("locales", () => {
    const formatEn = createNumberFormat("en", { minimumFractionDigits: 2 })
    expect(formatEn(12345)).toBe("12,345.00")

    const formatDe = createNumberFormat("de", { minimumFractionDigits: 2 })
    expect(formatDe(12345)).toBe("12.345,00")
  })

  test("locale object", () => {
    const format = createNumberFormat(new Intl.Locale("de"), { minimumFractionDigits: 2 })
    expect(format(12345)).toBe("12.345,00")
  })

  test("locale list", () => {
    const locales: readonly string[] = ["xx", "de"]
    const format = createNumberFormat(locales, { minimumFractionDigits: 2 })
    expect(format(12345)).toBe("12.345,00")
  })

  test("locale function", () => {
    let locale = "en"
    const format = createNumberFormat(() => locale, { minimumFractionDigits: 2 })
    expect(format(12345)).toBe("12,345.00")
    locale = "de"
    expect(format(12345)).toBe("12.345,00")
  })

  test("default locale", () => {
    const format = createNumberFormat()
    expect(format(12345)).toBeTypeOf("string") // Depends on the user's locale, so not checking particular format.
  })

  test("options only", () => {
    const format = createNumberFormat({ minimumFractionDigits: 2 })
    expect(format(12345)).toBeTypeOf("string") // Depends on the user's locale, so not checking particular format.
  })
})

describe("createNumberFormatFactory", () => {
  test("locale", () => {
    const createNumberFormat = createNumberFormatFactory("de")
    const format1 = createNumberFormat({ minimumFractionDigits: 2 })
    const format2 = createNumberFormat({ minimumFractionDigits: 4 })
    expect(format1(12345)).toBe("12.345,00")
    expect(format2(12345)).toBe("12.345,0000")
  })

  test("locale object", () => {
    const createNumberFormat = createNumberFormatFactory(new Intl.Locale("de"))
    const format = createNumberFormat({ minimumFractionDigits: 2 })
    expect(format(12345)).toBe("12.345,00")
  })

  test("locale list", () => {
    const locales: readonly string[] = ["xx", "de"]
    const createNumberFormat = createNumberFormatFactory(locales)
    const format = createNumberFormat({ minimumFractionDigits: 2 })
    expect(format(12345)).toBe("12.345,00")
  })

  test("locale function", () => {
    let locale = "en"
    const createNumberFormat = createNumberFormatFactory(() => locale, { minimumFractionDigits: 2 })
    const format = createNumberFormat()
    expect(format(12345)).toBe("12,345.00")
    locale = "de"
    expect(format(12345)).toBe("12.345,00")
  })

  test("default options", () => {
    const createNumberFormat = createNumberFormatFactory("de", {
      minimumFractionDigits: 2,
      useGrouping: false,
    })
    const format1 = createNumberFormat()
    const format2 = createNumberFormat({ minimumFractionDigits: 4 })
    expect(format1(12345)).toBe("12345,00")
    expect(format2(12345)).toBe("12345,0000")
  })

  test("default locale", () => {
    const createNumberFormat = createNumberFormatFactory()
    const format = createNumberFormat({ minimumFractionDigits: 2 })
    expect(format(12345)).toBeTypeOf("string") // Depends on the user's locale, so not checking particular format.
  })

  test("options only", () => {
    const createNumberFormat = createNumberFormatFactory({ useGrouping: false })
    const format = createNumberFormat({ minimumFractionDigits: 2 })
    // Depends on the user's locale, so comparing with `Intl` itself.
    expect(format(12345)).toBe(
      new Intl.NumberFormat(undefined, { useGrouping: false, minimumFractionDigits: 2 }).format(
        12345,
      ),
    )
  })
})
