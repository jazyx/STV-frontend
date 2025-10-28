/**
 * frontend/src/contexts/WindowContext.jsx
 *
 * description
 */


import {
  createContext,
  useState,
  useEffect,
} from 'react';
import { debounce } from '../utilities/debounce'


// Create Context
export const WindowContext = createContext(null);



// Provider Component
export const WindowProvider = ({ children }) => {
  const [ width, setWidth ] = useState(1)
  const [ height, setHeight ] = useState(1)
  const [ ratio, setRatio ] = useState(1)


  const resizeWindow = () => {
    // Update function
    const updateSize = () => {
      const { innerWidth, innerHeight } = window
      setWidth(innerWidth)
      setHeight(innerHeight)
      setRatio(innerWidth / innerHeight)
    };

    // Debounced handler (e.g. 150ms delay)
    const debouncedResize = debounce(updateSize);

    // Add event listener
    window.addEventListener('resize', debouncedResize);

    // Initial update
    updateSize();

    // Cleanup
    return () => window.removeEventListener('resize', debouncedResize);
  }


  useEffect(resizeWindow, []);


  return (
    <WindowContext.Provider
      value ={{
        width,
        height,
        ratio
      }}
    >
      {children}
    </WindowContext.Provider>
  )
};