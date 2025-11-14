/**
 * frontend/src/pages/Watch/Subtitles.jsx
 */


import { useContext, useState } from 'react'
import { FilmContext } from '../../contexts'

import { msToHMS } from '../../utilities/msToHMS'


export const Subtitles = () => {
  const {
    videoTime,
    subTimings,
    subTweak: tweak
  } = useContext(FilmContext)
  const [ current, setCurrent ] = useState("")
  

  if (!subTimings) { return }

  const time = videoTime + tweak[0] + tweak[1]

  const timings = subTimings.find(({ start, end }) => (
    start <= time && end > time
  ))
  const subtitle = timings?.html

  // if (subtitle && current !== subtitle.__html) {
  //   setCurrent(subtitle.__html)
  //   const timeStamp = msToHMS(time) 
  //   console.log("subtitle:", subtitle.__html, timeStamp)
  // }

  // console.log("videoTime:",videoTime, ", currentTime:", time, subtitle)

  if (!subtitle) { return }

  return (
    <div className="subtitles">
      <pre
        dangerouslySetInnerHTML={subtitle}
      />
    </div>
  )
}