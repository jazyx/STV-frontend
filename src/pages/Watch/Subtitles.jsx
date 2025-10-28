/**
 * frontend/src/pages/Watch/Subtitles.jsx
 */


import { useContext } from 'react'
import { FilmContext } from '../../contexts'


export const Subtitles = () => {
  const { videoTime, timings } = useContext(FilmContext)

  if (!timings) { return }

  const timing = timings.find(({ start, end }) => (
    start <= videoTime && end > videoTime
  ))
  const subtitle = timing?.html

  if (!subtitle) { return }

  return (
    <div className="subtitles">
      <pre
        dangerouslySetInnerHTML={subtitle}
      />
    </div>
  )
}