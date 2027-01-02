# Decisions

## Formatting

- [Cache by locale](decisions/formatting/cache-by-locale.md): a formatter with a locale function keeps an `Intl` object for each of several locales, rather than only for the last one.

## Testing

- [Package tests on the sources](decisions/testing/package-tests-on-sources.md): the tests resolve the package name to `src/`, and a package test of its own checks the packed package as a consumer installs it, rather than running every test on the built package.

## Types

- [Arguments as a union](decisions/types/arguments-as-a-union.md): one signature with a union of argument tuples, rather than an overload for each form of the call.
- [Object values](decisions/types/object-values.md): one type for dates and one for numbers that include objects by their `valueOf()`, rather than a type parameter that replaces the default type.
