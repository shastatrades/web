
// migrate.ts
import 'dotenv/config'
import { drizzle } from 'drizzle-orm/libsql'
import { createClient } from '@libsql/client'
import { migrate } from 'drizzle-orm/libsql/migrator'

const client = createClient({
  url: process.env.TURSO_DATABASE_URL,
  authToken: process.env.TURSO_AUTH_TOKEN,
})
const db = drizzle(client)

async function runMigration() {
  try {
    await migrate(db, { migrationsFolder: './migrations' })
    console.log(' ✅ Migrations ran successfully')
  } catch (err) {
    console.error('❌ Migration failed:', err) // <--- This will show the real SQLite error
    process.exit(1)
  }
}

runMigration()
