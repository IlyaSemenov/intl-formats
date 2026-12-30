import { describe, expectTypeOf, test } from "bun:test"

import type { createDateFormatFactory } from "./date"

describe("Type tests for date formatting", () => {
  test("parameters of createDateFormatFactory", () => {
    expectTypeOf<Parameters<typeof createDateFormatFactory>>().toEqualTypeOf<
      [locales?: Intl.LocalesArgument, factoryOptions?: Intl.DateTimeFormatOptions]
    >()
  })
})
