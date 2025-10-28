/**
 * Context.jsx
 * 
 * This is the first script run by App.jsx.
 * It exports a single Provider which wraps two specialist
 * providers:
 * + FilmProvider provides values for...
 *     films: [
 *       { _id: "672dd9c0997c26e21aedf777",
 *          height:    <integer>,
 *          width:     <integer>,
 *          languages: [ {
 *             _id:   <_id string>
 *             blurb:  <localized string>
 *             file:   <path to srt file>
 *             lang:   <co-DE>
 *             name:  [<optional localized title>]
 *             offset: <integer>}
 *           }, {…} ]
 *          thumbnail: <path to image>,
 *          title:     <VO title>,
 *          videoId:   <YouTube ID>,
 *          vo:        <co-DE>,
 *          year:      <integer>
 *        }
 *     ],
 *     subtitles: <string for selected film in current language>,
 *     transcript: <string for selected film in current language>,
 *     videoId: <YouTube ID of selected film>,
 *     film: { <one entry from films[] + aspect> },
 *     srts: {}
 *   ... which are all managed by Reducer.jsx.
 * + I18nProvider provides 
 *     languages: {
 *       "co-DE": {
 *          "name": <endonym>,
 *          "flag": <path to image>
 *       }
 *     }
 *     language: <current co-DE>
 *     changeLanguage: <function to change language>
 */

import React from 'react'

import { WindowProvider, WindowContext } from './WindowContext'
import { FilmProvider, FilmContext } from './FilmContext'
import { I18nProvider, I18nContext } from './I18nContext'



const Provider = ({ children }) => {
  return (
    <WindowProvider>
      <FilmProvider>
        <I18nProvider>
          {children}
        </I18nProvider>
      </FilmProvider>
    </WindowProvider>
  )
}


export {
  Provider,
  WindowContext,
  FilmContext,
  I18nContext
}