/**
 * src/components/Video/Player.jsx
 */


import { useRef, useEffect } from 'react'
import YouTube from 'react-youtube'


export const Player = (props) => {
  const {
    width = "560",
    height = "315",
    videoId = "BH5Y9A2MHQA",
    setCurrentTime,
    jumpTo,
    jumpToTime,
    className = null
  } = props


  const playerRef = useRef()


  // HACK which should prevent postMessage from being blocked
  if (!window.YTConfig) {
    window.YTConfig = {
      host: 'https://www.youtube.com'
    }
  } else {
    window.YTConfig.host = 'https://www.youtube.com'
  }


  const options = {
    height,
    width,
    playerVars: {
      // https://developers.google.com/youtube/player_parameters
      autoplay: 0,
      cc_load_policy: 0 // try to switch off built-in subtitles
    }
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
      id="youtube-player"   // for iframe
      className={className} // for iframe's div parent
      videoId={videoId}
      opts={options}
      onReady={onReady}
      onStateChange={onStateChange}
    />
  )
}