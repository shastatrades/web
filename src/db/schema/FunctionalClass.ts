// web/src/db/schema/FunctionalClass.ts

import { lookupColumns } from '@src/db/lookupColumns'
import { text, sqliteTable } from 'drizzle-orm/sqlite-core'


/** Functional class lookup table */
export const FunctionalClass = sqliteTable('FunctionalClass', {
  ...lookupColumns(),
  description: text('description').notNull(),
  examples: text('examples').notNull(),
})
