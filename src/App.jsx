/**
 * src/App.jsx
 */


import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate
} from 'react-router-dom'
import { Provider } from './contexts/'
import {
  Frame,
  Admin,
  Choose,
  Settings,
  Loading,
  Watch
} from './pages/'


export const App = (props) => {


  return (
    <Router>
      <Provider>
        <Routes>
          {/* PUBLIC ROUTES */}
          <Route
            path="/"
            element={<Frame />}
          >
            {/* Paths wrapped by Frame go here */}
            {/* Paths that end with /* will ignore extra params */}
            <Route index element={<Choose />} />
            <Route path="admin" element={<Admin />} />
            <Route path="settings" element={<Settings />} />
            <Route path="loading" element={<Loading />} />
            <Route path="watch" element={<Watch />} />

            {/* Redirect to / instead of 404 */}
            <Route path="*" element={
              <Navigate
                to="/"
                replace={true}
              />}
            />
            
          </Route>
        </Routes>
      </Provider>
    </Router>
  )
}