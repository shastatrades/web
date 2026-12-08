// web/npm/hono-form/src/pipe/inputNumber.pipe.ts

import * as v from 'valibot'

export type PipeInputNumberOptions = {
  /** Message shown when the raw input is empty / whitespace-only. */
  errorMissing?: string
  /** Message shown when the input isn't a finite number (NaN / ±Infinity). */
  errorInvalid?: string
  /** Require the value to be an integer. */
  integer?: boolean
  /** Minimum value (inclusive). */
  min?: number
  /** Maximum value (inclusive). */
  max?: number
  /** Override the default `integer` message. */
  errorInteger?: string
  /** Override the default `min` message. */
  errorMin?: string
  /** Override the default `max` message. */
  errorMax?: string
}

/**
 * Builds a valibot pipe for a numeric HTML input.
 *
 * Trims the raw string, rejects empty values, coerces to `number`,
 * rejects NaN / ±Infinity, then applies optional integer / min / max checks.
 */
export function pipeInputNumber(options: PipeInputNumberOptions = {}) {
  const {
    errorMissing = 'This field is required',
    errorInvalid = 'Please provide a valid number',
    integer = false,
    min,
    max,
    errorInteger = 'Please provide a whole number',
    errorMin = min !== undefined ? `Must be at least ${min}` : 'Value is too small',
    errorMax = max !== undefined ? `Must be at most ${max}` : 'Value is too large',
  } = options

  return v.pipe(
    v.string(errorMissing),
    v.trim(),
    v.check((s: string) => s.length > 0, errorMissing),
    v.transform((s: string) => Number(s)),
    v.finite(errorInvalid),
    // All three checks below are unconditional; when the option is
    // undefined the predicate returns true and the message never fires.
    v.check((n: number) => !integer || Number.isInteger(n), errorInteger),
    v.check((n: number) => min === undefined || n >= min, errorMin),
    v.check((n: number) => max === undefined || n <= max, errorMax),
  )
}
