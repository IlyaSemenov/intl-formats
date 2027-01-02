import { describe, expect, test } from "bun:test"

import { createDateFormat, createDateFormatFactory } from "./date"

describe("createDateFormat", () => {
  test("formats", () => {
    const options2 = { dateStyle: "medium", timeStyle: "medium", timeZone: "UTC" } as const
    const format1 = createDateFormat("en", { dateStyle: "medium", timeZone: "UTC" })
    const format2 = createDateFormat("en", options2)
    expect(format1("2022-02-01")).toBe("Feb 1, 2022")
    // Runtimes join the English date and time differently, such as with ", " or " at ".
    expect(format2("2022-02-01")).toBe(
      new Intl.DateTimeFormat("en", options2).format(new Date("2022-02-01")),
    )
  })

  test("input types", () => {
    const format = createDateFormat("en", { dateStyle: "medium", timeZone: "UTC" })
    expect(format("2022-02-01")).toBe("Feb 1, 2022")
    expect(format(new Date("2022-02-01"))).toBe("Feb 1, 2022")
    expect(format(0)).toBe("Jan 1, 1970")
    expect(format({ valueOf: () => Date.UTC(2022, 1, 1) })).toBe("Feb 1, 2022")
  })

  test("date string without a time", () => {
    const format = createDateFormat("en", { dateStyle: "medium", timeZone: "America/New_York" })
    expect(format("2022-02-01")).toBe("Jan 31, 2022")
  })

  test("Temporal objects", () => {
    const format = createDateFormat("en", { dateStyle: "medium", timeZone: "America/New_York" })
    expect(format(Temporal.PlainDate.from("2022-02-01"))).toBe("Feb 1, 2022")
    expect(format(Temporal.Instant.from("2022-02-01T00:00Z"))).toBe("Jan 31, 2022")
  })

  test("locales", () => {
    const formatEn = createDateFormat("en", { dateStyle: "medium", timeZone: "UTC" })
    expect(formatEn("2022-02-01")).toBe("Feb 1, 2022")

    const formatDe = createDateFormat("de", { dateStyle: "medium", timeZone: "UTC" })
    expect(formatDe("2022-02-01")).toBe("01.02.2022")
  })

  test("locale object", () => {
    const format = createDateFormat(new Intl.Locale("de"), { dateStyle: "medium", timeZone: "UTC" })
    expect(format("2022-02-01")).toBe("01.02.2022")
  })

  test("locale list", () => {
    const locales: readonly string[] = ["xx", "de"]
    const format = createDateFormat(locales, { dateStyle: "medium", timeZone: "UTC" })
    expect(format("2022-02-01")).toBe("01.02.2022")
  })

  test("locale function", () => {
    let locale = "en"
    const format = createDateFormat(() => locale, { dateStyle: "medium", timeZone: "UTC" })
    expect(format("2022-02-01")).toBe("Feb 1, 2022")
    locale = "de"
    expect(format("2022-02-01")).toBe("01.02.2022")
  })

  test("default locale", () => {
    const format = createDateFormat()
    expect(format("2022-02-01")).toBeTypeOf("string") // Depends on the user's locale, so not checking particular format.
  })

  test("options only", () => {
    const format = createDateFormat({ dateStyle: "medium", timeZone: "UTC" })
    expect(format("2022-02-01")).toBeTypeOf("string") // Depends on the user's locale, so not checking particular format.
  })
})

describe("createDateFormatFactory", () => {
  test("locale", () => {
    const createDateFormat = createDateFormatFactory("de")
    const format1 = createDateFormat({ dateStyle: "medium", timeZone: "UTC" })
    const format2 = createDateFormat({ dateStyle: "medium", timeStyle: "medium", timeZone: "UTC" })
    expect(format1("2022-02-01")).toBe("01.02.2022")
    expect(format2("2022-02-01")).toBe("01.02.2022, 00:00:00")
  })

  test("locale object", () => {
    const createDateFormat = createDateFormatFactory(new Intl.Locale("de"))
    const format = createDateFormat({ dateStyle: "medium", timeZone: "UTC" })
    expect(format("2022-02-01")).toBe("01.02.2022")
  })

  test("locale list", () => {
    const locales: readonly string[] = ["xx", "de"]
    const createDateFormat = createDateFormatFactory(locales)
    const format = createDateFormat({ dateStyle: "medium", timeZone: "UTC" })
    expect(format("2022-02-01")).toBe("01.02.2022")
  })

  test("locale function", () => {
    let locale = "en"
    const createDateFormat = createDateFormatFactory(() => locale, { timeZone: "UTC" })
    const format = createDateFormat({ dateStyle: "medium" })
    expect(format("2022-02-01")).toBe("Feb 1, 2022")
    locale = "de"
    expect(format("2022-02-01")).toBe("01.02.2022")
  })

  test("default options", () => {
    const createDateFormat = createDateFormatFactory("de", {
      dateStyle: "medium",
      timeZone: "Asia/Tokyo",
    })
    const format1 = createDateFormat()
    const format2 = createDateFormat({ dateStyle: "short" })
    expect(format1("2022-02-01T20:00:00Z")).toBe("02.02.2022")
    expect(format2("2022-02-01T20:00:00Z")).toBe("02.02.22")
  })

  test("default locale", () => {
    const createDateFormat = createDateFormatFactory()
    const format = createDateFormat({ dateStyle: "medium", timeZone: "UTC" })
    expect(format("2022-02-01")).toBeTypeOf("string") // Depends on the user's locale, so not checking particular format.
  })

  test("options only", () => {
    const createDateFormat = createDateFormatFactory({ year: "numeric" })
    const format = createDateFormat({ month: "long", timeZone: "UTC" })
    // Depends on the user's locale, so comparing with `Intl` itself.
    expect(format("2022-02-01")).toBe(
      new Intl.DateTimeFormat(undefined, {
        year: "numeric",
        month: "long",
        timeZone: "UTC",
      }).format(new Date("2022-02-01")),
    )
  })
})
