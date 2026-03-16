import React, { useEffect } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

function Auth({ user, setUser }) {
  const navigate = useNavigate()

  // If already logged in → go to profile
  useEffect(() => {
    if (user) {
      navigate("/profile")
    }
  }, [user])

  async function handleRegisterSubmit(e) {
    e.preventDefault()

    let data = {
      fullname: e.target[0].value,
      email: e.target[1].value,
      password: e.target[2].value,
      avatar: e.target[3].value
    }

    let res = await axios.post("http://localhost:8000/api/user/register", data)

    localStorage.setItem("user", JSON.stringify(res.data))
    setUser(res.data)
    navigate("/profile")
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-6">
        <h2 className="text-2xl font-bold text-center mb-6">Authentication</h2>

        <div id="TabView" className="space-y-10">

          {/* Signup */}
          <div id='SignUp' className="pt-6">
            <h3 className="text-xl font-semibold mb-4">Sign Up</h3>
            <form onSubmit={handleRegisterSubmit} className="space-y-4">
              <input type="text" placeholder='Full Name' className="w-full p-3 border rounded-lg" />
              <input type="email" placeholder='Email' className="w-full p-3 border rounded-lg" />
              <input type="password" placeholder='Password' className="w-full p-3 border rounded-lg" />
              <input type="text" placeholder='Avatar URL' className="w-full p-3 border rounded-lg" />

              <button type='submit' className="w-full bg-green-600 text-white py-2 rounded-lg text-lg hover:bg-green-700 transition">
                Sign Up
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  )
}

export default Auth
