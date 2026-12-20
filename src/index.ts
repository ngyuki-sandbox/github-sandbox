import { parseArgs } from "node:util";
import pkg from "../package.json" with { type: "json" };

const { version } = pkg;

const { values, positionals } = parseArgs({
    options: {
        version: { type: "boolean", short: "v" },
    },
    allowPositionals: true,
});

if (values.version) {
    console.log(version);
    process.exit(0);
}

const name = positionals[0] ?? "world";
console.log(`Hello, ${name}! (github-sandbox ${version}, node ${process.version})`);
