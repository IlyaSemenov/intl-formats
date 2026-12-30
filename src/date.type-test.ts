import { describe, expectTypeOf, test } from "bun:test"

import type { createDateFormat, createDateFormatFactory } from "./date"

describe("Type tests for date formatting", () => {
  test("parameters of createDateFormat", () => {
    type Args = Parameters<typeof createDateFormat>
    expectTypeOf<["de", { timeZone: "UTC" }]>().toExtend<Args>()
    expectTypeOf<[{ timeZone: "UTC" }]>().toExtend<Args>()
  })

  test("parameters of createDateFormatFactory", () => {
    type Args = Parameters<typeof createDateFormatFactory>
    expectTypeOf<["de", { timeZone: "UTC" }]>().toExtend<Args>()
    expectTypeOf<[{ timeZone: "UTC" }]>().toExtend<Args>()
  })
})
