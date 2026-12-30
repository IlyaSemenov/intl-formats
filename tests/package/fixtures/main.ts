import {
  createGermanDateFormat,
  createGermanDurationFormat,
  createGermanNumberFormat,
  Decimal,
  formatDate,
  formatDuration,
  formatNumber,
} from "./formats.ts"

console.log(
  JSON.stringify({
    date: formatDate("2022-02-01"),
    number: formatNumber(12345),
    duration: formatDuration({ hours: 1, minutes: 30 }),
    factoryDate: createGermanDateFormat({ dateStyle: "medium" })(0),
    decimal: createGermanNumberFormat()(new Decimal("123.456")),
    factoryDuration: createGermanDurationFormat({ style: "long" })({ minutes: 30 }),
  }),
)
