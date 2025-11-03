/**
 * src/components/Video/Loading.jsx
 */



import { Throbber } from '../../../components/Throbber'


export const Loading = () => {

  return (
    <div id="loading">
      <h1>Loading...</h1>
      <Throbber />
    </div >
  )
}