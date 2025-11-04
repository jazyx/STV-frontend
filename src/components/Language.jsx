/**
 * src/components/Catalog/Language.jsx
 * 
 * Generates a <select> element wrapped in a <label> with:
 *   + "Subtitles" or "Transcript" in the chosen UI language
 *   + A set of available languages for the subtitles or transcript
 *     plus "🚫 Off" in the UI language
 * 
 * Selecting a language or 🚫 updates the value of `subtitles` or
 * `transcript` in the entry in the `films` array of FilmContext.
 * These values will be specific to each film, and VO by default.
 */


import { useContext, useEffect } from 'react'
import { useTranslation } from 'react-i18next';
import { I18nContext } from '../contexts'


export const Language = ({
  field,     // "subtitle" | "transcript"
  languages, // [ { _id: <id string>
             //     lang:   <"co-DE">
             //     blurb:  <localized string>
             //     file:   <path to SRT file for lang>
             //     offset: <integer offset in SRT file ???>
             //    }, ... ]
  value,     // "<co-DE"> | "" (off) | undefined (VO)
  select     // select() function in Selection, which calls
             // setLanguage() in FilmContext, with arguments
             // field and value.
}) => {
  const { t } = useTranslation()
  
  const {
    languages: languageData 
    //  { "en": {
    //     "name": "English",
    //     "flag": "flags/en-US.png",
    //     "emoji": "🇺🇸"
    //   }, ... ]

  } = useContext(I18nContext)


  /** Returns { name, flag, emoji } or undefined */
  const getLangData = (lang) => {
    if (languageData[lang]) {
      return languageData[lang]
    }

    // If lang is "co-DE", but only "co" is available, return
    // the data associated with "co"
    lang = lang.replace(/-\w*/, "")

    return languageData[lang]
  }


  // Generate options
  const langs = languages.map( lang => lang.lang )
  const options = langs.map( lang => {
    const { name, emoji } = getLangData(lang)

    return (
      <option
        key={lang}
        value={lang}
      >
        {emoji} {name}
      </option>
    )
  })

  options.push(
    <option
      key="null"
      value=""
    >
      🚫 {t("off")}
    </option>
  )


  // // Use VO for subtitles/transcript, if value unavailable or unset
  // const replaceUnavailableValueWithVO = () => {
  //   const valueIsAvailable = value === ""
  //     || !!languages.find(({ lang }) => {
  //           return lang === value
  //               || lang.replace(/-\w*/, "") === value
  //               || lang === (value || "").replace(/-\w*/, "")
  //         })

  //   if (!valueIsAvailable) {
  //     const dummyOption = {
  //       target: {
  //         name: field,
  //         value: languages[0].lang
  //       }
  //     }
  //     select(dummyOption)
  //   }
  // }

  // useEffect(replaceUnavailableValueWithVO)


  return (
    <label className="language">
      <span>{t(field)}</span>
      <select
        name={field}
        value={value}
        onChange={select}
      >
        {options}
      </select>
    </label>
  )
}