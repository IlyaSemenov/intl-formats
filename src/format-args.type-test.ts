import { describe, expectTypeOf, test } from "bun:test"

import type { FormatArgs } from "./format-args"

describe("FormatArgs", () => {
  type Options = { style?: string }

  test("locale function", () => {
    expectTypeOf<[() => "de" | "en", Options]>().toExtend<FormatArgs<Options>>()
    expectTypeOf<[() => readonly string[]]>().toExtend<FormatArgs<Options>>()
    expectTypeOf<[() => Intl.Locale | undefined]>().toExtend<FormatArgs<Options>>()

    expectTypeOf<[() => number, Options]>().not.toExtend<FormatArgs<Options>>()
    expectTypeOf<[() => Promise<string>, Options]>().not.toExtend<FormatArgs<Options>>()
  })

  test("options that can be undefined", () => {
    expectTypeOf<["de", Options | undefined]>().toExtend<FormatArgs<Options>>()
    expectTypeOf<[Options | undefined]>().toExtend<FormatArgs<Options>>()
  })
})
