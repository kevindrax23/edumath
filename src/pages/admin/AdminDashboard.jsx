import React from 'react'
import { Link } from 'react-router-dom'

const AdminDashboard = () => {
  return (
    <div className="surface p-3">
      <h3 className="mb-3">Administración</h3>
      <div className="row g-3">
        <div className="col-md-4">
          <div className="card h-100">
            <div className="card-body d-flex flex-column">
              <h5>Exámenes</h5>
              <p className="text-muted flex-grow-1">Crear, editar y eliminar exámenes.</p>
              <Link className="btn btn-primary mt-auto" to="/admin/exams">Gestionar exámenes</Link>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card h-100">
            <div className="card-body d-flex flex-column">
              <h5>Cursos y Lecciones</h5>
              <p className="text-muted flex-grow-1">CRUD de cursos y sus lecciones.</p>
              <Link className="btn btn-primary mt-auto" to="/admin/lessons">Gestionar cursos</Link>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card h-100">
            <div className="card-body d-flex flex-column">
              <h5>Usuarios</h5>
              <p className="text-muted flex-grow-1">Estado de autenticación (demo).</p>
              <Link className="btn btn-primary mt-auto" to="/admin/users">Usuarios</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard
