/**
 * src/pages/Watch/Layouts/Portrait.jsx
 */


import YouTube from 'react-youtube'

import { Loading } from './Loading'
import { Subtitles } from '../Subtitles'
import { Transcript } from '../Transcript'
import { FullScreen } from '../FullScreen'
import { Controls } from '../Controls'


export const Portrait = ({
  $ref,
  youtube,
  ready,
  onReady,
  onStateChange
}) => {

  // const youtube = {
  //   id: "youtube-player",   // for iframe
  //   opts: {
  //     width,
  //     height,
  //     ...
  //   }
  // }

  // console.log("props:", props)
  const className = (ready)
    ? "portrait"
    : "hidden"



  //// YouTube needs to be hidden until ready is true,
  //// Loading should be shown until then
  return (
    <>
      { !ready && <Loading /> }
      <div
        id="video"
        className={className}
      >
        <div className="film-wrapper">
          <YouTube
            {...youtube}
            ref={$ref}
            id="youtube-player"   // for iframe
            onReady={onReady}
            onStateChange={onStateChange}
          />
          <Subtitles />
        </div>
        
        <div className="controls-wrapper">
          <Transcript />
          <Controls />
        </div>
        <FullScreen />
      </div>
    </>
  )
}