/**
 * frontend/src/components/FontSize.jsx
 */


import { useContext } from 'react'
import { FilmContext } from '../contexts'
import { RangeInput } from './RangeInput'


export const FontSize = (props) => {
  const { film, setSubtitleSize } = useContext(FilmContext)
  const { subtitleSize } = film


  const options = {
    className: "font-size",
    min: 4,
    max: 64,
    value: subtitleSize,
    values: [ 4, 6, 8, 12, 16, 24, 32, 48, 64 ],
    units: "px",
    title: "Subtitle size",
    action: setSubtitleSize
  }


  return (
    <RangeInput {...options} />
  )
}