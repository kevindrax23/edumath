import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth.js'

const Navbar = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [now, setNow] = useState(new Date())

  useEffect(() => {
    const t = setInterval(()=>setNow(new Date()), 1000)
    return () => clearInterval(t)
  }, [])

  const fecha = new Intl.DateTimeFormat('es-ES', {
    weekday:'long', year:'numeric', month:'long', day:'2-digit',
    hour:'2-digit', minute:'2-digit', second:'2-digit'
  }).format(now)

  const handleLogout = async () => { await logout(); navigate('/login', { replace:true }) }

  return (
    <nav className="navbar navbar-expand-lg sticky-top border-bottom">
      <div className="container-fluid">
        <Link className="navbar-brand fw-semibold" to="/">EduMath</Link>
        <div className="ms-auto d-flex align-items-center gap-3">
          <div className="text-muted small d-none d-md-block"><i className="bi bi-clock me-2"></i>{fecha}</div>
          {user && (
            <button className="btn btn-outline-dark btn-sm d-flex align-items-center gap-2" onClick={handleLogout}>
              <i className="bi bi-box-arrow-right"></i> Cerrar sesión
            </button>
          )}
        </div>
      </div>
    </nav>
  )
}

export default Navbar
