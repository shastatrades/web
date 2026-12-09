// web/npm/hono-form/src/Field.tsx

import type { FC } from 'hono/jsx'
import { localNow } from '@hono-directives'

export const Field: FC<FieldProps> = (props: FieldProps) => {
  let field = <></>

  const fieldID = props.type + '--' + props.prefix + '--' + props.name
  const errorID = 'error-message--' + props.prefix + '--' + props.name

  const errorElement = <div id={errorID} data-field={props.name} role="status" aria-live="polite" class="error-message" />

  switch (props.type) {
    case 'tel':
    case 'text':
    case 'date':
    case 'file':
    case 'email':
    case 'number':
    case 'password':
    case 'datetime-local':
      field = <input
        {...props.attrs}
        type={props.type}
        id={fieldID}
        name={props.name}
        value={props.type === 'file' ? '' : (props.value ?? '')}
        placeholder={props.type === 'file' ? '' : (props.placeholder ?? '')}
        aria-describedby={errorID}
        aria-required={props.required ? "true" : undefined}
        {...((props.type === 'date' || props.type === 'datetime-local') && props.now && props.value == null && { 'data-directive': localNow() })}
        />
      break
    case 'textarea':
      field = <>
        <textarea
          {...props.attrs}
          id={fieldID}
          name={props.name}
          placeholder={props.placeholder ?? ''}
          aria-describedby={errorID}
          aria-required={props.required ? "true" : undefined}
        >{props.value ?? ''}</textarea>
      </>
      break
    case 'select':
      field = <>
        <select
          {...props.attrs}
          id={fieldID}
          name={props.name}
          aria-describedby={errorID}
          aria-required={props.required ? "true" : undefined}
        >
          {
            props.placeholder && <>
              <option value="" selected={props.value === '' ? true : undefined}>{props.placeholder}</option>
            </>
          }
          {
            props.options.map(item => <>
              <option value={item.value} selected={props.value === item.value ? true : undefined}>
                {item.label}
              </option>
            </>)
          }
        </select>
      </>
      break
    case 'checkbox': {
      const fieldsetID = 'fieldset--' + props.prefix + '--' + props.name
      const checkedValues = new Set<string>(
        Array.isArray(props.value)
          ? props.value
          : props.value !== undefined
            ? [props.value]
            : []
      )

      const checkboxes = props.options.map(item => {
        const id = fieldID + '--' + item.value

        return <>
          <div class="checkbox">
            <input
              {...props.attrs}
              type="checkbox"
              id={id}
              name={props.name}
              value={item.value}
              checked={checkedValues.has(item.value)} />
            <label for={id}>{item.label}</label>
          </div>
        </>
      })

      return <>
        <fieldset id={fieldsetID} aria-describedby={errorID} class="field checkboxes">
          <legend>{props.label ?? props.placeholder}</legend>
          {checkboxes}
          {errorElement}
        </fieldset>
      </>
    }
  }

  return <>
    <div class="field">
      <label for={fieldID}>{props.label ?? props.placeholder}</label>
      {field}
      {errorElement}
    </div>
  </>
}


export type FieldOption = {
  readonly value: string,
  readonly label: string,
}

/**
 * Arbitrary HTML attributes forwarded verbatim to the underlying form control.
 * Use for things like `autocomplete`, `min`, `max`, `step`, `pattern`, `inputmode`, `disabled`, etc.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type FieldAttrs = Record<string, any>

export type FieldProps =
  | FieldPropsSelect
  | FieldPropsCheckbox
  | FieldPropsSimple
  | FieldPropsDate


type FieldPropsBase = {
  prefix: string,
  name: string,
  required?: boolean,
  placeholder?: string,
  label?: string,
  /**
   * Extra HTML attributes to apply to the underlying form control.
   * @example
   *   <Field type="text" name="email" prefix="contact" attrs={{ autocomplete: 'off' }} />
   *   <Field type="number" name="age"  prefix="contact" attrs={{ min: 0, max: 120 }} />
   */
  attrs?: FieldAttrs,
}


type FieldPropsValue = {
  value?: string,
}


type FieldPropsSimple = FieldPropsBase & FieldPropsValue & {
  type: 'tel' | 'text' | 'email' | 'password' | 'number' | 'textarea' | 'file'
}


type FieldPropsSelect = FieldPropsBase & FieldPropsValue & {
  type: 'select',
  options: readonly FieldOption[],
}


type FieldPropsCheckbox = FieldPropsBase & {
  type: 'checkbox',
  value?: string | string[],
  options: readonly FieldOption[],
}

type FieldPropsDate = FieldPropsBase & FieldPropsValue & {
  type: 'date' | 'datetime-local',
  now?: boolean,
}
