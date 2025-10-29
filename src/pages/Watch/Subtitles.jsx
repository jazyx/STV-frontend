/**
 * frontend/src/pages/Watch/Subtitles.jsx
 */


import { useContext } from 'react'
import { FilmContext } from '../../contexts'


export const Subtitles = () => {
  const { videoTime, subTimings } = useContext(FilmContext)

  if (!subTimings) { return }

  const timings = subTimings.find(({ start, end }) => (
    start <= videoTime && end > videoTime
  ))
  const subtitle = timings?.html

  if (!subtitle) { return }

  return (
    <div className="subtitles">
      <pre
        dangerouslySetInnerHTML={subtitle}
      />
    </div>
  )
}