/**
 * src/components/Video/Player.jsx
 */


import { useRef, useEffect, useContext } from 'react'
import YouTube from 'react-youtube'

import { FilmContext } from '../../contexts'

import { Loading } from './Loading'
import { Subtitles } from './Subtitles'
import { Transcript } from './Transcript'
import { Controls } from '../../components/Controls'


export const Player = (props) => {
  const {
    youtube,
    setCurrentTime,
    jumpTo,
    jumpToTime,
  } = useContext(FilmContext)
  const {
    isPortrait,
    isSquarish,
    isLandscape,
    isVista,
    isLetterbox
  } = props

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

  const playerRef = useRef()

  // Create a className like "portrait" or null
  const className = (
    Object.entries(props).find(
      ([ key, value ]) => (value === true)
    ) || [ "" ] // [ "isXxxxxx", true ] || [ "" ]
  )
  .shift()       //  "isXxxxxx" || ""
  .substring(2)  //    "Xxxxxx" || ""
  .toLowerCase() //    "xxxxxx" || ""
  || null        //    "xxxxxx" || null

  // console.log("className:", className)


  // HACK which should prevent postMessage from being blocked
  if (!window.YTConfig) {
    window.YTConfig = {
      host: 'https://www.youtube.com'
    }
  } else {
    window.YTConfig.host = 'https://www.youtube.com'
  }


  const trackTime = () => {
    if (playerRef.current) {
      const player = playerRef.current

      const startTracking = () => {
        if (player && player.getCurrentTime) {
          setCurrentTime(player.getCurrentTime());
        }
      }

      // Stop polling if video is paused or ended
      const stopTracking = () => clearInterval(interval)

      // Every 100ms, get the current time
      const interval = setInterval(startTracking, 100)

      player.addEventListener('onStateChange', (event) => {
        if (event.data === 2 || event.data === 0) {
          // 2 = paused, 0 = ended
          stopTracking()
        }
      });
    }
  }


  const onStateChange = ({ data }) => {
    // -1: UNSTARTED  — Video has not started playing yet.
    //  0: ENDED      — Video has finished playing.
    //  1: PLAYING    — Video is playing.
    //  2: PAUSED     — Video is paused.
    //  3: BUFFERING  — Video is buffering.
    //  5: VIDEO CUED — Video is cued (not yet playing).

    // const state = [
    //   -1: "UNSTARTED"
    //    0: "ENDED"
    //    1: "PLAYING"
    //    2: "PAUSED"
    //    3: "BUFFERING"
    //    5: "CUED"
    // ][data] || "UNEXPECTED VALUE"

    if (data === 1) {
      trackTime()
    }
  }


  const onReady = ({ target }) => {
    console.log("About to Pause; onReady called by:", target.videoTitle )
    playerRef.current = target;
    // target.pauseVideo()
  }


  const seek = () => {
    if (jumpToTime) {
      // Attempt to push the address bar off the mobile screen
      window.scrollTo(0, 1)

      if (playerRef.current) {
        playerRef.current.seekTo(jumpToTime)
      }

      jumpTo(0)
    }
  }


  useEffect(seek, [jumpToTime])



  // return (
  //   <Layout
  //     youtube={youtube}
  //     $ref={playerRef}
  //     ready={!!playerRef.current}
  //     id="youtube-player"   // for iframe
  //     onReady={onReady}
  //     onStateChange={onStateChange}
  //   />
  // )

  return (
    <>
      { !playerRef.current && <Loading /> }

      <div
        id="video"
        className={className}
      >
        <div className="left">
          { isLandscape && <Controls /> }

          <div className="film-wrapper">
            <YouTube
              {...youtube}
              ref={playerRef}
              id="youtube-player"   // for iframe
              onReady={onReady}
              onStateChange={onStateChange}
            />
            <Subtitles />
          </div>

          { (isPortrait || isSquarish) && (
            <div className="controls-wrapper">
              <Transcript />
              { isPortrait && <Controls /> }
            </div>
          )}

          { isLandscape && ( <div className="spacer" /> )}
        </div>

        { (isLandscape || isVista || isLetterbox) && (
            <div className="middle">
            { isVista && <Controls />}
              <Transcript />
            </div>
          )
        }

        { (isSquarish || isLetterbox) && (
            <div className="right">
              <Controls />
            </div>
          ) }
      </div>
    </>
  )
}