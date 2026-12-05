// web/src/db/schema/AssetUsefulLife.ts

import { lookupColumns } from '@src/db/lookupColumns'
import { text, integer, sqliteTable } from 'drizzle-orm/sqlite-core'


/** Asset useful life lookup table */
export const AssetUsefulLife = sqliteTable('AssetUsefulLife', {
  ...lookupColumns(),
  description: text('description').notNull(),
  examples: text('examples').notNull(),
  years: integer('years').notNull(),
})
