/**
 * frontend/src/pages/Watch/Layouts/Portrait.jsx
 */



import { Player } from '../Player'
import { Subtitles } from '../Subtitles'
import { Transcript } from '../Transcript'
import { FullScreen } from '../FullScreen'
import { Controls } from '../Controls'


export const Portrait = (props) => {


  <div
    id="video"
  >
    <div className="wrapper">
      <Player {...props} />
      <Subtitles />
    </div>
    <Transcript />
    <Controls className={`controls ${controlsClass}`} />
    <FullScreen />
  </div>
}