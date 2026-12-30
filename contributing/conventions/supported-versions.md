# Supported versions

- State the minimum TypeScript version for consumers in the install section of the user documentation, and keep it in `devDependencies` as `typescript-6`, renamed after its major version: the package test type-checks its consumer with it and with the pinned TypeScript.
- Declare the minimum versions of Node.js and Bun in `engines` of `package.json` and in the install section of the user documentation.
- Use only the APIs of the minimum Node.js version of `engines`, or check that the runtime has a newer one before calling it: tsdown builds for that version and lowers newer syntax but not newer APIs.
- Test on the versions of `mise.toml`, and on the minimum version of a runtime only what a cheap extra step of the test workflow can run there, such as the package test.
  Raise the versions in that step together with `engines`.
