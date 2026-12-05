// web/src/api/forms.api.tsx

import { Hono } from 'hono'
import { validator } from '@hono-api/be'
import { ValueForms } from '@src/forms/ValueForms'
import { IncomeForms } from '@src/forms/IncomeForms'
import { ExpenseForms } from '@src/forms/ExpenseForms'
import { formPagesValidator } from '@src/validators/formPages.validator'


export default new Hono()
  .get(
    '/:variant?',
    validator('param', formPagesValidator.schema),
    async (c) => {
      switch (c.req.valid('param').variant) {
        case 'income': return c.html(<IncomeForms />)
        case 'expenses': return c.html(<ExpenseForms />)
        case 'value': return c.html(<ValueForms />)
      }
    }
  )
