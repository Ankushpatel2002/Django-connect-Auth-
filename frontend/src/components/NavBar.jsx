import React from 'react'
import { Link } from 'react-router-dom'

function NavBar({ user }) {
  return (
    <nav className="flex items-center justify-between bg-gray-900 text-white px-6 py-4 shadow-lg">
      <h2 className="text-2xl font-bold">Django Connect</h2>
      <ul className="flex gap-6 text-lg">
        <li>
          <Link to='/' className="hover:text-blue-400 transition">Feed</Link>
        </li>
        {user ? (
          <li>
            <Link to='/profile' className="hover:text-blue-400 transition">Profile</Link>
          </li>
        ) : (
          <li>
            <Link to='/auth' className="hover:text-blue-400 transition">Login</Link>
          </li>
        )}
      </ul>
    </nav>
  )
}

export default NavBar
