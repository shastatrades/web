// web/src/validators/inUpStaffPosition.validator.ts

import * as v from 'valibot'
import { enumStaffPositions } from '@src/enums/staffPositions.enum'
import { pipeInputNumber, pipeSelect, Validator } from '@hono-form'


export const inUpStaffPositionValidator = new Validator(
  v.pipe(
    v.object({
      positionId: pipeSelect({
        values: enumStaffPositions.array.map(v => String(v.id)),
        errorMissing: 'Please provide a position',
        errorInvalid: 'Please provide a valid position',
      }),
      rate: pipeInputNumber({
        errorMissing: 'Please provide an hourly rate',
        errorInvalid: 'Please provide a valid hourly rate'
      })
    }),
    v.forward(
      v.check(
        // non-supporting positions must have a 0.00 rate
        (input) => {
          const position = enumStaffPositions.get(Number(input.positionId))
          // pipeSelect already guarantees a valid id, but stay defensive
          return position === undefined || position.supportsHourlyRate || input.rate === 0
        },
        'Rate must be 0.00 for positions that do not support an hourly rate',
      ),
      ['rate'],
    ),
  )
)
