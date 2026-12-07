// web/src/forms/ValueForms.tsx

import type { FC } from 'hono/jsx'
import svgClose from '@src/svg/close.html?raw'
import svgCheck from '@src/svg/check.html?raw'
import svgPerson from '@src/svg/person.html?raw'
import { Field, type FieldOption } from '@hono-form'
import svgBriefcase from '@src/svg/briefcase.html?raw'
import { Accordion, AccordionItem } from '@hono-accordion'
import { enumStaffPositions } from '@src/enums/staffPositions.enum'
import { bindAccordionItems, onModalToggle } from '@hono-directives'


export const ValueForms = (() => {
  const optionsPeople = [
    { value: '', label: '--- Please Select ---' },
    ...[
      { value: '1', label: 'Christopher Carrington' },
      { value: '2', label: 'Megha Carrington' },
      { value: '3', label: 'Cindi Joy Staller' },
    ]
  ]

  const optionsStaffPositions = [
    { value: '', label: '--- Please Select ---' },
    ...enumStaffPositions.array.map(v => ({ value: String(v.id), label: v.value }))
  ]

  return <>
    <div class="value-forms">
      <div data-directive={bindAccordionItems()}>
        <Accordion items={[
          aiAddEmployeeBoard(),
          aiAddPosition({ optionsPeople, optionsStaffPositions }),
          aiAddValue(optionsPeople),
        ]} />
      </div>

      <ModalAddPosition optionsStaffPositions={optionsStaffPositions} />
    </div>
  </>
}) satisfies FC


function aiAddEmployeeBoard(): AccordionItem {
  return {
    namespace: 'add-employee-board',
    header: <>
      <div class="with-icon">
        <span class="icon" dangerouslySetInnerHTML={{ __html: svgPerson }}></span>
        <h2>Add Employee / Board Member</h2>
      </div>
    </>,
    body: <>
      <form class="form-card bg-white">
        <div class="title has-icon">
          <span class="icon" dangerouslySetInnerHTML={{ __html: svgPerson }}></span>
          <span>Add Employee / Board Member</span>
        </div>

        <div class="even">
          <Field name="firstName" label="First Name *" type="text" prefix="add-employee-board"/>
          <Field name="lastName" label="Last Name *" type="text" prefix="add-employee-board" />
        </div>

        <Field name="email" label="Email *" type="email" prefix="add-employee-board" />

        <Field name="phone" label="Phone Number *" type="tel" attrs={{ autocomplete: 'tel' }} prefix="add-employee-board" />

        <div class="even">
          <button data-directive={onModalToggle('modal-add-position')} type="button" class="orange">Add Position</button>
          <button type="submit" class="primary">Add Employee / Board Member</button>
        </div>
      </form>
    </>
  }
}


const ModalAddPosition = (({ optionsStaffPositions }) => {
  return <>
    <div id="modal-add-position" aria-labelledby="modal-add-position-title" class="modal-wrapper modal-hidden" role="dialog" aria-modal="true">
      <button data-directive={onModalToggle('modal-add-position')} class="backdrop" type="button" />

      <div class="modal">
        <div class="header">
          <span id="modal-add-position-title">Add Position</span>
          <button
            class="close"
            type="button"
            data-directive={onModalToggle('modal-add-position')}
            dangerouslySetInnerHTML={{ __html: svgClose }} />
        </div>

        <div class="scroll">
          <form class="bg-white">

            <Field
              type="select"
              prefix="modal-add-position"
              name="positionId"
              label="Position *"
              options={optionsStaffPositions}
            />

            <Field type="number" name="rate" prefix="modal-add-position" label="Hourly Rate ($ USD) *" placeholder="16.90" attrs={{ step: 'any', inputmode: 'decimal' }} />

            <div class="note blue">
              <span class="ic" aria-hidden="true">i</span>
              <span>Staff is hourly. Board members are volunteer.</span>
            </div>

            <button type="submit" class="primary wide">Add Position</button>
          </form>
        </div>
      </div>
    </div>
  </>
}) satisfies FC<{ optionsStaffPositions: FieldOption[] }>


function aiAddPosition({ optionsPeople, optionsStaffPositions }: {optionsPeople: FieldOption[], optionsStaffPositions: FieldOption[]}): AccordionItem {
  return {
    namespace: 'add-position',
    header: <>
      <div class="with-icon">
        <span class="icon" dangerouslySetInnerHTML={{ __html: svgBriefcase }}></span>
        <h2>Add Position</h2>
      </div>
    </>,
    body: <>
      <form class="form-card bg-white">
        <div class="title has-icon">
          <span class="icon" dangerouslySetInnerHTML={{ __html: svgBriefcase }}></span>
          <span>Add Position</span>
        </div>

        <Field
          type="select"
          name="personId"
          prefix="add-position"
          label="Person *"
          options={optionsPeople}
        />

        <Field
          type="select"
          prefix="add-position"
          name="positionId"
          label="Position *"
          options={optionsStaffPositions}
        />

        <Field type="number" name="rate" prefix="add-position" label="Hourly Rate ($ USD) *" placeholder="16.90" attrs={{ step: 'any', inputmode: 'decimal' }} />

        <div class="note blue">
          <span class="ic" aria-hidden="true">i</span>
          <span>Staff is hourly. Board members are volunteer.</span>
        </div>

        <button type="submit" class="primary">Add Position</button>
      </form>
    </>
  }
}


function aiAddValue(optionsPeople: FieldOption[]): AccordionItem {
  return {
    namespace: 'add-value',
    header: <>
      <div class="with-icon">
        <span class="icon" dangerouslySetInnerHTML={{ __html: svgCheck }}></span>
        <h2>Add Value</h2>
      </div>
    </>,
    body: <>
      <form class="form-card bg-white">
        <div class="title has-icon">
          <span class="icon" dangerouslySetInnerHTML={{ __html: svgCheck }}></span>
          <span>Add Value</span>
        </div>

        <Field
          type="select"
          name="personId"
          prefix="aadd-position"
          label="Person *"
          options={optionsPeople}
        />

        <button type="submit" class="primary">Add Value</button>
      </form>
    </>
  }
}
