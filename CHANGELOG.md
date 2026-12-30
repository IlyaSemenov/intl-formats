# intl-formats

## 3.0.0

### Major Changes

- d0e159a: Date formatters accept `Temporal.Instant`, `Temporal.Plain*`, and objects from date libraries.
  Custom implementations of `DateFormatFn` must accept these values too.
- b7eae1c: Publish the package as ESM only; Node.js can still load it with `require()`.
- e877696: Number formatters accept objects whose `valueOf()` returns a number, a bigint, or a number string, such as `Decimal` from `decimal.js`.
  Remove the type argument from `createNumberFormat` and `createNumberFormatFactory`.
  If your object only implements `toString()`, pass `String(value)`.
- dc65a11: Set the minimum supported versions to Node.js 24, Bun 1.4, and TypeScript 6.0.

### Minor Changes

- bf3b89f: Add `createDurationFormat` and `createDurationFormatFactory` for formatting durations.
- f16a3f4: Allow creating a formatter factory with options only, such as `createDateFormatFactory({ timeZone: "UTC" })`.
- 9900691: Accept `Intl.Locale` objects as locales.
- 9900691: Accept readonly arrays of locales, such as `navigator.languages`.

### Patch Changes

- a74e024: Fix `Parameters` of `createDateFormat` and `createNumberFormat` missing the locale.
- d78496a: Mark the package as side-effect free, so that bundlers can drop its unused exports.

## 2.3.0

### Minor Changes

- 5b58b05: Add function overloads to allow calling with options only (without specifying locales).

## 2.2.0

### Minor Changes

- ab74a47: Support custom number types, such as `Decimal` from `decimal.js`.

## 2.1.1

### Patch Changes

- 42334ba: Remove `"engines"` from `package.json`.

## 2.1.0

### Minor Changes

- 5bf39b3: Support string argument for `formatNumber`.

## 2.0.0

### Major Changes

- 5793b7f: Rename package to `intl-formats`, support `Intl.DateTimeFormat` and `Intl.NumberFormat`.

## 1.0.0

### Major Changes

- d702787: Initial release.
