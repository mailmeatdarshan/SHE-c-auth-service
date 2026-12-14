import { spawnSync } from "node:child_process"
import path from "node:path"

function runMigration() {
    const cliPath = path.resolve("node_modules/typeorm/cli-ts-node-esm.js")
    const result = spawnSync(
        process.execPath,
        [cliPath, "migration:run", "-d", "src/data-source.ts"],
        {
            stdio: "inherit",
            env: {
                ...process.env,
                NODE_ENV: process.env.NODE_ENV || "migration",
            },
        },
    )

    if (result.error) {
        console.error(`Error executing migration: ${result.error.message}`)
        process.exit(1)
    }

    process.exit(result.status ?? 1)
}

runMigration()
