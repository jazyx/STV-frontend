/**
 * components/Video/index.jsx
 */


import { useContext } from 'react'
import { WindowContext, FilmContext } from '../../contexts'
import { Loading } from './Loading'
import { Player } from './Player'
import { Subtitles } from './Subtitles'
import { Transcript } from './Transcript'
import { FullScreen } from './FullScreen'
import { Controls } from './Controls'


const HEIGHT_FOR_TRANSCRIPT = 0.2
const WIDTH_FOR_TRANSCRIPT  = 0.3
const SIZE_FOR_CONTROLS     = 64


export const Watch = () => {
  const { width, height } = useContext(WindowContext)
  const {
    loading,
    film,
    videoId,
    setCurrentTime,
    transTimings,
    jumpTo,
    jumpToTime
  } = useContext(FilmContext)

  if (loading.length) {
    return <Loading />
  }


  const { aspect } = film
  let flexed = false
  let controlsClass


  const props = {
    setCurrentTime,
    jumpTo,
    jumpToTime,
    videoId
  }

  // Maximize video size if transcript is not to be shown
  const adjust = !!transTimings.length + 0 // 0 | 1

  // Set film.width and .height to ensure the video fills the
  // width of the window. Player needs width, height and videoId.
  // 1. Fix minimum width of transcript on right to 480px
  //   * Calculate remaining width
  //   * Divide by aspect to get video height
  //   * Limit height to window height
  //   * Multiply by aspect to get max width
  const availableWidth = width * (1 - adjust * WIDTH_FOR_TRANSCRIPT)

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
    props.width = topWidth
    props.height = topWidth / aspect
    props.className = "top"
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
    props.width = sideWidth
    props.height = sideWidth / aspect
    props.className = "left"
    if ( height - props.height < SIZE_FOR_CONTROLS) {
      // The video is (almost) the full height of the window. Place
      // the Controls horizontally under the transcript
      controlsClass = "flexed horizontal"
      flexed = true
    } else {
      // There's room for Controls under the video
      controlsClass = "horizontal"
    }
  }


  document.body.style.setProperty("--video-height", props.height)
  document.body.style.setProperty("--video-width", props.width)

  document.body.style.setProperty("--full-size", `min(64px, ${props.height * 0.125}px)`);


  return (flexed)
    // Attach the Controls to the Transcript
    ? (
      <div
        id="video"
      >
        <div className="wrapper">
          <Player {...props} />
          <Subtitles />
        </div>
        <div className={controlsClass}>
          <Transcript />
          <Controls className="controls"/>
        </div>
        <FullScreen />
      </div>
    )
    // Leave the Controls to in the available space
    : (
      <div
        id="video"
      >
        <div className="wrapper">
          <Player {...props} />
          <Subtitles />
        </div>
        <Transcript />
        <Controls className={`controls ${controlsClass}`} />
        <FullScreen />
      </div>
    )
}