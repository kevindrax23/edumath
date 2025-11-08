import React, { useEffect, useMemo, useRef, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { exams as seed } from '../data/Exams.js'

const readExams = () => {
  const raw = localStorage.getItem('edumath_exams')
  return raw ? JSON.parse(raw) : seed
}

const TakeExam = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const exam = useMemo(()=> readExams().find(e=>e.id===id), [id])

  const [idx, setIdx] = useState(0)
  const [answers, setAnswers] = useState({})
  const [remaining, setRemaining] = useState((exam?.durationMinutes||30)*60)
  const blockingRef = useRef(true)

  /* Bloqueo de salida/recarga */
  useEffect(() => {
    const onBeforeUnload = (e) => { if (blockingRef.current) { e.preventDefault(); e.returnValue = '' } }
    window.addEventListener('beforeunload', onBeforeUnload)
    return () => window.removeEventListener('beforeunload', onBeforeUnload)
  }, [])

  /* Bloqueo botón atrás */
  useEffect(() => {
    const handler = () => { if (blockingRef.current) history.pushState(null, '', window.location.href) }
    history.pushState(null, '', window.location.href)
    window.addEventListener('popstate', handler)
    return () => window.removeEventListener('popstate', handler)
  }, [])

  /* Cronómetro */
  useEffect(() => {
    const t = setInterval(() => {
      setRemaining(s => {
        if (s <= 1) { clearInterval(t); submit(); return 0 }
        return s - 1
      })
    }, 1000)
    return () => clearInterval(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  if (!exam) return <div className="text-muted">Examen no encontrado.</div>

  const q = exam.questions[idx]
  const mm = String(Math.floor(remaining/60)).padStart(2,'0')
  const ss = String(remaining%60).padStart(2,'0')

  const select = (optionIndex) => setAnswers(prev => ({ ...prev, [q.id]: optionIndex }))
  const next = () => { (idx < exam.questions.length - 1) ? setIdx(idx+1) : submit() }

  const submit = () => {
    const total = exam.questions.length
    const correct = exam.questions.reduce((acc,qq)=> acc + (answers[qq.id] === qq.answer ? 1 : 0), 0)
    const score = Math.round((correct/total)*100)
    blockingRef.current = false
    navigate(`/examen/${id}/resultado`, { replace: true, state: { score, correct, total, exam } })
  }

  return (
    <div className="exam-overlay">
      <div className="exam-header">
        <div className="container d-flex justify-content-between align-items-center">
          <strong>{exam.title}</strong>
          <div className="badge bg-dark fs-6">{mm}:{ss}</div>
        </div>
      </div>

      <div className="container exam-body">
        <div className="surface p-4">
          <div className="d-flex justify-content-between align-items-center mb-2">
            <h5 className="mb-0">Pregunta {idx+1} de {exam.questions.length}</h5>
          </div>
          <p className="mb-3">{q.text}</p>

          <div className="d-grid gap-2">
            {q.options.map((opt, i) => {
              const active = answers[q.id] === i
              return (
                <button
                  key={i}
                  type="button"
                  onClick={()=>select(i)}
                  className={`btn ${active ? 'btn-dark' : 'btn-outline-dark'} text-start`}
                >
                  {opt}
                </button>
              )
            })}
          </div>

          <div className="d-flex justify-content-end mt-4">
            <button className="btn btn-primary" onClick={next}>
              {idx === exam.questions.length - 1 ? 'Finalizar' : 'Siguiente'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TakeExam
