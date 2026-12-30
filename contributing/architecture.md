# Architecture

intl-formats turns the `Intl` formatters into plain functions: a caller sets the locale and the options once, and gets a function that takes only a value.

## Structure

- Each formatter is a module of its own in `src/` that wraps one `Intl` class.
- The formatter modules do not depend on each other.
- `src/format-args.ts` tells the locales and the options apart for all of them.
- Every formatter module follows the shared contract below: apply a change of the contract to all of them.
- `src/index.ts` exports everything that the formatter modules export.
- The package has no dependencies and uses only standard JavaScript APIs, so that it runs in browsers as well as on Node.js and Bun.

## Shared contract

### `create*Format`

- Accepts locales, optionally followed by format options, or format options alone.
  A string, an `Intl.Locale` object, an array, or `undefined` in the first position supplies the locales.
  Any other first argument supplies the options.
- Passes the locales and the options to `Intl` unchanged, so `Intl` chooses the default locale and rejects invalid options.
- Creates the `Intl` object once, and the returned function reuses it: creating the object can cost many times more than formatting a value, such as on Node.js.

### `create*FormatFactory`

- Fixes the locales and, optionally, default options.
- The options of a formatter override the default options of its factory one by one.

### Types

- A module whose exported signatures use `Intl` types newer than ES5 must load their TypeScript library with a `/// <reference lib="…" preserve="true" />` directive, so that the declarations compile for a consumer with an older `lib`.

### Formatted text

- The text comes from the locale data of the runtime and can differ between runtimes.
- Do not promise an exact text in the API.
- In tests, compare a text that differs between runtimes with the output of `Intl` itself.

## Formatters

- [Dates](architecture/date.md): `src/date.ts`, wraps `Intl.DateTimeFormat`.
- [Numbers](architecture/number.md): `src/number.ts`, wraps `Intl.NumberFormat`.
