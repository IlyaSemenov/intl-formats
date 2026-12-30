// Exports values with inferred types, so that the declarations emitted for this module must name the types of the package.

import type { Numberish } from "intl-formats"
import {
  createDateFormat,
  createDateFormatFactory,
  createDurationFormat,
  createDurationFormatFactory,
  createNumberFormat,
  createNumberFormatFactory,
} from "intl-formats"

export class Decimal {
  private readonly digits: string

  constructor(digits: string) {
    this.digits = digits
  }

  toString() {
    return this.digits
  }
}

export const formatDate = createDateFormat("de", { dateStyle: "medium", timeZone: "UTC" })
export const formatNumber = createNumberFormat("de", { minimumFractionDigits: 2 })
export const formatDuration = createDurationFormat("de", { style: "digital" })

export const createGermanDateFormat = createDateFormatFactory("de", { timeZone: "UTC" })
export const createGermanNumberFormat = createNumberFormatFactory<Numberish | Decimal>("de")
export const createGermanDurationFormat = createDurationFormatFactory("de")
