import React, { useState, useMemo } from 'react'
import { courses as allCourses } from '../data/courses.js'
import CourseCatalog from '../components/CourseCatalog.jsx'

const ExploreCourses = () => {
  const [filter, setFilter] = useState('todos')

  const filtered = useMemo(() => {
    if (filter === 'todos') return allCourses
    return allCourses.filter(c => c.level === filter)
  }, [filter])

  return (
    <div>
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-3">
        <h2 className="mb-2 mb-md-0">Explorar cursos</h2>
        <div className="d-flex align-items-center gap-2">
          <label className="form-label mb-0 me-2">Filtrar por:</label>
          <select className="form-select" style={{ width: '200px' }} value={filter} onChange={e => setFilter(e.target.value)}>
            <option value="todos">Todos</option>
            <option value="bachillerato">Bachillerato</option>
            <option value="universidad">Universidad</option>
          </select>
        </div>
      </div>

      <CourseCatalog courses={filtered} onOpen={(course) => alert(`Abrir curso: ${course.title}`)} />
    </div>
  )
}

export default ExploreCourses
