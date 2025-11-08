import React from 'react'

const CourseCatalog = ({ courses = [], onOpen }) => {
  return (
    <div className="row g-4">
      {courses.map((course) => (
        <div key={course.id} className="col-12 col-md-6 col-lg-4">
          <div className="card card-lesson h-100">
            <div className="card-body d-flex flex-column">
              <div className="d-flex justify-content-between align-items-start mb-2">
                <h5 className="card-title mb-0">{course.title}</h5>
                <span
                  className={`badge ${
                    course.level === 'bachillerato'
                      ? 'bg-success-subtle text-success fw-semibold'
                      : 'bg-danger-subtle text-danger fw-semibold'
                  }`}
                >
                  {course.level.toUpperCase()}
                </span>
              </div>
              <p className="text-muted flex-grow-1">{course.description}</p>
              <button className="btn btn-dark mt-auto" onClick={() => onOpen(course)}>
                Ver contenido
              </button>
            </div>
          </div>
        </div>
      ))}
      {courses.length === 0 && (
        <div className="text-center text-muted py-5">
          <i className="bi bi-emoji-frown display-6 d-block mb-3"></i>
          No se encontraron cursos con los filtros aplicados.
        </div>
      )}
    </div>
  )
}

export default CourseCatalog
