import { DatabaseSync } from "node:sqlite";
import fs from "node:fs";
import path from "node:path";

export function createSqliteClient(databasePath: string): DatabaseSync {
  if (databasePath !== ":memory:") {
    fs.mkdirSync(path.dirname(databasePath), { recursive: true });
  }

  return new DatabaseSync(databasePath);
}
