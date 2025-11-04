/**
 * frontend/src/pages/Watch/Controls.jsx
 */


import { useNavigate } from 'react-router-dom'
import { FullScreen } from './FullScreen'
import { Contextual } from '../../components/Contextual'


export const Controls = () => {
  const navigate = useNavigate()


  const goChoose = () => {
    navigate("/")
  }

  
  return (
    <div className="controls">
      <FullScreen />
      <Contextual field="subtitles" />
      <Contextual field="transcript" />
      <button
        type="button"
        className="choose"
        onClick={goChoose}
      >
        <img src="./icons/choose.webp" alt="Choose" />
      </button>
    </div>
  )
}