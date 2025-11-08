import React, { useEffect, useMemo, useState } from 'react'
import { exams as seed } from '../data/Exams.js'

const readExams = () => {
  const raw = localStorage.getItem('edumath_exams')
  return raw ? JSON.parse(raw) : seed
}

const Exams = () => {
  const [list, setList] = useState([])
  const [filter, setFilter] = useState('todos')

  useEffect(()=>{ setList(readExams()) }, [])

  const filtered = useMemo(()=>{
    if (filter==='todos') return list
    return list.filter(e => e.courseId === filter)
  }, [list, filter])

  const courseOptions = useMemo(()=>{
    const set = new Set(list.map(e=>e.courseId))
    return Array.from(set)
  }, [list])

  return (
    <div>
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-3">
        <h2 className="mb-2 mb-md-0">Evaluaciones</h2>
        <div className="d-flex align-items-center gap-2">
          <label className="form-label mb-0 me-2">Curso:</label>
          <select className="form-select" style={{width:'220px'}} value={filter} onChange={e=>setFilter(e.target.value)}>
            <option value="todos">Todos</option>
            {courseOptions.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
      </div>

      <div className="row g-4">
        {filtered.map(ex => (
          <div key={ex.id} className="col-12 col-md-6 col-lg-4">
            <div className="card card-lesson h-100">
              <div className="card-body d-flex flex-column">
                <div className="d-flex justify-content-between align-items-start mb-2">
                  <h5 className="card-title mb-0">{ex.title}</h5>
                  <span className="badge bg-dark-subtle text-dark fw-semibold">{ex.durationMinutes} min</span>
                </div>
                <p className="text-muted mb-1">{ex.courseTitle}</p>
                <small className="text-muted">10 preguntas, una por página</small>
                <button className="btn btn-dark mt-auto" onClick={()=> window.location.assign(`/examen/${ex.id}`)}>
                  Comenzar
                </button>
              </div>
            </div>
          </div>
        ))}
        {!filtered.length && <div className="text-muted">No hay evaluaciones.</div>}
      </div>
    </div>
  )
}

export default Exams
