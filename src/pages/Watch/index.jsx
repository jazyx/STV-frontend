/**
 * components/Video/index.jsx
 *
 * The Watch route and this component will be displayed
 *
 * Choose which layout to use for the Player;
 * = Use Loading until the requested SRT files are available
 * = Use window width and height, and longestLine of transcript
 *   to determine which of the other layout to use.
 */


import { useContext, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { WindowContext, FilmContext } from '../../contexts'
import { Player } from './Player'
import {
  getTextLength,
  getFontSizeToFit
} from '../../utilities/textLength'



const HEIGHT_FOR_TRANSCRIPT = 0.2
const WIDTH_FOR_TRANSCRIPT  = 0.3
const FULL_SCREEN_RATIO     = 0.125
const MAX_TRANSCRIPT_SIZE   = 16



export const Watch = () => {
  const { width, height } = useContext(WindowContext)
  const {
    loading,
    film,
    setYouTubeProps,
    transTimings,
    prePadding,
    controlSize
  } = useContext(FilmContext)
  const { aspect, longestLine, videoId, elapsed } = film
  const navigate = useNavigate()


  const returnToChoose = () => {
    if (!videoId) {
      // The user requested this route from the browser address bar
      navigate("/", { replace: true })
    }
  }

  const layout = {
    // Assume that the SRTs are still loading; all layouts false
    isPortrait:  false,
    isSquarish:  false,
    isLandscape: false,
    isVista:     false,
    isLetterbox: false
  }

  const opts = {
    playerVars: {
      autoplay: 0,
      cc_load_policy: 0 // switch off built-in subtitles
    }
  }

  const props = {
    videoId,
    opts
  }


  let transcriptHeight = height


  if (!loading.length) {
    // All the requested SRT files are available. Use best layout

    const showTranscript = !!transTimings.length

    // Set film.width and .height to ensure the video fills the
    // width of the window. Player needs width, height and videoId.
    // 1. Fix minimum width of transcript on right to fit
    //    (max 480px)
    //   * Calculate remaining width
    //   * Divide by aspect to get video height
    //   * Limit height to window height
    //   * Multiply by aspect to get max width
    let transcriptWidth = (showTranscript)
      ? (
          Math.min(
            WIDTH_FOR_TRANSCRIPT * width, // maximum allowed
            getTextLength(longestLine)   // minimum for no wrapping
          ) + prePadding // include padding applied to pre elements
        )
      : 0

    // Calculate width available for video if transcript at side
    const availableWidth = width - transcriptWidth

    const sideWidth = (() => {
      // videoHeight could be full window height, or limited height
      const videoHeight = Math.min(height, availableWidth / aspect)
      return videoHeight * aspect
    })()

    // 2. Determine maximum video height if transcript at bottom
    //   * Calculate remaining height
    //   * Multiply by aspect to get video width
    //   * Limit to window width to get max width
    const availableHeight = height * (1 - showTranscript * HEIGHT_FOR_TRANSCRIPT)

    // Use this to fix video width (it can't be greater than width)
    const topWidth = (() => {
      return Math.min(width, availableHeight * aspect)
    })()

    // 3. Determine which of the five layouts is optimal:
    if (topWidth > sideWidth) {
      // Place the transcript below the video: Squarish | Portrait
      opts.width = topWidth
      opts.height = topWidth / aspect
      transcriptHeight = height - opts.height

      if ( width - topWidth < controlSize) {
        // The video is (almost) the full width of the window.
        // Place Controls vertically to the right of the transcript
        layout.isPortrait = true
        transcriptWidth = topWidth - controlSize

      } else {
        // Place the Controls in the gap down the right side
        layout.isSquarish = true
        transcriptWidth = topWidth
      }

    } else {
      // The window is wide enough to show the transcript to the
      // right
      opts.width = sideWidth
      opts.height = sideWidth / aspect

      const widthLeft = width - sideWidth - transcriptWidth

      if (controlSize < widthLeft) {
        // There's room for Contols to the right of the transcript
        layout.isLetterbox = true

      } else if (height - opts.height < controlSize) {
        // The video is (almost) the full height of the window.
        // Place Controls horizontally above the transcript
        layout.isVista = true
        transcriptHeight -= controlSize

      } else  {
        // Place the Controls in the space above the video
        layout.isLandscape = true
      }
    }

    const bestSize = Math.min(getFontSizeToFit(
      { text: longestLine, width: transcriptWidth - prePadding }
    ), MAX_TRANSCRIPT_SIZE)

    document.body.style.setProperty(
      "--transcript-size", bestSize + "px"
    )
    document.body.style.setProperty(
      "--video-height", opts.height + "px"
    )
    document.body.style.setProperty(
      "--video-width", opts.width + "px"
    )
    document.body.style.setProperty(
      "--transcript-width", transcriptWidth + "px"
    )
    document.body.style.setProperty(
      "--transcript-height", transcriptHeight + "px"
    )
    // Set size of the FullScreen button
    document.body.style.setProperty("--full-size", `min(64px, ${opts.height * FULL_SCREEN_RATIO}px)`);
  }


  useEffect(() => {
    setYouTubeProps(props)
  }, [props.opts.width])


  useEffect(returnToChoose, [])


  return <Player {...layout} />
}