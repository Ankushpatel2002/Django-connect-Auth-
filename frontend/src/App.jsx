import React, { useEffect, useState } from 'react'
import NavBar from './components/NavBar.jsx'
import Auth from './components/Auth.jsx'
import PrivateRoute from './components/PrivateRoute.jsx'
import Feed from './pages/Feed.jsx'
import Profile from './pages/Profile.jsx'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

function App() {

  let [user, setUser] = useState(null)

  useEffect(() => {
    const savedUser = JSON.parse(localStorage.getItem("user"))
    if (savedUser) setUser(savedUser)
  }, [])

  return (
    <div>
      <BrowserRouter>
        <NavBar user={user} />

        <Routes>

          <Route
            path="/"
            element={
              <PrivateRoute user={user}>
                <Feed />
              </PrivateRoute>
            }
          />

          <Route
            path="/profile"
            element={
              <PrivateRoute user={user}>
                <Profile user={user} setUser={setUser} />
              </PrivateRoute>
            }
          />

          <Route
            path="/auth"
            element={<Auth user={user} setUser={setUser} />}
          />

          <Route
            path="/*"
            element={
              <center>
                <h1>404 Page Not Found</h1>
              </center>
            }
          />

        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
