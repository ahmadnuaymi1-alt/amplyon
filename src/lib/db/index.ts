import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

type DrizzleDB = ReturnType<typeof drizzle<typeof schema>>;

let _db: DrizzleDB | null = null;

function getDb(): DrizzleDB {
  if (_db) return _db;

  const connectionString = process.env.SUPABASE_DB_URL;
  if (!connectionString) {
    throw new Error("SUPABASE_DB_URL environment variable is required");
  }

  const client = postgres(connectionString, {
    prepare: false, // required for Supabase connection pooling (PgBouncer)
  });

  _db = drizzle(client, { schema });
  return _db;
}

export const db = new Proxy({} as DrizzleDB, {
  get(_target, prop) {
    const instance = getDb();
    const value = instance[prop as keyof DrizzleDB];
    if (typeof value === "function") {
      return value.bind(instance);
    }
    return value;
  },
});
