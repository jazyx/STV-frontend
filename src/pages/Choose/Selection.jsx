/**
 * src/components/Catalog/Selection.jsx
 *
 * Displays information about the Film whose Card was most recently
 * clicked:
 *
 *   + blurb
 *   + Drop-down menus for available subtitle and transcript
 *     languages
 *   + Watch button
 *
 * Clicking on one of the drop-down menus sets the value for that
 * menu's field in FilmContext
 *
 * Clicking on Watch loads the appropriate SRT files and jumps to
 * the /watch route
 */


import { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { FilmContext } from '../../contexts'
import { Language } from '../../components/Language'


export const Selection = ({
  languages,
  subtitles,
  transcript,
  elapsed
}) => {
  const navigate = useNavigate()
  const { t } = useTranslation()
  const {
    setLanguage,
    preload,
    jumpTo
  } = useContext(FilmContext)

  const select = ({ target }) => {
    const { name: field, value: code } = target
    setLanguage({ field, code })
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


  const resume = () => {
    startWatching()
    // HACK: wait one second for the YouTube player to get together
    setTimeout(() => jumpTo(elapsed), 1000)
  }


  const startWatching = () => {
    // Start preloading SRT files and the YouTube player
    preload()
    // Show the Watch screen: Loading will show initially.
    navigate("/watch")
  }


  const buttons = (elapsed)
    ? (
        <div className="buttons">
            {elapsed && <button
                className="continue primary"
                onClick={resume}
              >
                {t("continue")}
              </button>
            }
            <button
              className="watch"
              onClick={startWatching}
            >
              {t("watch")}
            </button>
          </div>
      )
    : (
        <button
          className="watch primary"
          onClick={startWatching}
        >
          {t("watch")}
        </button>
      )


  return (
    <div className="selection">
      {/* <p>{blurb}</p> */}

      <div className="languages">
        <Language {...sProps}/>
        <Language {...tProps}/>
      </div>

      {buttons}
  </div>
  )
}