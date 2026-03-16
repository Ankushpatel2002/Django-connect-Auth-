import React from 'react'
import { Navigate } from 'react-router-dom'

function PrivateRoute({ children, user }) {

  if (!user) {
    return <Navigate to="/auth" />
  }

  return children
}

export default PrivateRoute
