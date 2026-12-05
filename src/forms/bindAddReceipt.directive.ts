// web/src/forms/bindAddReceipt.directive.ts

import { FormUtil } from '@hono-form'
import { toUSD } from '@src/lib/toUSD'
import { dom, query } from '@hono-dom'
import { showToast } from '@hono-toast'
import { enumFunds } from '@src/enums/funds.enum'
import { onConfirmEvents, toggleModalDom } from '@hono-modal'
import { enumLedgerAccounts } from '@src/enums/ledgerAccounts.enum'
import { enumAssetUsefulLives } from '@src/enums/assetUsefulLives.enum'
import { enumFunctionalClasses } from '@src/enums/functionalClasses.enum'
import { inUpReceiptItemValidator } from '@src/validators/inUpReceiptItem.validator'


export default (el: HTMLDivElement) => {
  new AddReceipt(el)
}


class AddReceipt {
  elReceipts = query('#rcpts').one()
  modalConfirm = query<HTMLDivElement>('#modal-confirm').one()
  receiptItemLabel = query<HTMLDivElement>('#receipt-items-label').one()
  accordionBody = query<HTMLDivElement>('#accordion-body-add-receipt').one()
  inUpReceiptItem: {
    el: HTMLFormElement,
    modal: HTMLDivElement,
    modalTitle: HTMLSpanElement,
    btnSubmit: HTMLButtonElement,
    editReceiptItemId?: string,
    deleteReceiptItemId?: string,
    inputAmount: HTMLInputElement,
    selectFund: HTMLSelectElement,
    divUsefulLife: HTMLDivElement,
    inputDescription: HTMLInputElement,
    selectLedgerAccount: HTMLSelectElement,
    selectAssetUsefulLifeId: HTMLSelectElement,
    selectFunctionalClassId: HTMLSelectElement,
    form: typeof inUpReceiptItemValidator.$typeFormUtil,
    items: Map<string, typeof inUpReceiptItemValidator.$typeData>,
  }


  constructor(el: HTMLDivElement) {
    this.inUpReceiptItem = this.#getInUpReceiptItem(el)

    this.inUpReceiptItem.el.addEventListener('submit', e => this.#onSubmitReceiptItem(e))

    this.#bindCreateReceiptItemButtons()

    this.inUpReceiptItem.inputAmount.addEventListener('input', () =>
      this.inUpReceiptItem.divUsefulLife.classList.toggle(
        'hidden',
        !Boolean(Number(this.inUpReceiptItem.inputAmount.value) > 2500)
      )
    )

    this.#binOnConfirmButtonClicked()

    // Event delegation: item nodes get re-used during edit, so per-button
    // listeners would either duplicate or capture stale closures. One
    // listener on the container survives all create/edit/delete operations.
    this.elReceipts.addEventListener('click', e => this.#onReceiptsClick(e))
  }


  #getInUpReceiptItem(el: HTMLDivElement) {
    const inUpReceiptItemModal = query<HTMLDivElement>('#modal-receipt-item').root(el).one()
    const elInupReceiptItem = query<HTMLFormElement>('form').root(inUpReceiptItemModal).one()

    return {
      items: new Map(),
      el: elInupReceiptItem,
      modal: inUpReceiptItemModal,
      form: new FormUtil(elInupReceiptItem, inUpReceiptItemValidator),
      divUsefulLife: query<HTMLDivElement>('#useful-life').root(inUpReceiptItemModal).one(),
      btnSubmit: query<HTMLButtonElement>('button[type="submit"]').root(inUpReceiptItemModal).one(),
      modalTitle: query<HTMLSpanElement>('#modal-receipt-item-title').root(inUpReceiptItemModal).one(),
      inputAmount: query<HTMLInputElement>('#number--add-receipt--amount').root(inUpReceiptItemModal).one(),
      selectFund: query<HTMLSelectElement>('#select--add-receipt--fundId').root(inUpReceiptItemModal).one(),
      inputDescription: query<HTMLInputElement>('#text--add-receipt--description').root(inUpReceiptItemModal).one(),
      selectLedgerAccount: query<HTMLSelectElement>('#select--add-receipt--ledgerAccountId').root(inUpReceiptItemModal).one(),
      selectFunctionalClassId: query<HTMLSelectElement>('#select--add-receipt--functionalClassId').root(inUpReceiptItemModal).one(),
      selectAssetUsefulLifeId: query<HTMLSelectElement>('#select--add-receipt--assetUsefulLifeId').root(inUpReceiptItemModal).one(),
    }
  }


  #onSubmitReceiptItem(e: SubmitEvent) {
    e.preventDefault()

    const result = this.inUpReceiptItem.form.validateForm()

    if (!result.success) return

    this.#onSubmitReceiptItemSuccess(result.data)
  }


  #onSubmitReceiptItemSuccess(data: typeof inUpReceiptItemValidator.$typeData) {
    const isEdit = Boolean(this.inUpReceiptItem.editReceiptItemId)

    this.#onSubmitReceiptItemDomUpdate(data)

    this.#setAccordionBodyHeight()

    showToast({
      value: `Successfully ${isEdit ? 'updated' : 'added'} "${data.description}"!`,
      variant: 'success',
    })

    this.receiptItemLabel.classList.remove('hidden')
    this.elReceipts.classList.remove('hidden')
    toggleModalDom(this.inUpReceiptItem.modal)
    this.inUpReceiptItem.form.resetForm()

    // Reset edit state so the next "Add Receipt Item" click starts clean.
    this.inUpReceiptItem.editReceiptItemId = undefined
    this.inUpReceiptItem.btnSubmit.textContent = 'Add Receipt Item'
    this.inUpReceiptItem.modalTitle.textContent = 'Add Receipt Item'
  }


  #onSubmitReceiptItemDomUpdate(data: typeof inUpReceiptItemValidator.$typeData) {
    const ledgerAccount = enumLedgerAccounts.get(Number(data.ledgerAccountId))
    if (!ledgerAccount) throw new Error('!ledgerAccount')

    const fund = enumFunds.get(Number(data.fundId))
    if (!fund) throw new Error('!fund')

    const functionalClass = enumFunctionalClasses.get(Number(data.functionalClassId))
    if (!functionalClass) throw new Error('!functionalClass')

    const isEdit = Boolean(this.inUpReceiptItem.editReceiptItemId)
    const receiptItemId = isEdit
      ? this.inUpReceiptItem.editReceiptItemId!
      : crypto.randomUUID()

    this.inUpReceiptItem.items.set(receiptItemId, data)

    const ariaLabeledBy = `r${receiptItemId}-description`
    const assetUsefulLife = data.assetUsefulLifeId
      ? enumAssetUsefulLives.get(Number(data.assetUsefulLifeId))
      : null

    // Position of this item in the list — used for the `data-count` badge.
    // Equivalent to `items.size` on create; correct (stable) on edit.
    const itemIndex = Array.from(this.inUpReceiptItem.items.keys()).indexOf(receiptItemId) + 1

    // EDIT   -> resolve the existing element by id, mutate in place.
    // CREATE -> resolve the template's first child, then clone-and-append.
    const builder = isEdit
      ? dom<HTMLLIElement>('one', '#rcpt-item-' + receiptItemId)
      : dom<HTMLLIElement>('one', '#receipt-item', HTMLLIElement)

    builder
      .on('[data-amount]', el => el.textContent = toUSD(data.amount))
      .on('[data-fund]', el => el.textContent = `${fund.value}: ${fund.description}`)
      .on('[data-count]', el => el.textContent = String(itemIndex))
      .on('[data-asset-chip]', el => el.classList.toggle('hidden', !Boolean(assetUsefulLife)))
      .on('[data-ledger-account]', el => el.textContent = `${ledgerAccount.id} · ${ledgerAccount.value}: ${ledgerAccount.description}`)
      .on('[data-functional-class]', el => el.textContent = `${functionalClass.value}: ${functionalClass.description} (e.g., ${functionalClass.examples})`)
      .on('[data-description]', el => {
        el.id = ariaLabeledBy
        el.textContent = data.description
      })
      .onSource(el => {
        el.setAttribute('aria-labelledby', ariaLabeledBy)
        // id is already correct on edit; only stamp it on create.
        if (!isEdit) el.setAttribute('id', 'rcpt-item-' + receiptItemId)
        // toggle (not add) so an edited amount can un-capitalize an item too.
        el.classList.toggle('is-asset', data.amount > 2500)
      })
      .on('[data-useful-life-value]', el => {
        el.textContent = assetUsefulLife
          ? `${assetUsefulLife.value}: ${assetUsefulLife.years} years (capitalized)`
          : 'Not capitalized b/c purchase price is under $2,500'
      })
      // These two no longer attach listeners — delegation handles clicks.
      // Just keep the identifying attributes fresh on edit.
      .on('[data-delete-button]', el => {
        el.setAttribute('data-receipt-item-id', receiptItemId)
        el.setAttribute('aria-label', `Delete receipt item: ${data.description}`)
      })
      .on('[data-edit-button]', el => {
        el.setAttribute('data-receipt-item-id', receiptItemId)
        el.setAttribute('aria-label', `Edit receipt item: ${data.description}`)
      })

    if (!isEdit) {
      builder.clone('append', this.elReceipts)
    }

    builder.run()
  }


  #onReceiptsClick(e: MouseEvent) {
    const target = e.target as HTMLElement
    const btn = target.closest<HTMLButtonElement>('[data-delete-button], [data-edit-button]')
    if (!btn) return

    const receiptItemId = btn.getAttribute('data-receipt-item-id')
    if (!receiptItemId) return

    const data = this.inUpReceiptItem.items.get(receiptItemId)
    if (!data) return

    if (btn.matches('[data-delete-button]')) {
      this.inUpReceiptItem.deleteReceiptItemId = receiptItemId
      toggleModalDom(this.modalConfirm)
    } else {
      this.#openEditReceiptItemModal(receiptItemId, data)
    }
  }


  #openEditReceiptItemModal(receiptItemId: string, data: typeof inUpReceiptItemValidator.$typeData) {
    this.inUpReceiptItem.editReceiptItemId = receiptItemId
    this.inUpReceiptItem.selectFund.value = String(data.fundId)
    this.inUpReceiptItem.inputAmount.value = String(data.amount)
    this.inUpReceiptItem.inputDescription.value = data.description
    this.inUpReceiptItem.selectLedgerAccount.value = String(data.ledgerAccountId)
    this.inUpReceiptItem.selectFunctionalClassId.value = String(data.functionalClassId)
    this.inUpReceiptItem.divUsefulLife.classList.toggle('hidden', !Boolean(data.assetUsefulLifeId))
    this.inUpReceiptItem.selectAssetUsefulLifeId.value = data.assetUsefulLifeId ? String(data.assetUsefulLifeId) : ''
    this.inUpReceiptItem.btnSubmit.textContent = 'Edit Receipt Item'
    this.inUpReceiptItem.modalTitle.textContent = 'Edit Receipt Item'

    toggleModalDom(this.inUpReceiptItem.modal)
  }


  #setAccordionBodyHeight() {
    this.accordionBody.style.height = 'auto'

    requestAnimationFrame(() => {
      this.accordionBody.style.height = this.accordionBody.getBoundingClientRect().height + 'px'
    })
  }


  #binOnConfirmButtonClicked() {
    onConfirmEvents.on('confirmButtonClicked', () => {
      if (!this.inUpReceiptItem.deleteReceiptItemId) throw new Error('!this.inupReceiptItem.deleteReceiptItemId')

      query<HTMLDivElement>('#rcpt-item-' + this.inUpReceiptItem.deleteReceiptItemId).one().remove()

      this.inUpReceiptItem.items.delete(this.inUpReceiptItem.deleteReceiptItemId)

      document.querySelectorAll('[data-count]').forEach((el, i) => {
        el.textContent = String(i + 1)
      })

      toggleModalDom(this.modalConfirm)

      if (!this.inUpReceiptItem.items.size) {
        this.elReceipts.classList.add('hidden')
        this.receiptItemLabel.classList.add('hidden')
      }

      this.#setAccordionBodyHeight()
    })
  }


  #bindCreateReceiptItemButtons() {
    query<HTMLButtonElement>('[data-create-receipt-item-btn]').one().addEventListener('click', () => {
      this.inUpReceiptItem.el.reset()
      this.inUpReceiptItem.divUsefulLife.classList.add('hidden')
      this.inUpReceiptItem.btnSubmit.textContent = 'Add Receipt Item'
      this.inUpReceiptItem.modalTitle.textContent = 'Add Receipt Item'
      this.inUpReceiptItem.editReceiptItemId = undefined
      toggleModalDom(this.inUpReceiptItem.modal)
    })
  }
}
