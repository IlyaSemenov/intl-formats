import {
  createGermanDateFormat,
  createGermanNumberFormat,
  Decimal,
  formatDate,
  formatNumber,
} from "./formats.ts"

console.log(
  JSON.stringify({
    date: formatDate("2022-02-01"),
    number: formatNumber(12345),
    factoryDate: createGermanDateFormat({ dateStyle: "medium" })(0),
    decimal: createGermanNumberFormat()(new Decimal("123.456")),
  }),
)
