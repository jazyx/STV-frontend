/**
 * frontend/src/components/Contextual.jsx
 *
      + Language
      + Font-size
      + [Background opacity]
      + [toUpperCase]
      + Timing tweak

 */


import { useState, useContext } from 'react'
import { FilmContext } from '../contexts'
import { Language } from './Language'


export const Contextual = ({ field }) => {
  const [ closed, setClosed ] = useState(true)
  const {
    film,
    subtitles,  // only one will
    transcript, // be used
    changeLanguage
  } = useContext(FilmContext)

  const className = closed ? field : `${field} settings`


  const toggleOpen = () => {
    setClosed(!closed)
  }

  const select = ({ target }) => {
    const { name: field, value: code } = target
    changeLanguage({ field, code })
  }

  const props = {
    field,
    languages: film.languages,
    select,
    value: { subtitles, transcript }[field]
  }


  return (
    <div
      className={`${field}-settings`}
    >
      <div
        className="button"
        onClick={toggleOpen}
      >
        {field}
      </div>
      { !closed && (
        <div
          className="settings"
        >
          <Language {...props} />
        </div>
      )}
    </div>
  )
}