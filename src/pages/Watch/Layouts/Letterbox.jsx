/**
 * frontend/src/pages/Watch/Layouts/Letterbox.jsx
 */


import { Player } from '../Player'
import { Subtitles } from '../Subtitles'
import { Transcript } from '../Transcript'
import { FullScreen } from '../FullScreen'
import { Controls } from '../Controls'


export const Letterbox = (props) => {


  return (
    <div
      id="video"
    >
      <div className="wrapper">
        <Player {...props} />
        <Subtitles />
      </div>
      <div className={controlsClass}>
        <Transcript />
        <Controls className="controls"/>
      </div>
      <FullScreen />
    </div>
  )
}