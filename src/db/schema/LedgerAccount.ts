// web/src/db/schema/LedgerAccount.ts

import { lookupColumns } from '@src/db/lookupColumns'
import { text, integer, sqliteTable } from 'drizzle-orm/sqlite-core'


/** Ledger account lookup table */
export const LedgerAccount = sqliteTable('LedgerAccount', {
  ...lookupColumns(),
  description: text('description').notNull(),
  isAddReceiptItemCompatible: integer('isAddReceiptItemCompatible', { mode: 'boolean' }).default(false),
})
