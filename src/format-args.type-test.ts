import { describe, expectTypeOf, test } from "bun:test"

import type { FormatArgs } from "./format-args"

describe("FormatArgs", () => {
  type Options = { style?: string }

  test("options that can be undefined", () => {
    expectTypeOf<["de", Options | undefined]>().toExtend<FormatArgs<Options>>()
    expectTypeOf<[Options | undefined]>().toExtend<FormatArgs<Options>>()
  })
})
