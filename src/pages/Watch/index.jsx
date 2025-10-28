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


const SPACE_FOR_TRANSCRIPT = 200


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
  if (aspect < ratio) {
    // The film is relatively narrower than the window. Place the
    // transcript to the side?
    const fullWidth = height * aspect
    if ((width / fullWidth) > 1.333) {
      props.width = fullWidth
      props.height = height
      props.className = "left"

    } else if (false) {
      // TODO: Reduce width of video so that transcript will fit
      // to the right... until the video would be no bigger than
      // if the transcript were placed below.

    } else {
      // It must be made smaller so that it doesn't overflow.
      const playerHeight = height - SPACE_FOR_TRANSCRIPT
      props.height = playerHeight
      props.width = playerHeight * aspect
    }

  } else {
    props.height = width / aspect
    props.width = width
  }


  document.body.style.setProperty("--video-height", props.height)
  document.body.style.setProperty("--video-width", props.width)


  useEffect(() => {
    if (!film) {
      // Return to the Home screen if the user navigated manually
      // to the #/watch screen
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