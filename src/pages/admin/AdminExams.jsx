import React, { useEffect, useState } from 'react'
import { exams as seed } from '../../data/Exams.js'

const key = 'edumath_exams'
const read = () => JSON.parse(localStorage.getItem(key) || 'null') || seed
const write = (data) => localStorage.setItem(key, JSON.stringify(data))
const emptyQuestion = () => ({ id: crypto.randomUUID(), text: '', options: ['','','',''], answer: 0 })

const AdminExams = () => {
  const [list, setList] = useState([])
  const [editing, setEditing] = useState(null)

  useEffect(()=>{ setList(read()) }, [])

  const startNew = () => {
    setEditing({
      id: crypto.randomUUID(),
      courseId: '',
      courseTitle: '',
      title: '',
      durationMinutes: 30,
      questions: Array.from({length:10}, emptyQuestion)
    })
  }

  const save = () => {
    const exists = list.some(e => e.id === editing.id)
    const updated = exists ? list.map(e => e.id===editing.id? editing: e) : [editing, ...list]
    setList(updated); write(updated); setEditing(null)
  }

  const remove = (id) => { const updated = list.filter(e => e.id !== id); setList(updated); write(updated) }

  if (editing) return (
    <div className="surface p-3">
      <h4 className="mb-3">Editar examen</h4>

      <div className="row g-3">
        <div className="col-md-4"><label className="form-label">ID del curso</label>
          <input className="form-control" value={editing.courseId} onChange={e=>setEditing({...editing, courseId:e.target.value})} />
        </div>
        <div className="col-md-8"><label className="form-label">Curso (título)</label>
          <input className="form-control" value={editing.courseTitle} onChange={e=>setEditing({...editing, courseTitle:e.target.value})} />
        </div>
        <div className="col-md-8"><label className="form-label">Título del examen</label>
          <input className="form-control" value={editing.title} onChange={e=>setEditing({...editing, title:e.target.value})} />
        </div>
        <div className="col-md-4"><label className="form-label">Duración (min)</label>
          <input type="number" className="form-control" min="5" max="180" value={editing.durationMinutes} onChange={e=>setEditing({...editing, durationMinutes:Number(e.target.value)})} />
        </div>
      </div>

      <hr/>
      <h5 className="mb-2">Preguntas (10)</h5>
      <div className="d-grid gap-3">
        {editing.questions.map((q,qi)=>(
          <div key={q.id} className="p-3 border rounded-3">
            <label className="form-label">Enunciado {qi+1}</label>
            <input className="form-control mb-2" value={q.text} onChange={e=>{
              const qs=[...editing.questions]; qs[qi]={...q,text:e.target.value}; setEditing({...editing,questions:qs})
            }} />
            <div className="row g-2">
              {q.options.map((op,oi)=>(
                <div className="col-md-6" key={oi}>
                  <div className="input-group">
                    <span className="input-group-text">{String.fromCharCode(65+oi)}</span>
                    <input className="form-control" value={op} onChange={e=>{
                      const qs=[...editing.questions]; const opts=[...q.options]; opts[oi]=e.target.value; qs[qi]={...q,options:opts}; setEditing({...editing,questions:qs})
                    }}/>
                    <span className="input-group-text">
                      <input className="form-check-input mt-0" type="radio" name={`ans-${qi}`} checked={q.answer===oi} onChange={()=>{
                        const qs=[...editing.questions]; qs[qi]={...q,answer:oi}; setEditing({...editing,questions:qs})
                      }}/>
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="d-flex gap-2 mt-3">
        <button className="btn btn-primary" onClick={save}>Guardar</button>
        <button className="btn btn-outline-dark" onClick={()=>setEditing(null)}>Cancelar</button>
      </div>
    </div>
  )

  return (
    <div className="surface p-3">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4 className="mb-0">Exámenes</h4>
        <button className="btn btn-primary" onClick={startNew}>Nuevo examen</button>
      </div>

      <div className="list-group">
        {list.map(ex=>(
          <div key={ex.id} className="list-group-item d-flex justify-content-between align-items-center">
            <div>
              <div className="fw-semibold">{ex.title}</div>
              <div className="small text-muted">{ex.courseTitle} · {ex.durationMinutes} min</div>
            </div>
            <div className="d-flex gap-2">
              <button className="btn btn-outline-dark btn-sm" onClick={()=>setEditing(ex)}>Editar</button>
              <button className="btn btn-outline-dark btn-sm" onClick={()=>remove(ex.id)}>Eliminar</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default AdminExams
