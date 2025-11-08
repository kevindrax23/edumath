import React, { useMemo, useState } from 'react'
import { quizzes } from '../data/quizzes.js'

const Quiz = ({ courseId, onClose }) => {
  const items = useMemo(() => quizzes[courseId] ?? [], [courseId])
  const [answers, setAnswers] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const onSelect = (qid, idx) => setAnswers(prev => ({ ...prev, [qid]: idx }))
  const score = useMemo(
    () => items.reduce((acc, q) => acc + ((answers[q.id] === q.answer) ? 1 : 0), 0),
    [answers, items]
  )

  return (
    <div className="card">
      <div className="card-body">
        <h5 className="card-title mb-3">Evaluación</h5>

        {items.map(q => (
          <div key={q.id} className="mb-3">
            <p className="fw-semibold">{q.question}</p>
            {q.options.map((opt, idx) => (
              <div className="form-check" key={idx}>
                <input
                  className="form-check-input"
                  type="radio"
                  name={q.id}
                  id={`${q.id}-${idx}`}
                  checked={answers[q.id] === idx}
                  onChange={() => onSelect(q.id, idx)}
                  disabled={submitted}
                />
                <label className="form-check-label" htmlFor={`${q.id}-${idx}`}>{opt}</label>
              </div>
            ))}
          </div>
        ))}

        {!submitted && (
          <button className="btn btn-primary me-2" onClick={() => setSubmitted(true)}>Enviar</button>
        )}
        <button className="btn btn-light" onClick={onClose}>Cerrar</button>

        {submitted && (
          <div className="alert alert-info mt-3" role="alert">
            Resultado: {score} / {items.length}
          </div>
        )}
      </div>
    </div>
  )
}

export default Quiz
