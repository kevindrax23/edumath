import React from 'react'
import { Link } from 'react-router-dom'

const NotFound = () => {
  return (
    <div className="text-center py-5">
      <h1 className="display-5">404</h1>
      <p className="text-muted">Página no encontrada</p>
      <Link to="/" className="btn btn-primary">Ir al inicio</Link>
    </div>
  )
}

export default NotFound
