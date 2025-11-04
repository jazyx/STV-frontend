/**
 * src/pages/Watch/Layouts/Squarish.jsx
 */


import YouTube from 'react-youtube'

import { Loading } from './Loading'
import { Subtitles } from '../Subtitles'
import { Transcript } from '../Transcript'
import {  } from '../FullScreen'
import { Controls } from '../Controls'


export const Squarish = ({
  $ref,
  youtube,
  ready,
  onReady,
  onStateChange
}) => {

  // youTube = {
  //   videoId,
  //   height,
  //   width,
  //   opts: {
  //     playerVars: {
  //       autoplay: 0,
  //       cc_load_policy: 0
  //     }
  //   }
  // }

  const className = (ready)
    ? "squarish"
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
        <div className="viewer-wrapper">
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

          <Transcript />
        </div>
        <Controls />
      </div>
    </>
  )
}