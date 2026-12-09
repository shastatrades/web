// web/src/forms/ValueForms.tsx

import { css, Style } from 'hono/css'
import type { FC } from 'hono/jsx'
import { ModalConfirm } from '@hono-modal'
import { olStyle } from '@src/lib/olStyle'
import svgClose from '@src/svg/close.html?raw'
import svgCheck from '@src/svg/check.html?raw'
import svgPerson from '@src/svg/person.html?raw'
import { Field, type FieldOption } from '@hono-form'
import svgBriefcase from '@src/svg/briefcase.html?raw'
import { Accordion, AccordionItem } from '@hono-accordion'
import { enumStaffPositions } from '@src/enums/staffPositions.enum'
import { bindAccordionItems, bindAddValue, onModalToggle } from '@hono-directives'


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
    <div data-directive={bindAddValue()} class="value-forms">
      <div data-directive={bindAccordionItems()}>
        <Accordion items={[
          aiAddValue({ optionsPeople, optionsStaffPositions }),
          aiAddPosition({ optionsPeople, optionsStaffPositions }),
          aiAddEmployeeBoard(),
        ]} />
      </div>

      <Position />
      <ModalInUpPosition optionsStaffPositions={optionsStaffPositions} />
      <ModalConfirm message="Are you sure you'd love to delete this position?" />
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
      <Style>{olStyle}</Style>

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

        <div id="positions-label" class="hidden">Positions</div>

        <ol id="positions" class="styled hidden" aria-labelledby="positions-label"></ol>

        <div class="even">
          <button data-insert-position-btn type="button" class="orange">Add Position</button>
          <button type="submit" class="primary">Add Person</button>
        </div>
      </form>
    </>
  }
}


const ModalInUpPosition = (({ optionsStaffPositions }) => {
  return <>
    <div id="modal-inup-position" aria-labelledby="modal-inup-position-title" class="modal-wrapper modal-hidden" role="dialog" aria-modal="true">
      <button data-directive={onModalToggle('modal-inup-position')} class="backdrop" type="button" />

      <div class="modal">
        <div class="header">
          <span id="modal-inup-position-title">Add Position</span>
          <button
            class="close"
            type="button"
            data-directive={onModalToggle('modal-inup-position')}
            dangerouslySetInnerHTML={{ __html: svgClose }} />
        </div>

        <div class="scroll">
          <form class="bg-white">

            <Field
              type="select"
              prefix="modal-inup-position"
              name="positionId"
              label="Position *"
              options={optionsStaffPositions}
            />

            <Field type="number" name="rate" prefix="modal-inup-position" label="Hourly Rate ($ USD) *" placeholder="16.90" attrs={{ step: 'any', inputmode: 'decimal' }} />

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


const Position = (() => {
  return <>
    <template id="template-position">
      <li data-li>
        <header>
          <span class="count" aria-hidden="true" />
          <div class="main">
            <h2 data-description class="description" />
            <p class="meta">
              <span data-rate class="amt" />
            </p>
          </div>
          <div class="actions">
            <button data-edit-button type="button" class="btn edit">Edit</button>
            <button data-delete-button type="button" class="btn del">Delete</button>
          </div>
        </header>
      </li>
    </template>
  </>
}) satisfies FC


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


function aiAddValue({ optionsPeople, optionsStaffPositions }: { optionsPeople: FieldOption[], optionsStaffPositions: FieldOption[] }): AccordionItem {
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
          prefix="add-value"
          label="Person *"
          options={optionsPeople}
        />

        <Field
          type="select"
          prefix="add-value"
          name="positionId"
          label="Position *"
          options={optionsStaffPositions}
        />

        <Field type="date" name="startDate" prefix="add-value" label="Date *" now={true} />

        <Field type="number" name="hours" prefix="add-value" label="Hours Worked *" placeholder="6.25" attrs={{ step: '0.25', min: '0.25', inputmode: 'decimal' }} />

        <div class="note blue">
          <span class="ic" aria-hidden="true">i</span>
          <span>0.25 hours = 15 minutes</span>
        </div>

        <Field type="textarea" name="hours" prefix="add-value" label="Description *" placeholder="Completed framing for Betty Vance's accessible ramp " />

        <Field type="file" label="Photos: (Before / During / After)" name="img1" prefix="add-value" />
        <Field type="file" name="img2" prefix="add-value" />
        <Field type="file" name="img3" prefix="add-value" />

        <button type="submit" class="primary">Add Value</button>
      </form>
    </>
  }
}
