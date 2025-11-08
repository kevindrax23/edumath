import React from 'react'
import { useAuth } from '../hooks/useAuth.js'

const Profile = () => {
  const { user, logout } = useAuth()

  if (!user) {
    return (
      <div className="text-center py-5">
        <h5 className="text-muted">No has iniciado sesión.</h5>
      </div>
    )
  }

  return (
    <div className="row justify-content-center">
      <div className="col-md-6">
        <div className="card shadow-sm">
          <div className="card-body">
            <h4 className="card-title mb-3">Perfil del usuario</h4>
            <ul className="list-group mb-3">
              <li className="list-group-item d-flex justify-content-between">
                <span><strong>Nombre:</strong></span>
                <span>{user.name}</span>
              </li>
              <li className="list-group-item d-flex justify-content-between">
                <span><strong>Email:</strong></span>
                <span>{user.email}</span>
              </li>
              <li className="list-group-item d-flex justify-content-between">
                <span><strong>Rol:</strong></span>
                <span className="text-capitalize">{user.role}</span>
              </li>
            </ul>
            <button className="btn btn-outline-danger w-100" onClick={logout}>
              Cerrar sesión
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile
