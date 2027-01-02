import { describe, expect, test } from "bun:test"
import { runInNewContext } from "node:vm"

import { mergeFormatOptions, resolveFormatArgs } from "./format-args"

describe("resolveFormatArgs", () => {
  const options = { dateStyle: "medium" }

  test.each([
    ["string", "de"],
    ["Intl.Locale", new Intl.Locale("de")],
    ["array", ["de", new Intl.Locale("en")]],
    ["undefined", undefined],
    ["function", () => "de"],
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

describe("mergeFormatOptions", () => {
  test("overrides default options one by one", () => {
    expect(
      mergeFormatOptions({ style: "long", numberingSystem: "latn" }, { style: "short" }),
    ).toEqual({ style: "short", numberingSystem: "latn" })
  })

  test("default options only", () => {
    expect(mergeFormatOptions({ style: "long" }, undefined)).toEqual({ style: "long" })
  })

  test("without default options", () => {
    const options = { style: "short" }
    expect(mergeFormatOptions(undefined, options)).toBe(options)
    expect(mergeFormatOptions(undefined, undefined)).toBeUndefined()
  })
})
