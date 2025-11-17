/**
 * Reducer.jsx
 *
 * Use useReducer when:
 * + The next state depends on the previous state
 * + The state is complex
 * + You want to keep business logic:
 *   + as a pure function
 *   + in a separate module
 * + You want to be able to test easily
 */


let latestCut = 0


import { msToHMS } from '../utilities/msToHMS'


import DOMPurify from 'dompurify'
import { getLongestLine } from '../utilities/textLength'
const TIME_REGEX = /(?<block>\d+\s*\n(?<startH>\d{2}):(?<startM>\d{2}):(?<startS>\d{2}),(?<startMS>\d+) --> (?<endH>\d{2}):(?<endM>\d{2}):(?<endS>\d{2}),(?<endMS>\d+)\s*(?<text>[\S\s]+?)(?:\n\n))/g


const initialState = {
  films: [],
  videoId: "",
  loading: [],
  loaded: [],
  film: {},
  youtube: {},
  subTimings: [],
  subTweak: [ 0, 0 ],
  transTimings: [],
  transTweak: [ 0, 0 ],
  prePadding: 0,
  controlSize: 0
}


const reducer = (state, action) => {
  const { type, payload } = action
  switch (type) {
    case "SET_FILMS":
      return setFilms(state, payload)

    case "SET_CUSTOM_CSS_VALUES":
      return setCustomCSSValues(state, payload)

    case "SELECT_FILM":
      return selectFilm(state, payload)

    case "SET_LANGUAGE":
      return setLanguage(state, payload)

    case "FILES_NOW_LOADING":
      return filesNowLoading(state, payload)

    case "ADD_SRT":
      return addSrt(state, payload)

    case "SET_TIMINGS":
      return setTimings(state)

    case "SET_YOUTUBE_PROPS":
      return setYouTubeProps(state, payload)

    case "CHANGE_LANGUAGE":
      return changeLanguage(state, payload)

    case "SET_TWEAK":
      return setTweak(state, payload)

    case "SET_ELAPSED":
      return setElapsed(state, payload)

    default:
      return {...state}
  }
}


function setFilms( state, { films, storage }) {
  // Set default language for subtitles and transcript to VO
  films.forEach( film => {
    const { videoId, vo, languages } = film
    // Apply values saved in localStorage, if there are any
    const saved = storage.getItem(videoId) || {}
    film.subtitles  = saved.subtitles || vo
    film.transcript = saved.transcript || vo
    film.elapsed    = saved.elapsed || 0

    languages.forEach( language => {
      language.tweak = [ 0, 0 ] // [ stable, transient ]
      language.subTitleSize = 16
    })

    film.languages.sort(byVO)

    function byVO(langA, langB) {
      // Show the original language first
      if (langA.lang === vo) {
        return -1
      } else if (langB.lang === vo) {
        return 1
      }

      // Show other languages in alphabetical order
      if (langA.lang < langB.lang) {
        return -1
      }

      return 1
    }
  })

  const output = { ...state, films }

  return sortFilms(output) // by year by default
}


function setCustomCSSValues ( state, { prePadding, controlSize }) {
  return { ...state, prePadding, controlSize}
}


function sortFilms(state, order) {
  const films = [...state.films]

  switch (order) {
    case "alphabet":
      films.sort(alphabetically)
      break
    default:
      films.sort(byYear)
  }

  return { ...state, films }

  function alphabetically(a, b) {
    const aTitle = a.title.toLowerCase()
    const bTitle = b.title.toLowerCase()
    return (aTitle < bTitle)
      ? -1
      : (bTitle < aTitle)
        ? 1
        : 0
  }

  function byYear(a, b) {
    return Number(b.year) - Number(a.year)
  }
}


function selectFilm( state, videoId ) {
  const film = state.films.find( film => film.videoId === videoId)
  const { width, height } = film
  film.aspect = width / height
  return {
    ...state,
    videoId,
    film
  }
}


function setLanguage(state, { field, code }) {
  let { film } = state
  film[field] = code // initially undefined
  film = structuredClone(film)
  return { ...state, film }
}


function filesNowLoading(state, filesToLoad) {
  // Update a clone of state.loading, and apply it to state
  const loading = [...state.loading]

  filesToLoad.forEach( file => {
    if ( loading.indexOf(file) < 0 ) {
      loading.push(file)
    }
  })

  return { ...state, loading }
}


function addSrt(state, { fileName, content, field }) {
  let { loading, loaded, films } = state
  // Remove fileName from state.loading...
  loading = loading.filter( file => (
    file !== fileName
  ))
  // ... and add it to a clone of loaded
  if ( loaded.indexOf(fileName) < 0 ) {
    loaded = [...loaded]
    loaded.push(fileName)
  }

  // Convert content to an array with the format...
  // [ { start: <integer>,
  //     end: <integer>,
  //     html: { __html: <string>
  //   }, {...}
  // ]
  // ... and add it to the appropriate language object

  films = films.map( film => {
    const { languages, cuts } = film
    const language = languages.find( language => (
      language.file === fileName
    ))

    if (!language) { return film } // uncloned

    const { offset, speed } = language
    const subtitles = createSubtitles(content, offset, speed, cuts)
    language.subtitles = subtitles
    language.longestLine = getLongestLine(subtitles)

    if (field) {
      // The video is already playing, and the viewer updated
      // the language for subtitles or transcript
      film[field] = language.lang
    }

    state.film = film

    return structuredClone(film)
  })

  const newState = { ...state, films, loading, loaded }

  if (!loading.length) {
    // The video is ready to play with its text decorations
    return setTimings(newState)
  }

  return newState
}


function setTimings(state) {
  let { film, films, videoId } = state
  const { subtitles, transcript, languages } = film

  // Set state.subTimings to the object associated with the
  // subtitle language.
  const languageData = languages.find( language => (
      language.lang === subtitles
    ))

  const {
    subtitles: subTimings=[],
    tweak: subTweak=[0, 0]
  } = (languageData || {})

  // Set state.transTimings to the object associated with the
  // transcript language, and state.longestLine to the longest
  // line in the transcript.
  const transcriptData = languages.find( language => (
    language.lang === transcript
  )) || {}

  const {
    subtitles: transTimings=[],
    tweak: transTweak=[0, 0]
   } = transcriptData

  const longestLine = transcriptData.longestLine
    || (transcriptData.longestLine = getLongestLine(transTimings))

  film.longestLine = longestLine

  // Update films with the latest version of film
  films = syncFilms(films, film)

  // console.log("transTimings:", transTimings, ", transTweak:", transTweak)

  return {
    ...state,
    film,
    films,
    subTimings,
    subTweak,
    transTimings,
    transTweak
  }
}


const setYouTubeProps = (state, youtube) => ({ ...state, youtube })


function changeLanguage(state, payload ) { // { field, code }
  state = setLanguage(state, payload)
  return setTimings(state)
}


const setElapsed = (state, elapsed) => {
  let { film, films } = state
  film.elapsed = elapsed

  films = syncFilms(films, film)

  return { ...state, films, ...film }
}


function setTweak( state, tweak ) {
  tweak[2] = "setTweak"
  // console.log("reducer tweak:", tweak)

  const { film, transTweak } = state

  // console.log("transTweak:", transTweak)
  const { languages, subtitles, transcript } = film
  const language = languages.find( language => (
    language.lang === film.subtitles
  ))

  language.tweak = tweak // [ stable, transient ]
  // console.log("language.tweak:", language.tweak)

  // Ensure call is idempotent
  film.languages = structuredClone(languages)
  const films = syncFilms( state.films, film )

  const subTweak = tweak
  // console.log("subTweak:", subTweak)
  // Assume tweak is only applied to subTitles
  if ( subtitles === transcript ) {
    Object.assign(transTweak, subTweak)
    // console.log("transTweak2:", transTweak)
  }



  return { ...state, films, film, ...subTweak, ...transTweak }
}


const syncFilms = (films, film) => {
  const { videoId } = film

  // Insert the updated film in films
  return films.map( otherFilm => (
    (otherFilm.videoId === videoId)
      ? structuredClone(film)
      : otherFilm
  ))
}



// UTILITIES // UTILITIES // UTILITIES // UTILITIES // UTILITIES //

function createSubtitles(text, offset=0, speed=1, cuts) {
  /* text will be like:

  1080
  01:43:18,247 --> 01:43:21,512
  I don't know that I want to hear
  from any more experts.

  1081
  01:43:22,551 --> 01:43:25,213
  - That doesn't work!
  - We've been trying those things for years!
  */

  // Remove any carriage return characters, ensuring that newline
  // characters remain
  text = text.replaceAll("\n\r", "\n")
  text = text.replaceAll("\r\n", "\n")
  text = text.replaceAll("\r", "\n")

  let match
  let subtitles = []
  while ( match = TIME_REGEX.exec(text) ) {
    const {
      startH,
      startM,
      startS,
      startMS,
      endH,
      endM,
      endS,
      endMS,
      text
    } = match.groups

    let start = (((((
      parseInt(startH, 10) * 60)
    + parseInt(startM, 10)) * 60)
    + parseInt(startS, 10)) * 1000
    + parseInt(startMS, 10) - offset)
    * speed

    let end = (((((
      parseInt(endH, 10) * 60)
    + parseInt(endM, 10)) * 60)
    + parseInt(endS, 10)) * 1000
    + parseInt(endMS, 10) - offset)
    * speed

    // console.log("start:", start, ", end:", end)

    cuts.every(([ cutStart, cutDuration ]) => {
      if (start > cutStart) {
        start -= cutDuration
        end   -= cutDuration

        // if (latestCut < cutStart){
        //   console.log("text:", text, msToHMS(start), ", latestCut:", latestCut, ", cutStart:", cutStart)
        //   latestCut = cutStart
        // }

        return true
      }
    })

    const html = { __html: DOMPurify.sanitize(
      text,
      { USE_PROFILES: { html: true } }
    )}
    subtitles.push({ start, end, html })
  }

  // const check = subtitles.map(({ start, html }) => {
  //   const text = html.__html
  //   const time = msToHMS(start - offset)
  //   return `${time} ${text}`
  // })

  // console.log("check", JSON.stringify(check.slice(1437, 1461), null, '  '));


  return subtitles
}


export { reducer, initialState }
