// web/src/forms/ValueForms.tsx

import { Field } from '@hono-form'
import type { FC } from 'hono/jsx'
import svgCheck from '@src/svg/check.html?raw'
import svgPerson from '@src/svg/person.html?raw'
import { bindAccordionItems } from '@hono-directives'
import svgBriefcase from '@src/svg/briefcase.html?raw'
import { Accordion, AccordionItem } from '@hono-accordion'


export const ValueForms = (() => {
  return <>
    <div data-directive={bindAccordionItems()}>
      <Accordion items={[
        aiAddEmployeeBoard(),
        aiAddPosition(),
        aiAddValue(),
      ]} />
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

        <Field type="text" label="Name *" name="name" prefix="add-employee-board" />
        <button type="submit" class="primary">Add Employee / Board Member</button>
      </form>
    </>
  }
}


function aiAddPosition(): AccordionItem {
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

        <Field type="text" label="Name *" name="name" prefix="add-position" />
        <button type="submit" class="primary">Add Position</button>
      </form>
    </>
  }
}


function aiAddValue(): AccordionItem {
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

        <Field type="text" label="Name *" name="name" prefix="add-value" />
        <button type="submit" class="primary">Add Value</button>
      </form>
    </>
  }
}
