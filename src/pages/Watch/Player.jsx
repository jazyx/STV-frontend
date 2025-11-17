/**
 * src/components/Video/Player.jsx
 */


import { useRef, useEffect, useContext } from 'react'
import YouTube from 'react-youtube'
import { useAnimationFrame } from '../../hooks/useAnimationFrame'
import { FilmContext } from '../../contexts'

import { Loading } from './Loading'
import { Subtitles } from './Subtitles'
import { Transcript } from './Transcript'
import { SkipIntro, Controls } from '../../components/'



export const Player = (props) => {
  const {
    youtube,
    setVideoTime,
    setElapsed,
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
  
  useAnimationFrame(trackEveryFrame)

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
  const minuteRef = useRef(0)


  function trackEveryFrame() {
    if (playerRef.current?.getCurrentTime) {
      const currentTime = playerRef.current.getCurrentTime()

      if (isNaN(currentTime)) {
        return
      } else if (currentTime > 20000) {
        // For some reason getCurrentTime() is giving milliseconds
        return console.log("how!?", currentTime)
      }

      const milliseconds = Math.floor(currentTime * 1000)
      const minutes = Math.floor(currentTime / 60)

      if (minuteRef.current !== minutes) {
        // Update elapsed in localStorage every minute
        minuteRef.current = minutes // no re-render
        setElapsed(milliseconds)   // same render as setVideoTime
      }

      setVideoTime(milliseconds);
    }
  }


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

  // HACK which should prevent postMessage from being blocked
  if (!window.YTConfig) {
    window.YTConfig = {
      host: 'https://www.youtube.com'
    }
  } else {
    window.YTConfig.host = 'https://www.youtube.com'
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
      // trackTime()
    }
  }


  const onReady = ({ target }) => {
    playerRef.current = target;
  }


  const seek = () => {
    if (jumpToTime) {

      if (jumpToTime > 20000000) {
        console.log("how!?", jumpToTime)
      }
      if (playerRef.current && playerRef.current.seekTo) {
        console.log("seeking", typeof jumpToTime, jumpToTime < 0)

        if (jumpToTime < 0) {
          const newJump = Math.round(jumpToTime * 1000 + 1)
          // console.log("stopping seek", newJump)
          jumpTo(newJump)

        } else {
          try {
            // console.log("jumpTo:", jumpToTime)
            playerRef.current.seekTo(jumpToTime)
            // console.log("currentTime:", playerRef.current.getCurrentTime())
            jumpTo(0)
            // console.log("success:", jumpToTime)

          } catch (error) {
            // Try again soon
            // console.log("error:", error)
            setTimeout(seek, 100)
          }
        }
      }
    }
  }


  useEffect(seek, [jumpToTime, playerRef.current])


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
            <SkipIntro />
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