# Architecture

intl-formats turns the `Intl` formatters into plain functions: a caller sets the locale and the options once, and gets a function that takes only a value.

## Structure

- Each formatter is a module of its own in `src/` that wraps one `Intl` class.
- The modules do not depend on each other.
- Every module follows the shared contract below: apply a change of the contract to all of them.
- `src/index.ts` exports everything that the modules export.
- The package has no dependencies and uses only standard JavaScript APIs, so that it runs in browsers as well as on Node.js and Bun.

## Shared contract

### `create*Format`

- Accepts either locales with options or only options.
  A first argument that is a string, an array, or `undefined` is the locales, and any other value is the options.
- Passes the locales and the options to `Intl` unchanged, so `Intl` chooses the default locale and rejects invalid options.
- Creates the `Intl` object once, and the returned function reuses it: creating the object can cost many times more than formatting a value, such as on Node.js.

### `create*FormatFactory`

- Fixes the locales and, optionally, default options.
- The options of a formatter override the default options of its factory one by one.

### Formatted text

- The text comes from the locale data of the runtime and can differ between runtimes.
- Do not promise an exact text in the API.
- In tests, compare a text that differs between runtimes with the output of `Intl` itself.

## Formatters

- [Dates](architecture/date.md): `src/date.ts`, wraps `Intl.DateTimeFormat`.
- [Numbers](architecture/number.md): `src/number.ts`, wraps `Intl.NumberFormat`.
