/**
 * src/components/Video/Loading.jsx
 */


import { useContext, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

import { FilmContext } from '../contexts'
import { Throbber } from '../components/Throbber'


export const Loading = () => {
  const { loading } = useContext(FilmContext)
  const navigate = useNavigate()


  const showFilm = () => {
    if (loading.length) {
      navigate("/watch")
    }
  }


  useEffect(showFilm, [loading.length])


  return (
    <div id="loading">
      <h1>Loading...</h1>
      <Throbber />
    </div >
  )
}