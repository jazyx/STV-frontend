/**
 * src/components/TweakTiming.jsx
 *
 * Creates a range input element with values from -10 to +10,
 * which can be used to set the value for `tweak` for the subtitles
 * language of the current film. The value will be updated in real
 * time, as the range slider is dragged. When it is released, a
 * new stable value will be applied.
 *
 * film.languages[with the subtitles].tweak is an array with two
 * integer entries: [ stable, transient ]. The applied value of
 * tweak is stable + transient. This is added to the database
 * value of offset. All numbers are integer milliseconds.
 */


import { useContext } from 'react'
import { FilmContext } from '../contexts'


const MILLISECOND_STEPS = [
  0,
  25,
  50,
  100,
  200,
  500,
  1000,
  2000,
  5000,
  10000,
  20000
]



export const TweakTiming = (props) => {
  const { film, setTweak } = useContext(FilmContext)
  const { subtitles, languages } = film
  const language = languages.find( language => (
    language.lang === subtitles
  ))
  const tweak = language?.tweak // [ stable, transient ]

  if (!tweak) {
    // Subtitles are not active
    return ""
  }


  const getValue = (index) => {
    const sign = index < 0 ? -1 : 1
    return sign * MILLISECOND_STEPS[Math.abs(index)]
  }


  const treatInput = ({ target }) => {
    if (tweak.indexOf("changed") < 0) {
      const value = getValue(Number(target.value))
      tweak[1] = value
      console.log("input tweak:", tweak)
      setTweak([ ...tweak ])

    } else {
      tweak.pop()
    }
  }


  const treatChange = ({ target }) => {
    const value = getValue(Number(target.value))
    tweak[0] += value
    tweak[1] = 0
    tweak.push("changed")
    console.log("changed tweak:", tweak)
    setTweak([ ...tweak ])
  }


  const getSeconds = (number, unit ) => {
    const sign = (number)
      ? (number < 0 )
        ? "-"
        : "+"
      : ""
    number = Math.abs(number)
    let decimal = (number % 1000)
    const units = (number - decimal) / 1000
    decimal = (!decimal)
      ? "000"
      : (decimal < 10)
        ? decimal + "00"
        : (decimal < 100)
          ? decimal + "0"
          : decimal
    return sign + units + "." + decimal + (unit || "")
  }


  const getIndex = number => {
    const sign = number < 0 ? -1 : 1
    number = Math.abs(number)
    return sign * MILLISECOND_STEPS.indexOf(number)
  }


  const stable = getSeconds(tweak[0] + tweak[1], " s")
  const value = getIndex(tweak[1])
  const transient = getSeconds(tweak[1])

  console.log("tweak:", tweak, ", value:", value)

  return (
    <div>
      <div className="timing">
        <span>Timing offset: </span>
        <output
          type="text"
          className="stable"
        >
          {stable}
        </output>
      </div>
      <div>
        <input
          type="range"
          className="tweak"
          value={value}
          min="-10"
          max="10"
          onInput={treatInput}
          onMouseUp={treatChange}
        />
      </div>
      <output
        type="text"
        className="transient"
      >
        {transient}
      </output>
    </div>
  )
}