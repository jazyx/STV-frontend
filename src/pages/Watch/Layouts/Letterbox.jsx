/**
 * frontend/src/pages/Watch/Layouts/Letterbox.jsx
 */


import YouTube from 'react-youtube'

import { Subtitles } from '../Subtitles'
import { Transcript } from '../Transcript'
import { FullScreen } from '../FullScreen'
import { Controls } from '../Controls'


export const Letterbox = ({ youtube }) => {

  return <h1>Letterbox goes here</h1>

  return (
    <div
      id="video"
    >
      <div className="wrapper">
        <YouTube
          {...youTube}
          ref={playerRef}
          id="youtube-player"   // for iframe
          onReady={onReady}
          onStateChange={onStateChange}
        />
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