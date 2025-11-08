import React, { useState } from 'react'
import { courses as seed } from '../data/courses.js'

const AdminDashboard = () => {
  const [courses, setCourses] = useState(seed)
  const [title, setTitle] = useState('')
  const [level, setLevel] = useState('bachillerato')
  const [description, setDescription] = useState('')

  const addCourse = (e) => {
    e.preventDefault()
    const id = title.toLowerCase().replace(/\s+/g, '-')
    const newCourse = { id, title, level, description, lessons: [] }
    setCourses(prev => [newCourse, ...prev])
    setTitle('')
    setDescription('')
    setLevel('bachillerato')
  }

  return (
    <div>
      <h2 className="mb-3">Panel de administración</h2>

      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title">Crear curso</h5>
          <form className="row g-3" onSubmit={addCourse}>
            <div className="col-md-6">
              <label className="form-label">Título</label>
              <input className="form-control" value={title} onChange={e => setTitle(e.target.value)} required />
            </div>
            <div className="col-md-3">
              <label className="form-label">Nivel</label>
              <select className="form-select" value={level} onChange={e => setLevel(e.target.value)}>
                <option value="bachillerato">Bachillerato</option>
                <option value="universidad">Universidad</option>
              </select>
            </div>
            <div className="col-12">
              <label className="form-label">Descripción</label>
              <textarea className="form-control" rows="3" value={description} onChange={e => setDescription(e.target.value)} />
            </div>
            <div className="col-12">
              <button className="btn btn-primary" type="submit">Guardar</button>
            </div>
          </form>
        </div>
      </div>

      <div className="card">
        <div className="card-body">
          <h5 className="card-title">Cursos existentes</h5>
          <div className="table-responsive">
            <table className="table table-sm align-middle">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Título</th>
                  <th>Nivel</th>
                  <th>Lecciones</th>
                </tr>
              </thead>
              <tbody>
                {courses.map(c => (
                  <tr key={c.id}>
                    <td><code>{c.id}</code></td>
                    <td>{c.title}</td>
                    <td>{c.level}</td>
                    <td>{c.lessons.length}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard
