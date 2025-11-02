/**
 * components/Video/index.jsx
 */


import { useContext, useEffect } from 'react'
import { WindowContext, FilmContext } from '../../contexts'
import { Player } from './Player'
import { Subtitles } from './Subtitles'
import { Transcript } from './Transcript'
import { FullScreen } from './FullScreen'
import { Controls } from './Controls'
import { getTextLength } from '../../utilities/textLength'

import {
  Letterbox,
  Wide,
  Landscape,
  Squarish,
  Portrait 
} from './Layouts'


const HEIGHT_FOR_TRANSCRIPT = 0.2
const WIDTH_FOR_TRANSCRIPT  = 0.3
const SIZE_FOR_CONTROLS     = 64


export const Watch = () => {
  const { width, height } = useContext(WindowContext)
  const {
    film,
    videoId,
    setYouTubeProps,
    transTimings,
    prePadding
  } = useContext(FilmContext)


  const { aspect, longestLine } = film
  let flexed = false
  let controlsClass


  const opts = {
    playerVars: {
      autoplay: 0,
      cc_load_policy: 0 // switch off built-in subtitles
    }
  }

  // Maximize video size if transcript is not to be shown
  const adjust = !!transTimings.length + 0 // 0 | 1

  // Set film.width and .height to ensure the video fills the
  // width of the window. Player needs width, height and videoId.
  // 1. Fix minimum width of transcript on right to fit (max 480px)
  //   * Calculate remaining width
  //   * Divide by aspect to get video height
  //   * Limit height to window height
  //   * Multiply by aspect to get max width
  const preWidth = (Math.min(
    WIDTH_FOR_TRANSCRIPT * width,
    getTextLength(longestLine)
  ) + prePadding) * adjust

  console.log("WIDTH_FOR_TRANSCRIPT * width:", WIDTH_FOR_TRANSCRIPT * width)
  console.log("longestLine:", longestLine, getTextLength(longestLine))
  console.log("preWidth * adjust:", preWidth * adjust)

  const availableWidth = width - preWidth * adjust

  const sideWidth = (() => {
    const videoHeight = Math.min(height, availableWidth / aspect)
    return videoHeight * aspect
  })()

  // 2. Fix minimum height at bottom to 240px
  //   * Calculate remaining height
  //   * Multiply by aspect to get video width
  //   * Limit to window width to get max width
  const availableHeight = height * (1 - adjust * HEIGHT_FOR_TRANSCRIPT)

  const topWidth = (() => {
    return Math.min(width, availableHeight * aspect)
  })()

  // 3. Choose between 1 and 2
  // 4. Set:
  //   * "left" class, if necessary
  //   * --video-width and -height
  if (topWidth > sideWidth) {
    // Place the transcript below the video
    opts.width = topWidth
    opts.height = topWidth / aspect
    opts.className = "top"
    if ( width - topWidth < SIZE_FOR_CONTROLS) {
      // The video is (almost) the full width of the window. Place
      // the Controls vertically to the right of the transcript
      controlsClass = "flexed vertical"
      flexed = true
    } else {
      // Place the Controls down the right side
      controlsClass = "vertical"
    }

  } else {
    opts.width = sideWidth
    opts.height = sideWidth / aspect
    opts.className = "left"
    if ( height - opts.height < SIZE_FOR_CONTROLS) {
      // The video is (almost) the full height of the window. Place
      // the Controls horizontally under the transcript
      controlsClass = "flexed horizontal"
      flexed = true
    } else {
      // There's room for Controls under the video
      controlsClass = "horizontal"
    }
  }


  document.body.style.setProperty("--video-height", opts.height)
  document.body.style.setProperty("--video-width", opts.width)
  document.body.style.setProperty("--pre-width", preWidth + "px")

  document.body.style.setProperty("--full-size", `min(64px, ${opts.height * 0.125}px)`);



  useEffect(() => {
    setYouTubeProps({
      videoId,
      opts
    })
  }, [videoId])


  return (flexed)
    // Attach the Controls to the Transcript
    ? (
      <div
        id="video"
      >
        <div className="wrapper">
          <Player {...opts} />
          <Subtitles />
        </div>
        <div className={controlsClass}>
          <Transcript />
          <Controls className="controls"/>
        </div>
        <FullScreen />
      </div>
    )
    // Leave the Controls in the available space
    : (
      <div
        id="video"
      >
        <div className="wrapper">
          <Player {...opts} />
          <Subtitles />
        </div>
        <Transcript />
        <Controls className={`controls ${controlsClass}`} />
        <FullScreen />
      </div>
    )
}