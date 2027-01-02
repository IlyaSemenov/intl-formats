# Architecture

intl-formats turns the `Intl` formatters into plain functions: a caller sets the locale, or a function that returns it, and the options once, and gets a function that takes only a value.

## Structure

- Each formatter is a module of its own in `src/` that wraps one `Intl` class.
- The formatter modules do not depend on each other.
- `src/format-args.ts` declares the arguments that all of them share, tells the locales and the options apart, and merges the options of a factory and a formatter.
- `src/intl-format.ts` creates the `Intl` object of a formatter, and keeps an object for each locale when the locale can change.
- Every formatter module follows the shared contract below: apply a change of the contract to all of them.
- `src/index.ts` exports everything that the formatter modules export, and the types of their arguments.
- The package has no dependencies and uses only standard JavaScript APIs, so that it runs in browsers as well as on Node.js and Bun.

## Shared contract

### `create*Format`

- Accepts locales or a locale function, optionally followed by format options, or format options alone.
  A string, an `Intl.Locale` object, an array, a function, or `undefined` in the first position supplies the locales.
  Any other first argument supplies the options.
- Passes the locales and the options to `Intl` unchanged, so `Intl` chooses the default locale and rejects invalid options.
- With fixed locales, creates the `Intl` object once, and the returned function reuses it: creating the object can cost many times more than formatting a value, such as on Node.js.
- With a locale function:
  - Must call the function every time it formats a value, and never earlier: a module can create formatters before the application knows the locale.
  - Creates an `Intl` object when it formats a value and has no object for the current locale, so `Intl` rejects invalid options only then, and [keeps the objects of several locales](decisions/formatting/cache-by-locale.md).
  - Reads the options every time it creates an object, so the caller must not change them after creating the formatter.

### `create*FormatFactory`

- Accepts the same arguments as `create*Format`, and passes the locales or the locale function and the default options to the formatters that it creates.
- The options of a formatter override the default options of its factory one by one.

### Types

- A module whose exported signatures use `Intl` types newer than ES5 must load their TypeScript library with a `/// <reference lib="…" preserve="true" />` directive, so that the declarations compile for a consumer with an older `lib`.
- `create*Format` and `create*FormatFactory` must declare their arguments as the union `FormatArgs` in one signature rather than as [overloads](decisions/types/arguments-as-a-union.md): `Parameters` reads only the last overload and would lose a form of the call.

### Formatted text

- The text comes from the locale data of the runtime and can differ between runtimes.
- Do not promise an exact text in the API.
- In tests, compare a text that differs between runtimes with the output of `Intl` itself.

## Formatters

- [Dates](architecture/date.md): `src/date.ts`, wraps `Intl.DateTimeFormat`.
- [Numbers](architecture/number.md): `src/number.ts`, wraps `Intl.NumberFormat`.
- [Durations](architecture/duration.md): `src/duration.ts`, wraps `Intl.DurationFormat`.
