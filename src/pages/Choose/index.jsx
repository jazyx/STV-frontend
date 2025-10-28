/**
 * src/components/Catalog/index.jsx
 * 
 * Creates an unordered list of Card components for available
 * films, plus a Selection component, which will only be shown
 * after a film has been selected.
 */


import { useContext } from 'react'
import { FilmContext } from '../../contexts'
import { Card } from './Card'
import { Selection } from './Selection'


export const Choose = () => {
  const {
    origin,      // "" by default, but may be "/<base>/"
    films,       // Array of film data (see below)
    videoId,     // YouTube id of currently selected film
    selectFilm   // function in FilmContext
  } = useContext(FilmContext)
  
  // console.log("films:", films);
  // [ {
  //   _id: ObjectId('672b044ba7c9b091dfa7a01a'),
  //   title: 'Los Peces Rojos',
  //   videoId: 'BH5Y9A2MHQA',
  //   thumbnail: 'LosPecesRojos.webp',
  //   year: 1955,
  //   width: 560,
  //   height: 315,
  //   languages: [
  //     {
  //       lang: 'en_US',
  //       file: 'LosPecesRojos_1955_EN.srt',
  //       name: 'Red Fish',
  //       _id: ObjectId('672b044ba7c9b091dfa7a01b')
  //     }, ...
  //   ],
  //   __v: 0
  //   $selected: <boolean>
  // }]  
  
  const filmList = films.map( film => (
    <Card
      key={film.videoId}
      $selected={videoId === film.videoId}
      selectFilm={selectFilm}
      origin={origin}
      {...film}
    />)
  )

  return (
    <>
      <ul id="catalog">
        {filmList}
      </ul>
      <Selection />
    </>
  )
}