import { describe, expect, test } from "bun:test"
import { runInNewContext } from "node:vm"

import { resolveFormatArgs } from "./format-args"

describe("resolveFormatArgs", () => {
  const options = { dateStyle: "medium" }

  test.each([
    ["string", "de"],
    ["Intl.Locale", new Intl.Locale("de")],
    ["array", ["de", new Intl.Locale("en")]],
    ["undefined", undefined],
  ])("locales: %s", (_, locales) => {
    expect(resolveFormatArgs([locales, options])).toEqual([locales, options])
    expect(resolveFormatArgs([locales])).toEqual([locales, undefined])
  })

  test("locale object from another realm", () => {
    const locale = runInNewContext(`new Intl.Locale("de")`) as Intl.Locale
    expect(locale).not.toBeInstanceOf(Intl.Locale)
    expect(resolveFormatArgs([locale, options])).toEqual([locale, options])
  })

  test("options only", () => {
    expect(resolveFormatArgs([options])).toEqual([undefined, options])
  })

  test("no arguments", () => {
    expect(resolveFormatArgs([])).toEqual([undefined, undefined])
  })
})
