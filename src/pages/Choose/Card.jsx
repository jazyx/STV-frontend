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


import { Selection } from './Selection'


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
    languages,
    $selected,
    selectFilm,
    subtitles,
    transcript,
    elapsed
  } = props


  const src = `${origin}${thumbnail}`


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


  const [ className, style ] = ($selected)
    ? [ "card selected", {
        backgroundImage:
          `linear-gradient(#000c), url("${src}")`,
        backgroundSize: "cover",
        backgroundPosition: "center"
      }]
    : [ "card", {} ]

  const languageData = languages.find( language => (
    language.lang === ( subtitles || vo )
  ))
  const blurb = languageData.blurb || ""
  let name = (languageData.name || [title])[0]

  name = name.split("\n").map( line => (
    <span>{line}</span>
  ))

  const select = () => {
    selectFilm(videoId)
  }


  const options = { languages, subtitles, transcript, elapsed }

  const display = ($selected)
    ? <div className="display">
        <p>{blurb}</p>
        <Selection {...options} />
      </div>
    : <div className="display">
        <ul className="flags">{flags}</ul>
        <img src={src} alt={title}/>
      </div>


  return (
    <div
      className={className}
      onClick={select}
      style={style}
    >
      <div className="title">
        <h1>{name}</h1>
      </div>
      <h3>{year}</h3>
      {display}
    </div>
  )
}