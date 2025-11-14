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
import { TweakTiming } from './TweakTiming'
import { FontSize } from './FontSize'


export const Contextual = ({ field }) => {
  const [ closed, setClosed ] = useState(true)
  const {
    film,
    changeLanguage
  } = useContext(FilmContext)


  const {
    subtitles,  // only one will
    transcript, // be used
  } = film


  const toggleOpen = () => {
    setClosed(!closed)
  }


  const select = ({ target }) => {
    const { name: field, value: code } = target
    changeLanguage({ field, code })
    toggleOpen()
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
      <button
        type="button"
        onClick={toggleOpen}
      >
        <img src={`/icons/${field}.svg`} alt={field} />
      </button>
      { !closed && (
        <div
          className="settings"
        >
          <Language {...props} />
          {( field === "subtitles" ) && 
            <>
              <TweakTiming />
              {/* <FontSize /> */}
            </>
          }
        </div>
      )}
    </div>
  )
}