import fs from "node:fs";
import path from "node:path";
import type { DatabaseSync } from "node:sqlite";

export function runV1InitMigration(db: DatabaseSync): void {
  const migrationPath = path.resolve(process.cwd(), "src/persistence/migrations/v1_init.sql");
  const sql = fs.readFileSync(migrationPath, "utf8");

  db.exec(sql);
}
