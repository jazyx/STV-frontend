/**
 * frontend/src/pages/Watch/Layouts/Portrait.jsx
 */


import { forwardRef } from 'react'
import YouTube from 'react-youtube'

import { Loading } from './Loading'
import { Subtitles } from '../Subtitles'
import { Transcript } from '../Transcript'
import { FullScreen } from '../FullScreen'
import { Controls } from '../Controls'


export const Portrait = forwardRef(({
  youtube,
  $ref,
  ready,
  onReady,
  onStateChange
}) => {


  console.log("Portrait ready:", ready, youtube)

  const props = {
    ...youtube,

    ref: $ref,
    id: "youtube-player",   // for iframe
    onReady,
    onStateChange
  }

  console.log("props:", props)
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
        <div className="wrapper">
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
        <Controls className="portrait" />
        <FullScreen />
      </div>
    </>
  )
})