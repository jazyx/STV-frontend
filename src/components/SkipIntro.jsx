/**
 * frontend/src/components/SkipIntro.jsx
 */


import { useContext } from 'react'
import { FilmContext } from '../contexts'


export const SkipIntro = (props) => {
  const {
    film,
    videoTime,
    skipIntro
  } = useContext(FilmContext)


  if (!videoTime || videoTime < film.intro) {
    return (
      <button
        className="skipIntro primary"
        onClick={skipIntro}
      >
        Skip Intro
      </button>
    )
  }
}