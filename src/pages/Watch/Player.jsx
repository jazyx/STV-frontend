/**
 * src/components/Video/Player.jsx
 */


import { useRef, useEffect, useContext } from 'react'
import YouTube from 'react-youtube'
import { FilmContext } from '../../contexts'


export const Player = () => {
  const {
  //   width = "560",
  //   height = "315",
  //   videoId = "BH5Y9A2MHQA",
    youTube,
    setCurrentTime,
    jumpTo,
    jumpToTime,
    className = null
  } = useContext(FilmContext)
  // const {
  //   youTube,
  //   setCurrentTime,
  //   jumpTo,
  //   jumpToTime,
  // } = useContext(FilmContext)

  // const youTube = {
  //   className: className, // for iframe's div parent
  //   videoId: videoId,
  //   opts: {
  //     height,
  //     width,
  //     className,
  //     playerVars: {
  //       autoplay: 0,
  //       cc_load_policy: 0 // switch off built-in subtitles
  //     }
  //   }
  // }


  const playerRef = useRef()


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
    // 0: ENDED — Video has finished playing.
    // 1: PLAYING — Video is playing.
    // 2: PAUSED — Video is paused.
    // 3: BUFFERING — Video is buffering.
    // 5: VIDEO CUED — Video is cued (not yet playing).

    // const state = [
    //   "ENDED",
    //   "PLAYING",
    //   "PAUSED",
    //   "BUFFERING",
    //   "WHAT FOUR?",
    //   "VIDEO CUED"
    // ][data] || "UNEXPECTED VALUE"

    // console.log("onStateChange:", data, state)
    if (data === 1) {
      trackTime()
    }
  }


  const onReady = ({ target }) => {
    playerRef.current = target;
    // console.log("Ready to play...")
    target.pauseVideo()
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


  return (
    <YouTube
      {...youTube}
      id="youtube-player"   // for iframe
      onReady={onReady}
      onStateChange={onStateChange}
    />
  )
}