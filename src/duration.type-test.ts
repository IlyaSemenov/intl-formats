import { describe, expectTypeOf, test } from "bun:test"

import { createDurationFormat, createDurationFormatFactory } from "./duration"

describe("Type tests for duration formatting", () => {
  test("input types", () => {
    const format = createDurationFormat("en")
    expectTypeOf(format({ hours: 1, minutes: 30 })).toBeString()
    expectTypeOf(format(new Temporal.Duration())).toBeString()

    // @ts-expect-error - runtimes without `Temporal` reject ISO strings
    format("PT1H30M")
    // @ts-expect-error - the units are plural
    format({ hour: 1 })
  })

  test("parameters of createDurationFormat", () => {
    type Args = Parameters<typeof createDurationFormat>
    expectTypeOf<["de", { style: "long" }]>().toExtend<Args>()
    expectTypeOf<[{ style: "long" }]>().toExtend<Args>()
  })

  test("parameters of createDurationFormatFactory", () => {
    type Args = Parameters<typeof createDurationFormatFactory>
    expectTypeOf<["de", { style: "long" }]>().toExtend<Args>()
    expectTypeOf<[{ style: "long" }]>().toExtend<Args>()
  })
})
