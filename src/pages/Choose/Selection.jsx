/**
 * src/components/Catalog/Selection.jsx
 *
 * Displays information about the Film whose Card was most recently
 * clicked:
 *
 *   + VO Title (year of release)
 *   + blurb
 *   + Drop-down menus for available subtitle and transcript
 *     languages
 *   + Watch button
 *
 * Clicking on one of the drop-down menus sets the value for that
 * menu's field in FilmContext
 *
 * Clicking on Watch...
 */


import { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { FilmContext } from '../../contexts'
import { Language } from './Language'


export const Selection = ({
  languages,
  subtitles,
  transcript
}) => {
  const navigate = useNavigate()
  const { t } = useTranslation()
  const {
    setLanguage,
    preload
  } = useContext(FilmContext)

  // const { languages } = film

  // if (!title) {
  //   return
  // }

  // const blurb = languages.find(
  //   ({ lang }) => lang === vo // TODO: use UI language|flag buttons
  // ).blurb

  const select = ({ target }) => {
    const { name, value } = target
    setLanguage(name, value)
  }

  const sProps = {
    field: "subtitles",
    value: subtitles,
    languages,
    // value: subtitles,
    select
  }

  const tProps = {
    field: "transcript",
    value: transcript,
    languages,
    // value: transcript,
    select
  }

  const startWatching = () => {
    // Start preloading SRT files and the YouTube player
    preload()
    // Show the Watch screen: Loading will show initially.
    navigate("/watch")
  }

  return (
    <div className="selection">
      {/* <p>{blurb}</p> */}

      <div className="languages">
        <Language {...sProps}/>
        <Language {...tProps}/>
      </div>

      <button
        className="watch primary"
        onClick={startWatching}
      >
        {t("watch")}
      </button>
  </div>
  )
}