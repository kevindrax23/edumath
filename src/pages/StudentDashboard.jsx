import React from 'react'
import { courses } from '../data/courses.js'
import ProgressBar from '../components/ProgressBar.jsx'

const StudentDashboard = () => {
  const totalLessons = courses.reduce((a,c)=>a+c.lessons.length, 0)
  const progress = Math.min(100, Math.round(Math.random()*70 + 20))

  return (
    <div className="row g-4">
      {/* Métricas principales */}
      <div className="col-xl-9">
        <div className="row g-3">
          <div className="col-6 col-md-3"><div className="metric"><div className="kpi">{courses.length}</div><div className="kpi-sub">Cursos</div></div></div>
          <div className="col-6 col-md-3"><div className="metric"><div className="kpi">{totalLessons}</div><div className="kpi-sub">Lecciones</div></div></div>
          <div className="col-6 col-md-3"><div className="metric"><div className="kpi">{Math.floor(progress/10)}</div><div className="kpi-sub">Racha (días)</div></div></div>
          <div className="col-6 col-md-3"><div className="metric"><div className="kpi">{progress}%</div><div className="kpi-sub">Progreso global</div></div></div>
        </div>

        {/* Gráficos placeholder */}
        <div className="row g-3 mt-1">
          <div className="col-lg-8">
            <div className="card p-3">
              <div className="d-flex justify-content-between align-items-center mb-2">
                <h5 className="mb-0">Evolución de estudio</h5>
                <span className="text-muted small">últimas 4 semanas</span>
              </div>
              <div className="chart-box"><div className="chart-spark"></div></div>
            </div>
          </div>
          <div className="col-lg-4">
            <div className="card p-3 h-100">
              <h5 className="mb-2">Distribución</h5>
              <div className="d-grid gap-2">
                <div className="d-flex align-items-center justify-content-between"><span>Álgebra</span><span className="badge bg-primary">35%</span></div>
                <div className="d-flex align-items-center justify-content-between"><span>Cálculo I</span><span className="badge bg-primary">42%</span></div>
                <div className="d-flex align-items-center justify-content-between"><span>Álgebra Lineal</span><span className="badge bg-primary">23%</span></div>
              </div>
            </div>
          </div>
        </div>

        {/* Mis cursos */}
        <div className="card p-3 mt-3">
          <h5 className="mb-3">Mis cursos</h5>
          <div className="list-group">
            {courses.map(c => (
              <div key={c.id} className="list-group-item border-0 mb-2 surface p-3">
                <div className="d-flex w-100 justify-content-between align-items-center">
                  <h6 className="mb-1">{c.title}</h6>
                  <small className="text-muted">{c.lessons.length} lecciones</small>
                </div>
                <p className="mb-2 text-muted">{c.description}</p>
                <ProgressBar value={Math.floor(Math.random()*100)} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Panel derecho: actividades/notas rápidas */}
      <div className="col-xl-3">
        <div className="aside-feed d-grid gap-3">
          <div className="item">
            <div className="fw-semibold">Actividades recientes</div>
            <ul className="list-unstyled mb-0 mt-2 small">
              <li className="d-flex justify-content-between"><span>Resolviste 3 ejercicios</span><span className="text-muted">hoy</span></li>
              <li className="d-flex justify-content-between"><span>Completaste “Límites”</span><span className="text-muted">ayer</span></li>
              <li className="d-flex justify-content-between"><span>Nueva discusión en Cálculo</span><span className="text-muted">2d</span></li>
            </ul>
          </div>
          <div className="item">
            <div className="fw-semibold">Notas rápidas</div>
            <textarea className="form-control mt-2" rows="6" placeholder="Escribe algo…" />
          </div>
        </div>
      </div>
    </div>
  )
}

export default StudentDashboard
