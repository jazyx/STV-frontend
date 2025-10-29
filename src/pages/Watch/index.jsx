/**
 * components/Video/index.jsx
 */


import { useContext, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { WindowContext, FilmContext } from '../../contexts'
import { Loading } from './Loading'
import { Player } from './Player'
import { Subtitles } from './Subtitles'
import { Transcript } from './Transcript'


const HEIGHT_FOR_TRANSCRIPT = 240
const WIDTH_FOR_TRANSCRIPT  = 480


export const Watch = () => {
  const navigate = useNavigate()
  const { width, height, ratio } = useContext(WindowContext)
  const {
    loading,
    film,
    videoId,
    setCurrentTime,
    jumpTo,
    jumpToTime
  } = useContext(FilmContext)
  const { aspect } = film
  // console.log({ width, height, ratio, aspect })


  const props = {
    setCurrentTime,
    jumpTo,
    jumpToTime,
    videoId
  }


  // Set film.width and .height to ensure the video fills the
  // width of the window. Player needs width, height and videoId.
  // 1. Fix minimum width of transcript on right to 480px
  //   * Calculate remaining width
  //   * Divide by aspect to get video height
  //   * Limit height to window height
  //   * Multiply by aspect to get max width

  const sideWidth = (() => {
    const availableWidth = width - WIDTH_FOR_TRANSCRIPT
    const videoHeight = Math.min(height, availableWidth / aspect)
    return videoHeight * aspect
  })()

  // 2. Fix minimum height at bottom to 240px
  //   * Calculate remaining height
  //   * Multiply by aspect to get video width
  //   * Limit to window width to get max width

  const topWidth = (() => {
    const availableHeight = height - HEIGHT_FOR_TRANSCRIPT
    return Math.min(width, availableHeight * aspect)
  })()

  // 3. Choose between 1 and 2
  // 4. Set:
  //   * "left" class, if necessary
  //   * --video-width and -height
  if (topWidth > sideWidth) {
    props.width = topWidth
    props.height = topWidth / aspect
    props.className = "top"

  } else {
    props.width = sideWidth
    props.height = sideWidth / aspect
    props.className = "left"
  }


  document.body.style.setProperty("--video-height", props.height)
  document.body.style.setProperty("--video-width", props.width)


  useEffect(() => {
    if (!film) {
      // Return to the Home screen if the user navigated manually
      // to the /watch screen
      navigate("/")
    }
  }, [])


  if (loading.length) {
    return <Loading />
  }


  return (
    <div
      id="video"
    >
      <div className="wrapper">
        <Player {...props} />
        <Subtitles />
      </div>
      <Transcript />
    </div>
  )
}