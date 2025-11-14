/**
 * frontend/src/components/RangeInput.jsx
 */


import { useState } from 'react'


export const RangeInput = ({
  className,
  min,
  max,
  value,
  values,
  units,
  title,
  action
}) => {
  const [ changed, setChanged ] = useState(false)


  if (Object.isArray(values)) {
    // Set up range input with one step for each entry in array.
    // Allow for the array to include negative values (in which
    // case it is also assumed to include 0).

    // Assume values are sorted numerically
    if (!values[0]) {
      // The array starts with zero. Treat simply
      min = 0
      max = values.length - 1

    } else {
      const plusIndex = values.findIndex( value => (
        value > 0
      ))

      if (plusIndex < 0) {
        // All values are zero or less. Ensure max is 0 if the
        // last number is zero, or negative if not
        const anchor = !values.slice(-1)[0] + 0 // 0 | 1 if has 0
        min = anchor - values.length 
        max = anchor - 1

      } else {
        // ASSUME THE VALUE JUST BEFORE plusIndex IS 0, SO THERE
        // WILL BE plusIndex - 1 NEGATIVE VALUES
        // Ex: [ -2, -1, 0, 1, 2] <<< plusIndex = 3, so the 0 is
        // at a[2] and there are 2 negative values, a.length is 5
        // and there are 5 - plusIndex = 2 positive values.
        min = 1 - plusIndex
        max = values.length - plusIndex
      }
    }
  }


  const getValue = (index) => {
    if (Object.isArray(values)) {
      const sign = index < 0 ? -1 : 1
      return sign * values[Math.abs(index)]
    }

    return index // value as is
  }


  const startInput = () => {
    setChanged(false)
  }


  const treatInput = ({ target }, finalInput) => {
    if (changed) {
      return 
    }

    const value = getValue(Number(target.value))

    action(value, finalInput)
  }


  const treatChange = event => {
    treatInput(event, true) // increment stable by transient 
    setChanged(true)
  }
    

  return (
    <label
      className={className || null}
    >
      <span className="title">{title}</span>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onMouseDown={startInput}
        onInput={treatInput}
        onMouseUp={treatChange}
      />
      <output /><span className="units">{units}</span>
    </label>
  )
}