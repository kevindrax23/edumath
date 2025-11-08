import React, { useState } from 'react'
import BreadCrumb from './BreadCrumb.jsx'
import ProgressBar from './ProgressBar.jsx'

const LessonViewer = ({ course, onClose, onQuiz }) => {
  const [idx, setIdx] = useState(0)
  const lesson = course.lessons[idx]
  const progress = Math.round(((idx + 1) / course.lessons.length) * 100)

  const next = () => setIdx(v => Math.min(v + 1, course.lessons.length - 1))
  const prev = () => setIdx(v => Math.max(v - 1, 0))

  return (
    <div className="card">
      <div className="card-body">
        <BreadCrumb items={[course.title, lesson.title]} />

        <div className="ratio ratio-16x9 mb-3">
          <iframe src={lesson.video} title={lesson.title} allowFullScreen></iframe>
        </div>

        <div className="d-flex justify-content-between align-items-center mb-2">
          <button className="btn btn-outline-secondary" onClick={prev} disabled={idx === 0}>Anterior</button>
          <span className="text-muted">Lección {idx + 1} / {course.lessons.length}</span>
          <button className="btn btn-outline-secondary" onClick={next} disabled={idx === course.lessons.length - 1}>Siguiente</button>
        </div>

        <ProgressBar value={progress} />

        <div className="d-flex gap-2 mt-3">
          <button className="btn btn-primary" onClick={() => onQuiz(course.id)}>Evaluación</button>
          <button className="btn btn-light" onClick={onClose}>Volver al catálogo</button>
        </div>
      </div>
    </div>
  )
}

export default LessonViewer
