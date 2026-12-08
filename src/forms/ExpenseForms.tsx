// web/src/forms/ExpenseForms.tsx

import { Field } from '@hono-form'
import type { FC } from 'hono/jsx'
import { css, Style } from 'hono/css'
import { olStyle } from '@src/lib/olStyle'
import { ModalConfirm } from '@hono-modal'
import svgClose from '@src/svg/close.html?raw'
import svgPerson from '@src/svg/person.html?raw'
import { enumFunds } from '@src/enums/funds.enum'
import svgAddDocument from '@src/svg/addDocument.html?raw'
import { Accordion, AccordionItem } from '@hono-accordion'
import { enumAssetUsefulLives } from '@src/enums/assetUsefulLives.enum'
import { enumFunctionalClasses } from '@src/enums/functionalClasses.enum'
import { addReceiptAccountOptions } from '@src/enums/ledgerAccounts.enum'
import { onModalToggle, bindAddReceipt, bindAccordionItems } from '@hono-directives'


export const ExpenseForms = (() => {
  return <>
    <div data-directive={bindAddReceipt()}>
      <div data-directive={bindAccordionItems()}>
        <Accordion items={[
          aiAddVendor(),
          aiAddReceipt(),
        ]} />
      </div>

      <ModalReceiptItem />

      <ReceiptItem />

      <ModalConfirm message="Are you sure you'd love to delete this receipt item?" />
    </div>
  </>
}) satisfies FC


function aiAddVendor(): AccordionItem {
  return {
    header: <>
      <div class="with-icon">
        <span class="icon" dangerouslySetInnerHTML={{ __html: svgPerson }}></span>
        <h2>Add a Vendor</h2>
      </div>
    </>,
    body: <>
      <form class="form-card bg-white">
        <div class="title has-icon">
          <span class="icon" dangerouslySetInnerHTML={{ __html: svgPerson }}></span>
          <span>Add a Vendor</span>
        </div>

        <Field type="text" label="Vendor *" name="vendor" prefix="add-vendor" placeholder="Ace Hardware" />
        <button type="submit" class="primary">Add Vendor</button>
      </form>
    </>
  }
}


function aiAddReceipt(): AccordionItem {
  return {
    namespace: 'add-receipt',
    header: <>
      <div class="with-icon">
        <span class="icon" dangerouslySetInnerHTML={{ __html: svgAddDocument }}></span>
        <h2>Add a Receipt</h2>
      </div>
    </>,
    body: <>
      <Style>{style}</Style>
      <Style>{olStyle}</Style>

      <form class="form-card bg-white">
        <div class="title has-icon">
          <span class="icon" dangerouslySetInnerHTML={{ __html: svgAddDocument }}></span>
          <span>Add a Receipt</span>
        </div>

        <Field type="select" label="Vendor *" name="vendorId" options={vendors.map(v => ({ value: String(v.id), label: v.label }))} prefix="add-receipt" />
        <Field type="select" label="Payment Method *" name="paymentMethodId" options={paymentMethods.map(v => ({ value: String(v.id), label: v.label }))} prefix="add-receipt" />
        <Field type="datetime-local" label="Paid Date & Time *" name="datePaid" prefix="add-receipt" now={true} />
        <Field type="file" label="Receipt Upload" name="receipt" prefix="add-receipt" />

        <div id="receipt-items-label" class="hidden">Receipt Items</div>

        <ol id="rcpts" class="styled hidden" aria-labelledby="receipt-items-label"></ol>

        <div class="even">
          <button data-create-receipt-item-btn class="orange" type="button">Add Receipt Item</button>
          <button type="submit" class="primary">Add Receipt</button>
        </div>
      </form>
    </>
  }
}


const ReceiptItem = (() => {
  return <>
    <template id="template-receipt-item">
      <li data-rcpt>
        <header>
          <span data-count class="count" aria-hidden="true" />
          <div class="main">
            <h2 data-description class="description" />
            <p class="meta">
              <span data-amount class="amt" />
              <span data-asset-chip class="chip">Asset</span>
            </p>
          </div>
          <div class="actions">
            <button data-edit-button type="button" class="btn edit">Edit</button>
            <button data-delete-button type="button" class="btn del">Delete</button>
          </div>
        </header>

        <div class="details">
          <div class="row">
            <span class="k">Account</span>
            <span data-ledger-account class="v" />
          </div>
          <div class="row">
            <span class="k">Fund</span>
            <span data-fund class="v" />
          </div>
          <div class="row">
            <span class="k">Functional Class</span>
            <span data-functional-class class="v" />
          </div>
          <div class="row">
            <span class="k">Useful Life</span>
            <span data-useful-life-value class="v" />
          </div>
        </div>
      </li>
    </template>
  </>
}) satisfies FC


const ModalReceiptItem = (() => {
  const optionsLedgerAccounts = [
    { value: '', label: '--- Please Select ---' },
    ...addReceiptAccountOptions.map(v => ({ value: String(v.id), label: v.id + ' · ' + v.value + ': ' + v.description }))
  ]

  const optionsUserfulLife = [
    { value: '', label: '--- Please Select ---' },
    ...enumAssetUsefulLives.array.map(v => ({ value: String(v.id), label: v.value + ' (e.g.,' + v.examples + ')' }))
  ]

  return <>
    <div id="modal-receipt-item" aria-labelledby="modal-receipt-item-title" class="modal-wrapper modal-hidden" role="dialog" aria-modal="true">
      <button data-directive={onModalToggle('modal-receipt-item')} class="backdrop" type="button" />

      <div class="modal">
        <div class="header">
          <span id="modal-receipt-item-title">Add Receipt Item</span>
          <button
            class="close"
            type="button"
            data-directive={onModalToggle('modal-receipt-item')}
            dangerouslySetInnerHTML={{ __html: svgClose }} />
        </div>

        <div class="scroll">
          <form class="bg-white">
            <Field type="text" label="Item Description *" name="description" prefix="add-receipt" attrs={{autocomplete: 'off'}} />
            <Field type="number" name="amount" prefix="add-receipt" label="Amount ($ USD) *" attrs={{ step: 'any', inputmode: 'decimal' }} />

            <Field
              type="select"
              prefix="add-receipt"
              name="ledgerAccountId"
              label="Ledger Account *"
              options={optionsLedgerAccounts}
            />

            <Field type="select" label="Fund *" name="fundId" options={enumFunds.array.map(v => ({ value: String(v.id), label: v.value + ': ' + v.description }))} prefix="add-receipt" />
            <Field type="select" label="Functional Class *" name="functionalClassId" options={enumFunctionalClasses.array.map(v => ({ value: String(v.id), label: v.value + ': ' + v.description + ' (e.g.,' + v.examples + ')' }))} prefix="add-receipt" />

            <div id="useful-life" class="hidden">
              <Field
                type="select"
                label="Useful Life"
                prefix="add-receipt"
                name="assetUsefulLifeId"
                options={optionsUserfulLife}
              />

              <p class="note blue">
                <span class="ic" aria-hidden="true">i</span>
                <span>An item purchase price over $2,500 is an asset. Assets depreciate over an estimated period of time (useful life). Subscriptions are not as assets b/c they are a lease, we must own the item in order for it to be an asset.</span>
              </p>
            </div>

            <button type="submit" class="primary wide">Add Receipt Item</button>
          </form>
        </div>
      </div>
    </div>
  </>
}) satisfies FC


export const style = css`
  #useful-life {
    margin-bottom: var(--space);
  }

  #receipt-items-label {
    margin-bottom: 0.54rem;
  }

  .even {
    margin-top: var(--space);
  }
`


const vendors = [
  { id: 1, label: 'Ace Hardware' },
  { id: 2, label: 'Solanos' },
]


const paymentMethods = [
  { id: 1, label: 'Cash' },
  { id: 2, label: 'Capital One Credit Card' },
]
