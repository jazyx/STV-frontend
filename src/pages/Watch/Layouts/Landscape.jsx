/**
 * src/pages/Watch/Layouts/Landscape.jsx
 */


import YouTube from 'react-youtube'

import { Loading } from './Loading'
import { Subtitles } from '../Subtitles'
import { Transcript } from '../Transcript'
import { FullScreen } from '../FullScreen'
import { Controls } from '../Controls'


export const Landscape = ({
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

  const className = (ready)
    ? "landscape"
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
          <Controls />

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
        </div>
        <Transcript />
        <FullScreen />
      </div>
    </>
  )
}