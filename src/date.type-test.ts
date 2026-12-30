import { describe, expectTypeOf, test } from "bun:test"

import type { createDateFormat, createDateFormatFactory, DateFormatFn, Dateish } from "./date"

describe("Type tests for date formatting", () => {
  test("input types", () => {
    expectTypeOf<Date>().toExtend<Dateish>()
    expectTypeOf<number>().toExtend<Dateish>()
    expectTypeOf<string>().toExtend<Dateish>()
    expectTypeOf<Temporal.PlainDate>().toExtend<Dateish>()
    expectTypeOf<Temporal.Instant>().toExtend<Dateish>()

    expectTypeOf<boolean>().not.toExtend<Dateish>()
    expectTypeOf<null>().not.toExtend<Dateish>()
    expectTypeOf<{}>().not.toExtend<Dateish>()
    expectTypeOf<number[]>().not.toExtend<Dateish>()
  })

  test("returned types", () => {
    type CreateDateFormat = ReturnType<typeof createDateFormatFactory>
    expectTypeOf<ReturnType<typeof createDateFormat>>().toEqualTypeOf<DateFormatFn>()
    expectTypeOf<ReturnType<CreateDateFormat>>().toEqualTypeOf<DateFormatFn>()
  })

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
