// web/src/validators/inUpReceiptItemV.validator.ts

import * as v from 'valibot'
import { enumFunds } from '@src/enums/funds.enum'
import { pipeEnoughContent, pipeSelect, Validator } from '@hono-form'
import { enumAssetUsefulLives } from '@src/enums/assetUsefulLives.enum'
import { addReceiptAccountOptions } from '@src/enums/ledgerAccounts.enum'
import { enumFunctionalClasses } from '@src/enums/functionalClasses.enum'


export const inUpReceiptItemValidator = new Validator(
  v.pipe(
    v.object({
      description: pipeEnoughContent({
        count: 1,
        error: 'Please provide a description'
      }),
      ledgerAccountId: pipeSelect({
        values: addReceiptAccountOptions.map(v => String(v.id)),
        errorMissing: 'Please provide an ledger account',
        errorInvalid: 'Please provide a valid ledger account',
      }),
      fundId: pipeSelect({
        values: enumFunds.array.map(v => String(v.id)),
        errorMissing: 'Please provide a fund',
        errorInvalid: 'Please provide a valid fund',
      }),
      functionalClassId: pipeSelect({
        values: enumFunctionalClasses.array.map(v => String(v.id)),
        errorMissing: 'Please provide a functional class',
        errorInvalid: 'Please provide a valid functional class',
      }),
      amount: v.pipe(
        v.string(),
        v.trim(),
        v.minLength(1, 'Please provide an amount'),
        v.transform((s) => Number(s)),
        v.finite('Please provide a valid amount'), // NaN / ±Infinity → invalid
      ),
      assetUsefulLifeId: pipeSelect({
        optional: true, // allows undefined to flow through to the forward
        values: enumAssetUsefulLives.array.map(v => String(v.id)),
        errorInvalid: 'Please provide a valid useful life',
      }),
    }),
    v.forward(
      v.check(
        // v.check() errors when this fn is false
        // b/c using or's then all 3 must be false
        // amount is a number AND amount > 2500 AND assetUsefulLifeId is undefined → error fires
        (input) => typeof input.amount !== 'number' || input.amount <= 2500 || input.assetUsefulLifeId !== undefined,
        'Please provide a useful life',
      ),
      ['assetUsefulLifeId'],
    ),
    v.forward(
      v.check(
        // amount > 2500 ⇒ ledger account starts with '1'
        (input) => input.amount <= 2500 || input.ledgerAccountId.startsWith('1'),
        'Please select an "asset" ledger account (id starts w/ a 1) for amounts over $2,500',
      ),
      ['ledgerAccountId'],
    ),
    v.forward(
      v.check(
        // amount <= 2500  ⇒  ledger account starts with '5'
        (input) => input.amount > 2500 || input.ledgerAccountId.startsWith('5'),
        'Please select an "expense" ledger account (id starts w/ a 5) for amounts up to $2,500',
      ),
      ['ledgerAccountId'],
    ),
  )
)
