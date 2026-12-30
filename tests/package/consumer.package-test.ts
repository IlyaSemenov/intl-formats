// Checks the packed package in consumer projects; the `test:package` script builds it first.

import { afterAll, beforeAll, expect, test } from "bun:test"
import { join } from "node:path"

import { type Consumer, createConsumer } from "npm-consumer"

let consumer: Consumer

beforeAll(async () => {
  consumer = await createConsumer({
    fixtures: join(import.meta.dirname, "fixtures"),
    // The strict installation fails if `engines.node` of the package excludes the current Node.js version.
    install: ["npm", "install", "--offline", "--engine-strict", "--no-audit", "--no-fund"],
  })
}, 60_000)

afterAll(() => consumer?.dispose())

// Check the current TypeScript and the minimum version stated in the README.
test.each(["typescript", "typescript-6"])(
  "emits declarations of the consumer and type-checks their use with %s",
  compiler => consumer.checkDeclarations({ compiler }),
  60_000,
)

test.each(["typescript", "typescript-6"])(
  "type-checks a consumer whose `lib` lacks the `Intl` types of the package with %s",
  compiler => consumer.checkTypes({ compiler, compilerOptions: { lib: ["ES2019", "DOM"] } }),
  60_000,
)

test.each(["node", "bun"])(
  "runs the consumer on %s",
  async runtime => {
    const { stdout } = await consumer.run(runtime, ["main.ts"])
    expect(JSON.parse(stdout) as unknown).toEqual({
      date: "01.02.2022",
      number: "12.345,00",
      duration: "1:30:00",
      factoryDate: "01.01.1970",
      decimal: "123,456",
      factoryDuration: "30 Minuten",
    })
  },
  60_000,
)
