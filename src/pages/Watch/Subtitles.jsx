/**
 * frontend/src/pages/Watch/Subtitles.jsx
 */


import { useContext } from 'react'
import { FilmContext } from '../../contexts'


export const Subtitles = () => {
  const {
    videoTime,
    subTimings,
    subTweak: tweak
  } = useContext(FilmContext)

  if (!subTimings) { return }

  const time = videoTime + tweak[0] + tweak[1]

  const timings = subTimings.find(({ start, end }) => (
    start <= time && end > time
  ))
  const subtitle = timings?.html

  console.log("videoTime:",videoTime, ", currentTime:", time, subtitle)

  if (!subtitle) { return }

  return (
    <div className="subtitles">
      <pre
        dangerouslySetInnerHTML={subtitle}
      />
    </div>
  )
}