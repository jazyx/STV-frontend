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



import DOMPurify from 'dompurify'
const TIME_REGEX = /(?<block>\d+\s*\n(?<startH>\d{2}):(?<startM>\d{2}):(?<startS>\d{2}),(?<startMS>\d+) --> (?<endH>\d{2}):(?<endM>\d{2}):(?<endS>\d{2}),(?<endMS>\d+)\s*(?<text>[\S\s]+?)(?:\n\n))/g

const initialState = {
  films: [],
  videoId: "",
  loading: [],
  loaded: [],
  film: {},
  timings: 0,
}


const reducer = (state, action) => {
  const { type, payload } = action
  switch (type) {
    case "SET_FILMS":
      return setFilms(state, payload)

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

    default:
      return {...state}
  }
}


function setFilms( state, films ) {
  // Set default language for subtitles and transcript to VO
  films.forEach( film => {
    const { vo } = film
    film.subtitles = vo
    film.transcript = vo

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

  return { ...state, films }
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
  const { film } = state
  film[field] = code // initially undefined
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


function addSrt(state, { fileName, content }) {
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
    const { languages } = film
    const language = languages.find( language => (
      language.file === fileName
    ))

    if (!language) { return film } // uncloned

    // language.subtitles = convertToSubtitles(content.substring(0,223))
    const { offset } = language
    language.subtitles = convertToSubtitles(content, offset)

    return structuredClone(film)
  })

  const newState = { ...state, loading, loaded }

  if (!loading.length) {
    // The video is ready to play with its text decorations
    return setTimings(newState)
  }

  return newState
}


function setTimings(state) {
  const { film } = state
  const { subtitles, languages } = film
  const timings = languages.find( language => (
      language.lang === subtitles
    ))?.subtitles || []
  
  return {...state, timings }
}



// UTILITIES // UTILITIES // UTILITIES // UTILITIES // UTILITIES //

function convertToSubtitles(text, offset=0) {
  /*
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

    const start = ((((
      parseInt(startH, 10) * 60)
    + parseInt(startM, 10)) * 60)
    + parseInt(startS, 10)) * 1000
    + parseInt(startMS, 10) - offset

    const end = ((((
      parseInt(endH, 10) * 60)
    + parseInt(endM, 10)) * 60)
    + parseInt(endS, 10)) * 1000
    + parseInt(endMS, 10) - offset

    const html = { __html: DOMPurify.sanitize(
      text,
      { USE_PROFILES: { html: true } }
    )}
    subtitles.push({ start, end, html })
  }

  return subtitles
}


export { reducer, initialState }
