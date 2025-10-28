/**
 * src/components/Catalog/Card.jsx
 * 
 * Creates a card with
 *   + VO title
 *   + Year of release
 *   + Thumbnail
 *   + Flags of available subtitles/transcripts
 * 
 * Clicking anywhere on the card will request the Selection
 * component to display more details, and a Watch button.
 */


import React from 'react'


export const Card = (props) => {  
  // {
  //   origin:     "",
  //   $selected:  <true if videoId is for selected film>,
  //   selectFilm: function in FilmContext,
  //
  //   _id:        ObjectId('672b044ba7c9b091dfa7a01a'),
  //   title:      'Los Peces Rojos',
  //   videoId:    'BH5Y9A2MHQA',
  //   thumbnail:  'LosPecesRojos.webp',
  //   year:       1955,
  //   vo:         "es-ES"
  //   width:      560,
  //   height:     315,
  //   aspect:     1.7777,
  //   languages: [
  //     {
  //       lang: 'en_US',
  //       file: 'LosPecesRojos_1955_EN.srt',
  //       offset: 0,
  //       name: ['Red Fish', 'The Red Fishes'],
  //       blurb: "...",
  //       _id: ObjectId('672b044ba7c9b091dfa7a01b')
  //     }, ...
  //   ],
  //   __v: 0
  // }

  const {
    origin,
    title,
    videoId,
    thumbnail,
    year,
    vo,
    // width,
    // height,
    // aspect,
    languages,
    $selected,
    selectFilm
  } = props


  const flags = languages.map(({ lang }) => {
    const src = `flags/${lang}.png`
    return (
      <li
        key={lang}
      >
        <img
          src={src}
          alt={lang}
        />
      </li>
    )
  })


  const className = $selected ? "selected" : null  


  const select = () => {
    selectFilm(videoId)
  }


  const src = `${origin}${thumbnail}`

  
  return (
    <div
      className={className}
      onClick={select}
    >
      <h1>{title}</h1>
      <h3>{year}</h3>
      <img src={src} alt={title}/>
      <ul className="menu">{flags}</ul>
    </div>
  )
}