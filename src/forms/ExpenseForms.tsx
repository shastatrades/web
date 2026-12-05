// web/src/forms/ExpenseForms.tsx

import { Field } from '@hono-form'
import type { FC } from 'hono/jsx'
import { css, Style } from 'hono/css'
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

      <form class="form-card bg-white">
        <div class="title has-icon">
          <span class="icon" dangerouslySetInnerHTML={{ __html: svgAddDocument }}></span>
          <span>Add a Receipt</span>
        </div>

        <Field type="select" label="Vendor *" name="vendorId" options={vendors.map(v => ({ value: String(v.id), label: v.label }))} prefix="add-receipt" />
        <Field type="select" label="Payment Method *" name="paymentMethodId" options={paymentMethods.map(v => ({ value: String(v.id), label: v.label }))} prefix="add-receipt" />
        <Field type="datetime-local" label="Paid Date & Time *" name="datePaid" prefix="add-receipt" now={true} />
        <Field type="file" label="Receipt Upload" name="receipt" prefix="add-receipt" />

        <h3 id="receipt-items-label" class="hidden">Receipt Items</h3>

        <ol id="rcpts" class="hidden" aria-labelledby="receipt-items-label"></ol>

        <div class="footer-buttons">
          <button data-create-receipt-item-btn class="orange" type="button">Add Receipt Item</button>
          <button type="submit" class="primary">Add Receipt</button>
        </div>
      </form>
    </>
  }
}


const ReceiptItem = (() => {
  return <>
    <template id="receipt-item">
      <li data-rcpt class="rcpt">
        <header>
          <span data-count class="count" aria-hidden="true" />
          <div class="main">
            <h2 data-description class="rcpt-description" />
            <p class="meta">
              <span data-amount class="amt" />
              <span data-asset-chip class="chip chip--asset">Asset</span>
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

  #modal-receipt-item {
    form {
      padding: var(--space-lite);
    }
  }

  #receipt-items-label {
    margin-bottom: 0.54rem;
  }

  .footer-buttons {
    display: flex;
    gap: var(--space);
    margin-top: var(--space);
  }

  #rcpts {
    display: flex;
    flex-direction: column;
    gap: var(--space-lite);
    padding: 0;
    margin: 0 0 var(--space-lite) 0;
    list-style: none;

    .rcpt {
      width: 100%;
      background: #ffffff;
      border: 0.1rem solid #dde2ea;
      border-radius: var(--radius);
      box-shadow: 0 0.1rem 0.2rem rgba(16, 24, 40, 0.05), 0 1.2rem 2.8rem -1.6rem rgba(16, 24, 40, 0.24);
      overflow: hidden;
      transition: border-color 0.15s ease;
      &:hover {
        border-color: #ccd4e1;
      }
      &.is-asset {
        border-color: #f0d9a8;

        header {
          background: linear-gradient(180deg, #fffdf8 0%, #fff6e6 100%);
        }
      }

      header {
        display: flex;
        flex-wrap: wrap;
        align-items: flex-start;
        gap: 1rem 1.2rem;
        padding: 1.6rem 2rem;
        background: linear-gradient(180deg, #fcfdff 0%, #f4f7fb 100%);
        border-bottom: 0.1rem solid #dde2ea;

        .count {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 2.6rem;
          height: 2.6rem;
          border-radius: 50%;
          background: #eef5fd;
          color: #123a63;
          font-weight: 700;
          font-variant-numeric: tabular-nums;
          flex: 0 0 auto;
          border: 1px solid #0013272b;
        }

        .main {
          flex: 1 1 20rem;
          min-width: 0;

          .rcpt-description {
            margin: 0;
            font-size: 1.8rem;
            line-height: 1.3;
            letter-spacing: -0.01rem;
          }

          .meta {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            gap: 0.6rem 1rem;
            margin: 0.6rem 0 0;
            color: #4d5665;

            .amt {
              font-weight: 700;
              font-variant-numeric: tabular-nums;
              color: #14181f;
            }

            .chip {
              padding: 0.35rem 1rem;
              border: 0.1rem solid #f0d9a8;
              border-radius: 10rem;
              background: #fdf0d8;
              color: #7a4a06;
              font-size: 81%;
              font-weight: 700;
              letter-spacing: 0.08rem;
              text-transform: uppercase;
              white-space: nowrap;
            }
          }
        }

        .actions {
          display: flex;
          gap: 0.6rem;
          margin-left: auto;
          flex: 0 0 auto;

            .btn {
              display: inline-flex;
              align-items: center;
              justify-content: center;
              min-height: 4.4rem;
              padding: 0.8rem 1.4rem;
              font: inherit;
              font-weight: 700;
              line-height: 1;
              border-radius: 0.8rem;
              border: 0.1rem solid transparent;
              cursor: pointer;
              white-space: nowrap;
              transition: var(--fast-transition);
              &:focus-visible {
                outline: 0.3rem solid #0f766e;
                outline-offset: 0.2rem;
              }
              &:hover {
                box-shadow: 0px 10px 9px 1px rgba(0 ,0, 0, 0.33);
                transform: translateY(-0.2rem);
              }
              &:active {
                transform: translateY(0) scale(0.98);
                box-shadow: 0px 9px 3px 0 rgba(0 ,0, 0, 0.33);
              }
              &.edit {
                color: #0b5c56;
                background: var(--accent-soft);
                border-color: #c7e3de;
              }
              &.del {
                color: #b3261e;
                background: #ffffff;
                border-color: #f0c9c6;
              }
            }
        }
      }

      .details {
        display: flex;
        font-size: 90%;
        flex-direction: column;
        padding: 1.6rem 2rem 2rem;

        .row {
          display: flex;
          gap: 1.2rem;
          padding: 0.8rem 0;
          border-bottom: 0.1rem solid #dde2ea;
          &:last-child {
            border-bottom: 0;
            padding-bottom: 0;
          }

          .k {
            flex: 0 0 12rem;
            padding-top: 0.1rem;
            font-weight: 700;
            letter-spacing: 0.04rem;
            text-transform: uppercase;
            color: #6b7484;
          }

          .v {
            flex: 1;
            min-width: 0;
            color: v#14181f;
            overflow-wrap: anywhere;
          }
        }

        @media (max-width: 36rem) {
          .row {
            flex-direction: column;
            gap: 0.2rem;
          }

          .k {
            flex-basis: auto;
          }

          header .actions {
            width: 100%;
            margin-left: 0;
          }
        }
      }
    }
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
