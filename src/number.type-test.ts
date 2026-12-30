import { describe, expectTypeOf, test } from "bun:test"

import type {
  createNumberFormat,
  createNumberFormatFactory,
  NumberFormatFn,
  Numberish,
} from "./number"

describe("Type tests for number formatting", () => {
  test("input types", () => {
    expectTypeOf<number>().toExtend<Numberish>()
    expectTypeOf<bigint>().toExtend<Numberish>()
    expectTypeOf<string>().toExtend<Numberish>()
    expectTypeOf<{ valueOf(): number }>().toExtend<Numberish>()
    expectTypeOf<{ valueOf(): bigint }>().toExtend<Numberish>()
    expectTypeOf<{ valueOf(): string }>().toExtend<Numberish>()

    expectTypeOf<boolean>().not.toExtend<Numberish>()
    expectTypeOf<null>().not.toExtend<Numberish>()
    expectTypeOf<{}>().not.toExtend<Numberish>()
    expectTypeOf<number[]>().not.toExtend<Numberish>()
  })

  test("returned types", () => {
    type CreateNumberFormat = ReturnType<typeof createNumberFormatFactory>
    expectTypeOf<ReturnType<typeof createNumberFormat>>().toEqualTypeOf<NumberFormatFn>()
    expectTypeOf<ReturnType<CreateNumberFormat>>().toEqualTypeOf<NumberFormatFn>()
  })

  test("parameters of createNumberFormat", () => {
    type Args = Parameters<typeof createNumberFormat>
    expectTypeOf<["de", { useGrouping: false }]>().toExtend<Args>()
    expectTypeOf<[{ useGrouping: false }]>().toExtend<Args>()
  })

  test("parameters of createNumberFormatFactory", () => {
    type Args = Parameters<typeof createNumberFormatFactory>
    expectTypeOf<["de", { useGrouping: false }]>().toExtend<Args>()
    expectTypeOf<[{ useGrouping: false }]>().toExtend<Args>()
  })
})
