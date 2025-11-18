/**
 * /src/contexts/FilmContext.jsx
 *
 * Provides data managed by Reducer.jsx:
 *   films: [
 *     { _id: "672dd9c0997c26e21aedf777",
 *        height:         <integer>,
 *        width:          <integer>,
 *        aspect:         <width / height>,
 *        languages:      [ {
 *           blurb:       <localized paragraph>,
 *           file:        <path to srt file>,
 *           lang:        <co-DE>,
 *           longestLine: <undefined | single line string>,
 *           name:      [ <optional localized title> ],
 *           offset:      <integer milliseconds>,
 *           tweak:     [ <stable milliseconds>, <transient> ]
 *           subtitles: [ { start, end, html }, {...} ]
 *         }, {…} ]
 *        thumbnail:   <path to image>,
 *        title:       <VO title>,
 *        videoId:     <YouTube ID>,
 *        vo:          <co-DE>,
 *        year:        <integer>,
 *        subtitles:   <co-DE>,
 *        transcript:  <co-DE>
 *        longestLine: <longestLine from language for transcript>
 *      }
 *   ],
 *   subtitles: <string for selected film in current language>,
 *   transcript: <string for selected film in current language>,
 *   videoId: <YouTube ID of selected film>,
 *   film: { <one entry from films[] + aspect> },
 *   srts: {}
 *
 * Reducer state starts with empty objects, arrays and strings.
 *
 * After FilmContext has rendered for the first time, a useEffect
 * will trigger getRandomSample(), to obtain `film` data from the
 * backend. This can be used to populate cards in the Watch
 * component, for choosing which film to watch in which
 * language(s).
 */



import {
  createContext,
  useState,
  useEffect,
  useReducer
} from 'react'
import { reducer, initialState } from './Reducer.jsx'
import storage from '../utilities/storage.js'
const origin = location.host.slice(0,4) === "stv."
  ? ""  // hosted by Express "http(s)://vo.domain/"
  : import.meta.env.VITE_ORIGIN // in development


export const FilmContext = createContext()


export const FilmProvider = ({ children }) => {
  const [ state, dispatch ] = useReducer(reducer, initialState)
  const {
    films,
    videoId,
    loading,
    loaded,
    film,
    youtube,
    subTimings,
    subTweak,
    transTimings,
    transTweak,
    prePadding,
    controlSize
  } = state
  const [ videoTime, setVideoTime ] = useState(0)
  const [ jumpToTime, setJumpToTime ] = useState()
    

  // Callback from getRandomSample()
  const setFilms = films => {
    dispatch({
      type: "SET_FILMS",
      payload: { films, storage }
    })
  }


  const setCustomCSSValues = () => {
    // CSS styles are loaded; set value for transcript pre padding
    const prePadding  = getComputedStyle(document.body)
                      .getPropertyValue("--pre-pad") * 2
    const controlSize = parseFloat(getComputedStyle(document.body)
                      .getPropertyValue("--controls-size"))
    dispatch({
      type: "SET_CUSTOM_CSS_VALUES",
      payload: {
        prePadding,
        controlSize
      }
    })
  }


  const selectFilm = payload => {
    dispatch({
      type: "SELECT_FILM",
      payload
    })
  }


  const setLanguage = payload => {
    const { field, code } = payload
    storage.placeItems({ [videoId]: { [field]: code } })

    dispatch({
      type: "SET_LANGUAGE",
      payload
    })
  }


  const getRandomSample = () => {
    const url= origin+"/sample"

    fetch(url)
      .then(response => response.text())
      .then(text => {
        try {
          const json = JSON.parse(text)
          return json
        } catch {
          console.log("text:", text)
        }
      })
      .then(setFilms)
      .then(setCustomCSSValues)
      .catch(error => console.log("error:", error))
  }
  useEffect(getRandomSample, [])


  const addSrt = (fileName, content, field ) => {
    dispatch({
      type: "ADD_SRT",
      payload: { fileName, content, field }
    })
    // This will cause FilmContext to be triggered again, and
    // the useEffect below will run.
  }


  const startLoading = (filesToLoad, field) => {
    dispatch({
      type: "FILES_NOW_LOADING",
      payload: filesToLoad
    })

    filesToLoad.forEach(srt => {
      // Add this SRT to the list of files being fetched
      const url = `${origin}${srt}`
      fetch(url)
        .then(response => response.text())
        .then(content => addSrt(srt, content, field))
        .catch(error => console.log("SRT fetch error:", error))
    })
  }


  /** Called by Selection.jsx
   *
   * Checks which SRT files are needed, and starts loading them.
   * `film` will already have been set to an object with a
   * `languages` array, when the user clicked on a film Card.
  */
  const preload = () => {
    const missing = new Set();

    ["subtitles","transcript"].map( action => {
      const lang = film[action]
      if (lang) {
        // An SRT file is required...
        const language = film.languages.find( data => (
          data.lang === lang
        ))
        const { file } = language

        if (loaded.indexOf(file) < 0
         && loading.indexOf(file) < 0
           ) {
          // ... and it has neither already been loaded nor has
          // it already been requested
          missing.add(file)
        }
      }
    });

    if (missing.size) {
      startLoading(Array.from(missing))

    } else {
      dispatch({
        type: "SET_TIMINGS"
      })
    }
  }


  /**
   * Called by the Watch component
   * @param {*} payload
   */
  const setYouTubeProps = payload => {
    dispatch ({
      type: "SET_YOUTUBE_PROPS",
      payload
    })
  }


  const changeLanguage = payload => {
    // Check if the SRT file for this film in this language is
    // already loaded
    const { code, field } = payload
    const language = film.languages.find( language => (
      language.lang === code
    ))

    const file = language?.file
    if (file && loaded.indexOf(file) < 0) {
      // The SRT file is not loaded yet. This may take a while.
      // When it's done Reducer.addSrt() will adopt this language
      // for the given field
      return startLoading( [file], field )
    }

    // The SRT file is already available. Switch immediately.
    dispatch({
      type: "CHANGE_LANGUAGE",
      payload
    })
  }


  const setTweak = payload => {
    dispatch({
      type: "SET_TWEAK",
      payload
    })
  }


  const setSubtitleSize = value => {
    console.log("setSubtitleSize:", value)
  }


  const setElapsed = elapsed => {
    storage.placeItems({ [film.videoId]: { elapsed } })

    dispatch({
      type: "SET_ELAPSED",
      payload: elapsed
    })
  }


  const jumpTo = (elapsed=0) => {
    setJumpToTime(elapsed / 1000)

    if (elapsed > 0) {
      storage.placeItems({ [film.videoId]: { elapsed } })
      setVideoTime(elapsed)
    }
  }


  const skipIntro = () => {
    jumpTo(film.intro || 1)
  }


  return (
    <FilmContext.Provider
      value ={{
        origin,

        films,

        videoId,
        loading,
        film,
        youtube,
        videoTime,
        subTimings,
        subTweak,
        transTimings,
        transTweak,
        prePadding,
        controlSize,
        jumpToTime,

        selectFilm,
        setLanguage,
        changeLanguage,

        preload,
        setVideoTime,
        setElapsed,
        jumpTo,
        setYouTubeProps,
        setTweak,
        setSubtitleSize,
        skipIntro
      }}
    >
      {children}
    </FilmContext.Provider>
  )
}