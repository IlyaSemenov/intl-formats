# Testing

## Placing tests

- Keep focused module tests beside their source: `foo.test.ts` and `foo.type-test.ts` test `foo.ts`.
- Test each behavior at the lowest level that can check it: a helper directly, a module that combines helpers by its own unit tests.
- Keep a test of how several modules work together beside the module that combines them, or beside the modules it covers until such a module exists.
- Keep a test helper that builds or reads internals beside them in `src/<module>/testing.ts`, so that nothing outside `src/` imports from `src/`.
- Keep in `tests/` the tests of behavior that no module owns, such as a scenario across several entry points of the package, and package-boundary tests, importing the package by name: they see only the public API.
  The test configuration resolves the name to `src/`, and only the package test checks the build; [a decision](../decisions/testing/package-tests-on-sources.md) weighs the alternatives.
  A need for an external service or a fixture of its own does not move a test there.
- Add a scenario to the package test only if it can pass on the sources and fail because of how the package is built, published, installed, resolved, or imported; npm-consumer's [guide to choosing what to test](https://github.com/IlyaSemenov/npm-consumer#choosing-what-to-test) lists such scenarios.
- Export a value of every new kind that users create with the package, such as a client or a plugin, from the consumer modules in `tests/package/fixtures/`, so that the package test emits its declaration.
  When the package has several entry points, add for each one that exports values a fixture that imports only that entry point, and emit its declarations in a separate program, a `checkDeclarations` call of its own: other entry points in the program can hide a missing type.
- Give each kind of test a file suffix that tells which script runs it:
  - `*.test.ts`: runtime tests, which the `test` script runs.
  - `*.type-test.ts`: compile-only type tests, which only the `types` script checks.
  - `*.package-test.ts`: the package test, which the `test:package` script runs after the build.
- Give a new kind of test that needs a run of its own, such as browser tests with a separate runner, a suffix of its own, so that the `test` script does not pick it up.

## Writing tests

- Keep tests deterministic so a failure repeats on every run.
  Generate random inputs from an explicit seed and print the seed in failure messages so the failing input can be replayed.
- Order the tests of a file and of each `describe` block as the chapters of a description of the contract: the main case first, then its variations, errors, and edge cases.
  Add a new test at its place in this order rather than at the end of its file or block.
- Add a `describe` block where the file gives a reason for it: several APIs or behaviors in one file, or a fixture that belongs to some cases but not all.
  Name such a block after what it covers and keep its fixtures inside it.
- Distinguish several same-kind values by role rather than by order.
  When values differ only by order, number them with digits instead of ordinal words.
