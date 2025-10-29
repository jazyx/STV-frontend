/**
 * frontend/src/pages/Watch/Transcript.jsx
 */


import { useContext, useRef, useEffect } from 'react'
import { FilmContext } from '../../contexts'


export const Transcript = () => {
  const { film, videoTime, jumpTo } = useContext(FilmContext)
  const { transcript } = film // "co-DE" | ""
  if (!transcript) { return }


  const currentRef = useRef()


  // Find the entire transcript to show
  const language = film.languages.find( language => (
    language.lang === transcript
  ))
  const { subtitles } = language
  if (!subtitles) { return }


  // Prepare the full transcript as <pre> elements
  const lines = subtitles.map(({ start, end, html }) => {
    const current = start < videoTime && end > videoTime
    const [ className, ref ] = (current)
      ? [ "current", currentRef ]
      : [ null, null ]


    return (
      <pre
        key={start}
        ref={ref}
        data-start={start}
        data-end={end}
        className={className}
        dangerouslySetInnerHTML={html}
        onClick={jumpToSubtitleStart}
      />
    )
  })


  function jumpToSubtitleStart({ target }) {
    target = target.closest("[data-start]")
    const { start, end } = target.dataset
    jumpTo(start)
  }


  const scrollForCurrent = () => {
    const current = currentRef.current

    if (current) {
      const parent = current.closest(".transcript")

      const {y: up, bottom: down} = parent.getBoundingClientRect()
      const { top, bottom } = current.getBoundingClientRect()

      if (top < up || bottom > down) {
        current.scrollIntoView(true);
      // } else if (bottom > down) {
      //   current.scrollIntoView(false);
      }
    }
  }


  useEffect(scrollForCurrent, [currentRef.current])


  return (
    <div
      className="transcript"
    >
      {lines}
    </div>
  )
}