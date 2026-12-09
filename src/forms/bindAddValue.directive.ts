// web/src/forms/bindAddValue.directive.ts

import { FormUtil } from '@hono-form'
import { toUSD } from '@src/lib/toUSD'
import { dom, query } from '@hono-dom'
import { showToast } from '@hono-toast'
import { onConfirmEvents, toggleModalDom } from '@hono-modal'
import { enumStaffPositions } from '@src/enums/staffPositions.enum'
import { inUpStaffPositionValidator } from '@src/validators/inUpStaffPosition.validator'


export default (el: HTMLDivElement) => {
  new AddValue(el)
}


class AddValue {
  elPositions = query('#positions').one()
  modalConfirm = query<HTMLDivElement>('#modal-confirm').one()
  positionsLabel = query<HTMLDivElement>('#positions-label').one()
  accordionBody = query<HTMLDivElement>('#accordion-body-add-employee-board').one()
  addPosition: {
    inputRate: HTMLInputElement,
    selectPositionId: HTMLSelectElement,
  }
  inUpPosition: {
    modal: HTMLDivElement,
    elForm: HTMLFormElement,
    modalTitle: HTMLSpanElement,
    btnSubmit: HTMLButtonElement,
    editPositonId?: number,
    deletePositonId?: number,
    inputRate: HTMLInputElement,
    selectPositionId: HTMLSelectElement,
    form: typeof inUpStaffPositionValidator.$typeFormUtil,
    positions: Map<number, typeof inUpStaffPositionValidator.$typeData>,
  }


  constructor(el: HTMLDivElement) {
    this.inUpPosition = this.#getInUpPosition(el)

    this.inUpPosition.elForm.addEventListener('submit', e => this.#onSubmitInUpPosition(e))

    this.#bindInsertPositionButtons()

    this.addPosition = {
      inputRate: query<HTMLInputElement>('#number--add-position--rate').root(el).one(),
      selectPositionId: query<HTMLSelectElement>('#select--add-position--positionId').root(el).one(),
    }

    this.#bindPositionAndRateListeners()

    this.#binOnConfirmButtonClicked()

    this.elPositions.addEventListener('click', e => this.#onPositionsClick(e))
  }


  #setInputRate(elInput: HTMLInputElement, elSelect: HTMLSelectElement) {
    const position = elSelect.value
      ? enumStaffPositions.get(Number(elSelect.value))
      : undefined

    if (position) {
      if (!position.supportsHourlyRate) elInput.value = '0.00'
      else if (elInput.value === '0.00') elInput.value = ''
    }
  }


  #getInUpPosition(el: HTMLDivElement) {
    const modal = query<HTMLDivElement>('#modal-inup-position').root(el).one()
    const elForm = query<HTMLFormElement>('form').root(modal).one()

    return {
      modal,
      elForm,
      positions: new Map(),
      form: new FormUtil(elForm, inUpStaffPositionValidator),
      btnSubmit: query<HTMLButtonElement>('button[type="submit"]').root(modal).one(),
      modalTitle: query<HTMLSpanElement>('#modal-inup-position-title').root(modal).one(),
      inputRate: query<HTMLInputElement>('#number--modal-inup-position--rate').root(modal).one(),
      selectPositionId: query<HTMLSelectElement>('#select--modal-inup-position--positionId').root(modal).one(),
    }
  }


  #onSubmitInUpPosition(e: SubmitEvent) {
    e.preventDefault()

    const result = this.inUpPosition.form.validateForm()

    if (!result.success) return

    this.#onSubmitPositionSuccess(result.data)
  }


  #onSubmitPositionSuccess(data: typeof inUpStaffPositionValidator.$typeData) {
    const isEdit = Boolean(this.inUpPosition.editPositonId)

    this.#onSubmitPositionDomUpdate(data)

    this.#setAccordionBodyHeight()

    showToast({
      value: `Successfully ${isEdit ? 'updated' : 'added'} position!`,
      variant: 'success',
    })

    this.positionsLabel.classList.remove('hidden')
    this.elPositions.classList.remove('hidden')
    toggleModalDom(this.inUpPosition.modal)
    this.inUpPosition.form.resetForm()

    // Reset edit state so the next "Add Position" click starts clean.
    this.inUpPosition.editPositonId = undefined
    this.inUpPosition.btnSubmit.textContent = 'Add Position'
    this.inUpPosition.modalTitle.textContent = 'Add Position'
  }


  #onSubmitPositionDomUpdate(data: typeof inUpStaffPositionValidator.$typeData) {
    const staffPosition = enumStaffPositions.get(Number(data.positionId))
    if (!staffPosition) throw new Error('!staffPosition')

    const isEdit = Boolean(this.inUpPosition.editPositonId) || this.inUpPosition.positions.has(staffPosition.id) // IF the edit button was clicked OR IF the current position has already been added

    this.inUpPosition.positions.set(staffPosition.id, data)

    const ariaLabeledBy = `r${staffPosition.id}-description`

    // EDIT   -> resolve the existing element by id, mutate in place.
    // CREATE -> resolve the template's first child, then clone-and-append.
    const builder = isEdit
      ? dom<HTMLLIElement>('one', '#position-' + staffPosition.id)
      : dom<HTMLLIElement>('one', '#template-position', HTMLLIElement)

    builder
      .on('[data-rate]', el => {
        el.textContent = staffPosition.slug === 'coFounder'
          ? 'Founding Member (Unpaid)'
          : staffPosition.slug === 'trustee'
          ? 'Trustee (Unpaid)'
          : staffPosition.supportsHourlyRate
          ? toUSD(data.rate) + ' / hour'
          : 'Board Member (Volunteer)'
      })
      .on('[data-description]', el => {
        el.id = ariaLabeledBy
        el.textContent = staffPosition.value
      })
      .onSource(el => {
        el.setAttribute('aria-labelledby', ariaLabeledBy)
        if (!isEdit) el.setAttribute('id', 'position-' + staffPosition.id) // id is already applied post on edit, only add it on create
      })
      .on('[data-delete-button]', el => {
        el.setAttribute('data-position-id', String(staffPosition.id))
        el.setAttribute('aria-label', `Delete position: ${staffPosition.value}`)
      })
      .on('[data-edit-button]', el => {
        el.setAttribute('data-position-id', String(staffPosition.id))
        el.setAttribute('aria-label', `Edit position: ${staffPosition.value}`)
      })

    if (!isEdit) {
      builder.clone('append', this.elPositions)
    }

    builder.run()
  }


  #onPositionsClick(e: MouseEvent) {
    const target = e.target as HTMLElement
    const btn = target.closest<HTMLButtonElement>('[data-delete-button], [data-edit-button]')
    if (!btn) return

    const positionId = Number(btn.getAttribute('data-position-id'))
    if (!positionId) return

    const data = this.inUpPosition.positions.get(positionId)
    if (!data) return

    if (btn.matches('[data-delete-button]')) {
      this.inUpPosition.deletePositonId = positionId
      toggleModalDom(this.modalConfirm)
    } else {
      this.#openEditPositionModal(positionId, data)
    }
  }


  #openEditPositionModal(editPositonId: number, data: typeof inUpStaffPositionValidator.$typeData) {
    this.inUpPosition.editPositonId = editPositonId
    this.inUpPosition.selectPositionId.value = String(data.positionId)
    this.inUpPosition.inputRate.value = String(data.rate)
    this.inUpPosition.btnSubmit.textContent = 'Edit Position'
    this.inUpPosition.modalTitle.textContent = 'Edit Position'

    toggleModalDom(this.inUpPosition.modal)
  }


  #setAccordionBodyHeight() {
    this.accordionBody.style.height = 'auto'

    requestAnimationFrame(() => {
      this.accordionBody.style.height = this.accordionBody.getBoundingClientRect().height + 'px'
    })
  }

  #bindPositionAndRateListeners() {
    this.inUpPosition.inputRate.addEventListener('input', () => {
      this.#setInputRate(this.inUpPosition.inputRate, this.inUpPosition.selectPositionId)
    })

    this.addPosition.inputRate.addEventListener('input', () => {
      this.#setInputRate(this.addPosition.inputRate, this.addPosition.selectPositionId)
    })

    this.inUpPosition.selectPositionId.addEventListener('change', () => {
      this.#getPositionListener(this.inUpPosition.inputRate, this.inUpPosition.selectPositionId)
    })

    this.addPosition.selectPositionId.addEventListener('change', () => {
      this.#getPositionListener(this.addPosition.inputRate, this.addPosition.selectPositionId)
    })
  }

  #getPositionListener(input: HTMLInputElement, select: HTMLSelectElement) {
    this.#setInputRate(input, select)
    input.dispatchEvent(new Event('input', { bubbles: true }))
  }


  #binOnConfirmButtonClicked() {
    onConfirmEvents.on('confirmButtonClicked', () => {
      if (!this.inUpPosition.deletePositonId) throw new Error('!this.inUpPosition.deletePositonId')

      query<HTMLDivElement>('#position-' + this.inUpPosition.deletePositonId).one().remove()

      this.inUpPosition.positions.delete(this.inUpPosition.deletePositonId)

      toggleModalDom(this.modalConfirm)

      if (!this.inUpPosition.positions.size) {
        this.elPositions.classList.add('hidden')
        this.positionsLabel.classList.add('hidden')
      }

      this.#setAccordionBodyHeight()
    })
  }


  #bindInsertPositionButtons() {
    query<HTMLButtonElement>('[data-insert-position-btn]').one().addEventListener('click', () => {
      this.inUpPosition.elForm.reset()
      this.inUpPosition.btnSubmit.textContent = 'Add Position'
      this.inUpPosition.modalTitle.textContent = 'Add Position'
      this.inUpPosition.editPositonId = undefined
      toggleModalDom(this.inUpPosition.modal)
    })
  }
}
