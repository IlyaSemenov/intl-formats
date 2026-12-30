// Uses the emitted declarations of the consumer. Keep each call under `@ts-expect-error` on one line, so that the directive covers its error.

import type { Decimal } from "../declarations/formats.js"
import { createGermanNumberFormat, formatDate, formatNumber } from "../declarations/formats.js"

declare const decimal: Decimal

const text: string = formatDate(new Date())
void text
formatNumber(12345n)
createGermanNumberFormat({ minimumFractionDigits: 2 })(decimal)

// @ts-expect-error The default number types do not include custom ones.
formatNumber(decimal)

// @ts-expect-error A boolean is not a date.
formatDate(true)
