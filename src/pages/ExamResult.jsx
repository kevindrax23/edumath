import React from 'react'
import { useLocation, Link } from 'react-router-dom'

const ExamResult = () => {
  const { state } = useLocation()
  if (!state) return <div className="text-muted">Sin resultados.</div>
  const { score, correct, total, exam } = state
  const passed = score >= 60

  return (
    <div className="container">
      <div className="surface p-4">
        <h3 className="mb-2">Resultado: {exam.title}</h3>
        <p className="mb-3 text-muted">{exam.courseTitle}</p>
        <div className="display-6 mb-3">{score}%</div>
        <div className="mb-3">{correct} correctas de {total}</div>
        <div className={`badge ${passed? 'bg-success-subtle text-success' : 'bg-danger-subtle text-danger'}`}>
          {passed ? 'Aprobado' : 'Reprobado'}
        </div>
        <div className="mt-4 d-flex gap-2">
          <Link className="btn btn-primary" to="/evaluaciones">Volver a Evaluaciones</Link>
          <Link className="btn btn-outline-dark" to="/dashboard">Ir al Dashboard</Link>
        </div>
      </div>
    </div>
  )
}

export default ExamResult
