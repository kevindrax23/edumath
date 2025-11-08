import React from 'react'

const badgeColor = (level) => level === 'universidad' ? 'bg-danger' : 'bg-success'

const CourseCard = ({ course, onOpen }) => {
  return (
    <div className="col">
      <div className="card card-lesson h-100">
        <div className="card-body d-flex flex-column">
          <div className="d-flex justify-content-between align-items-start mb-2">
            <h5 className="card-title mb-0">{course.title}</h5>
            <span className={`badge ${badgeColor(course.level)} text-uppercase`}>{course.level}</span>
          </div>
          <p className="card-text flex-fill">{course.description}</p>
          <button className="btn btn-primary mt-auto" onClick={() => onOpen(course)}>
            Ver contenido
          </button>
        </div>
      </div>
    </div>
  )
}

export default CourseCard
