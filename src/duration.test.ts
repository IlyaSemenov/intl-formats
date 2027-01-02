import { describe, expect, test } from "bun:test"

import { createDurationFormat, createDurationFormatFactory } from "./duration"

describe("createDurationFormat", () => {
  test("formats", () => {
    const format1 = createDurationFormat("en", { style: "long" })
    const format2 = createDurationFormat("en", { style: "digital" })
    expect(format1({ hours: 1, minutes: 30 })).toBe("1 hour, 30 minutes")
    expect(format2({ hours: 1, minutes: 30 })).toBe("1:30:00")
  })

  test("input types", () => {
    const format = createDurationFormat("en", { style: "long" })
    expect(format({ minutes: 90 })).toBe("90 minutes")
    expect(format(Temporal.Duration.from({ hours: 1, minutes: 30 }))).toBe("1 hour, 30 minutes")
  })

  test("locales", () => {
    const formatEn = createDurationFormat("en", { style: "long" })
    expect(formatEn({ minutes: 30 })).toBe("30 minutes")

    const formatDe = createDurationFormat("de", { style: "long" })
    expect(formatDe({ minutes: 30 })).toBe("30 Minuten")
  })

  test("locale object", () => {
    const format = createDurationFormat(new Intl.Locale("de"), { style: "long" })
    expect(format({ minutes: 30 })).toBe("30 Minuten")
  })

  test("locale list", () => {
    const locales: readonly string[] = ["xx", "de"]
    const format = createDurationFormat(locales, { style: "long" })
    expect(format({ minutes: 30 })).toBe("30 Minuten")
  })

  test("locale function", () => {
    let locale = "en"
    const format = createDurationFormat(() => locale, { style: "long" })
    expect(format({ minutes: 30 })).toBe("30 minutes")
    locale = "de"
    expect(format({ minutes: 30 })).toBe("30 Minuten")
  })

  test("default locale", () => {
    const format = createDurationFormat()
    expect(format({ minutes: 30 })).toBeTypeOf("string") // Depends on the user's locale, so not checking particular format.
  })

  test("options only", () => {
    const format = createDurationFormat({ style: "digital" })
    // Depends on the user's locale, so comparing with `Intl` itself.
    expect(format({ minutes: 30 })).toBe(
      new Intl.DurationFormat(undefined, { style: "digital" }).format({ minutes: 30 }),
    )
  })

  test("polyfill loaded after the module", () => {
    const intl = Intl as { DurationFormat: unknown }
    const original = intl.DurationFormat
    intl.DurationFormat = class {
      format() {
        return "polyfill"
      }
    }
    try {
      expect(createDurationFormat("en")({ minutes: 30 })).toBe("polyfill")
    } finally {
      intl.DurationFormat = original
    }
  })
})

describe("createDurationFormatFactory", () => {
  test("locale", () => {
    const createDurationFormat = createDurationFormatFactory("de")
    const format1 = createDurationFormat({ style: "long" })
    const format2 = createDurationFormat({ style: "digital" })
    expect(format1({ minutes: 30 })).toBe("30 Minuten")
    expect(format2({ minutes: 30 })).toBe("0:30:00")
  })

  test("locale object", () => {
    const createDurationFormat = createDurationFormatFactory(new Intl.Locale("de"))
    const format = createDurationFormat({ style: "long" })
    expect(format({ minutes: 30 })).toBe("30 Minuten")
  })

  test("locale list", () => {
    const locales: readonly string[] = ["xx", "de"]
    const createDurationFormat = createDurationFormatFactory(locales)
    const format = createDurationFormat({ style: "long" })
    expect(format({ minutes: 30 })).toBe("30 Minuten")
  })

  test("locale function", () => {
    let locale = "en"
    const createDurationFormat = createDurationFormatFactory(() => locale, { style: "long" })
    const format = createDurationFormat()
    expect(format({ minutes: 30 })).toBe("30 minutes")
    locale = "de"
    expect(format({ minutes: 30 })).toBe("30 Minuten")
  })

  test("default options", () => {
    const createDurationFormat = createDurationFormatFactory("de", {
      style: "long",
      minutesDisplay: "always",
    })
    const format1 = createDurationFormat()
    const format2 = createDurationFormat({ style: "short" })
    expect(format1({ minutes: 0 })).toBe("0 Minuten")
    expect(format2({ minutes: 0 })).toBe("0 Min.")
  })

  test("default locale", () => {
    const createDurationFormat = createDurationFormatFactory()
    const format = createDurationFormat({ style: "long" })
    expect(format({ minutes: 30 })).toBeTypeOf("string") // Depends on the user's locale, so not checking particular format.
  })

  test("options only", () => {
    const createDurationFormat = createDurationFormatFactory({ minutesDisplay: "always" })
    const format = createDurationFormat({ style: "long" })
    // Depends on the user's locale, so comparing with `Intl` itself.
    expect(format({ minutes: 0 })).toBe(
      new Intl.DurationFormat(undefined, { minutesDisplay: "always", style: "long" }).format({
        minutes: 0,
      }),
    )
  })
})
