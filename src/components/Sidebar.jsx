import React, { useEffect, useRef, useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { updateProfile } from 'firebase/auth'
import { useAuth } from '../hooks/useAuth.js'
import { auth } from '../lib/firebase.js'

const Sidebar = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [online, setOnline] = useState(navigator.onLine)
  const inputRef = useRef(null)

  useEffect(() => {
    const on = () => setOnline(true), off = () => setOnline(false)
    window.addEventListener('online', on); window.addEventListener('offline', off)
    return () => { window.removeEventListener('online', on); window.removeEventListener('offline', off) }
  }, [])

  const pick = () => inputRef.current?.click()
  const onPick = (e) => {
    const file = e.target.files?.[0]; if (!file) return
    const reader = new FileReader()
    reader.onload = async () => { try { await updateProfile(auth.currentUser, { photoURL: reader.result }) } catch { alert('No se pudo actualizar la foto') } }
    reader.readAsDataURL(file)
  }

  const handleLogout = async () => { await logout(); navigate('/login', { replace:true }) }

  return (
    <aside className="sidebar p-3 d-flex flex-column h-100">
      <div className="surface p-3 mb-3 text-center">
        <div className="position-relative d-inline-block">
          <img
            src={user?.photo || `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.name || 'U')}`}
            alt="avatar" width="76" height="76" className="rounded-circle sb-avatar" onClick={pick} style={{cursor:'pointer'}}
          />
          <button className="btn btn-sm rounded-circle sb-avatar-btn" onClick={pick} type="button">
            <i className="bi bi-camera"></i>
          </button>
          <input ref={inputRef} type="file" accept="image/*" className="d-none" onChange={onPick}/>
        </div>
        <div className="mt-2 fw-semibold">{user?.name || 'Usuario'}</div>
        <div className={`badge ${online?'bg-success-subtle text-success':'bg-danger-subtle text-danger'}`}>{online?'En línea':'Sin conexión'}</div>
      </div>

      <nav className="d-flex flex-column gap-1 flex-grow-1">
        <NavLink to="/dashboard" className="nav-link"><i className="bi bi-speedometer2"></i><span className="ms-2">Panel</span></NavLink>
        <NavLink to="/explorar" className="nav-link"><i className="bi bi-collection"></i><span className="ms-2">Cursos</span></NavLink>
        <NavLink to="/evaluaciones" className="nav-link"><i className="bi bi-file-earmark-check"></i><span className="ms-2">Evaluaciones</span></NavLink>
        <NavLink to="/notas" className="nav-link"><i className="bi bi-journal-text"></i><span className="ms-2">Notas</span></NavLink>
        <NavLink to="/foros" className="nav-link"><i className="bi bi-chat-left-dots"></i><span className="ms-2">Foros</span></NavLink>
        <NavLink to="/notificaciones" className="nav-link"><i className="bi bi-bell"></i><span className="ms-2">Notificaciones</span></NavLink>
        <NavLink to="/ajustes" className="nav-link"><i className="bi bi-gear"></i><span className="ms-2">Ajustes</span></NavLink>
      </nav>

      <div className="pt-3 mt-3 border-top border-light-subtle">
        <button className="btn btn-outline-light w-100" onClick={handleLogout}>
          <i className="bi bi-box-arrow-right me-2"></i> Cerrar sesión
        </button>
      </div>
    </aside>
  )
}

export default Sidebar
