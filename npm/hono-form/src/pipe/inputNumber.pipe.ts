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
  /**
   * Require the value to land on this increment, relative to `min` (or `0`),
   * mirroring the HTML `step` attribute. E.g. `step: 0.25` allows 6.25, 6.5, 6.75…
   */
  step?: number
  /** Override the default `integer` message. */
  errorInteger?: string
  /** Override the default `min` message. */
  errorMin?: string
  /** Override the default `max` message. */
  errorMax?: string
  /** Override the default `step` message. */
  errorStep?: string
}

/**
 * Builds a valibot pipe for a numeric HTML input.
 *
 * Trims the raw string, rejects empty values, coerces to `number`,
 * rejects NaN / ±Infinity, then applies optional integer / min / max / step checks.
 */
export function pipeInputNumber(options: PipeInputNumberOptions = {}) {
  const {
    errorMissing = 'This field is required',
    errorInvalid = 'Please provide a valid number',
    integer = false,
    min,
    max,
    step,
    errorInteger = 'Please provide a whole number',
    errorMin = min !== undefined ? `Must be at least ${min}` : 'Value is too small',
    errorMax = max !== undefined ? `Must be at most ${max}` : 'Value is too large',
    errorStep = step !== undefined ? `Must be in increments of ${step}` : 'Invalid value',
  } = options

  if (step !== undefined && !(step > 0)) {
    throw new Error('`step` must be a positive number')
  }

  // HTML spec: step base is `min` when present, otherwise 0.
  const stepBase = min ?? 0
  const EPSILON = 1e-9

  return v.pipe(
    v.string(errorMissing),
    v.trim(),
    v.check((s: string) => s.length > 0, errorMissing),
    v.transform((s: string) => Number(s)),
    v.finite(errorInvalid),

    // checks below are unconditional = IF option is undefined THEN the predicate returns true AND the message never fires
    v.check((n: number) => !integer || Number.isInteger(n), errorInteger),
    v.check((n: number) => min === undefined || n >= min, errorMin),
    v.check((n: number) => max === undefined || n <= max, errorMax),
    v.check((n: number) => {
      if (step === undefined) return true
      const k = (n - stepBase) / step
      return Math.abs(k - Math.round(k)) < EPSILON
    }, errorStep),
  )
}
