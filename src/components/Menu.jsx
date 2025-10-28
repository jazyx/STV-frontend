/**
 * frontend/src/components/Menu.jsx
 *
 * Creates a menu bar with entries for each route defined in
 * App.jsx
 */




import { useEffect, useContext } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { FilmContext } from '../contexts'


export const Menu = () => {
  const { videoId } = useContext(FilmContext)
  const location = useLocation()
  // {
  //   pathname: "/watch",
  //   search: "",
  //   hash: "",
  //   state: null,
  //   key: "ta52do9d"
  // }

  const links = [
    { to: "/", text: "Choose" },
    { to: "/watch", text: "Watch" },
    { to: "/admin", text: "Admin" },
    { to: "/settings", text: "Settings" }
  ]


  let linkList = []


  const setLinkList = () => {
    const pathname = location.pathname

    linkList = links.map(({ to, text }) => {
      const isSelected = to === pathname
      const disabled = to === "/watch" && !videoId
        ? "disabled"
        : null
      const className = isSelected ? "selected" : disabled

      return (
        <li
          key={to}
          className={className}
        >
          <Link
            to={to}
          >
            {text}
          </Link>
        </li>
      )
    })
  }


  setLinkList()
  useEffect(setLinkList, [location])


  return (
    <ul id="menu" className="menu">
      {linkList}
    </ul>
  )
}