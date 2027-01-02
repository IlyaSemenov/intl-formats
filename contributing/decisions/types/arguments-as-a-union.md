# Arguments as a union

`create*Format` and `create*FormatFactory` accept locales or a function that returns them, optionally followed by format options, or format options alone.
A wrapper can use `Parameters` to accept the same arguments.

## Union of argument tuples

The functions have one signature, whose rest parameter is `FormatArgs`, a union of the two tuples.

- `Parameters` includes both forms, and a wrapper can pass the arguments on:

  ```ts
  const createFormat = (...args: Parameters<typeof createDateFormat>) => createDateFormat(...args)
  ```

- With `strictBindCallApply` enabled, TypeScript rejects options passed after binding the locale, although the call works at runtime:

  ```ts
  const createGermanDateFormat = createDateFormatFactory.bind(undefined, "de")
  createGermanDateFormat({ timeZone: "UTC" }) // Type error.
  ```

  Passing both arguments to the factory gives the same result: `createDateFormatFactory("de", { timeZone: "UTC" })`.

## Overloads

Each form of the call has an overload of its own.

- Each form can have JSDoc of its own.
- When the overload that takes locales comes last, binding the locale leaves the options parameter available.
- `Parameters` reads only the last overload, so it loses the other form, whichever overload is last.

## When to revisit

- TypeScript infers `Parameters` from all overloads.
- A consumer needs to bind the locale.
