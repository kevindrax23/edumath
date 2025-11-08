import React, { useEffect, useState } from 'react'
import { courses as seed } from '../../data/courses.js'

const key = 'edumath_courses'
const read = () => JSON.parse(localStorage.getItem(key) || 'null') || seed
const write = (data) => localStorage.setItem(key, JSON.stringify(data))

const AdminLessons = () => {
  const [list, setList] = useState([])
  const [editing, setEditing] = useState(null)

  useEffect(()=>{ setList(read()) }, [])

  const startNew = () => setEditing({ id: crypto.randomUUID(), title:'', level:'bachillerato', description:'', lessons: [] })

  const save = () => {
    const exists = list.some(c=>c.id===editing.id)
    const updated = exists ? list.map(c=>c.id===editing.id? editing: c) : [editing, ...list]
    setList(updated); write(updated); setEditing(null)
  }

  const remove = (id) => { const updated = list.filter(c=>c.id!==id); setList(updated); write(updated) }

  if (editing) return (
    <div className="surface p-3">
      <h4>Editar curso</h4>
      <div className="row g-3">
        <div className="col-md-8"><label className="form-label">Título</label><input className="form-control" value={editing.title} onChange={e=>setEditing({...editing,title:e.target.value})}/></div>
        <div className="col-md-4">
          <label className="form-label">Nivel</label>
          <select className="form-select" value={editing.level} onChange={e=>setEditing({...editing,level:e.target.value})}>
            <option value="bachillerato">Bachillerato</option>
            <option value="universidad">Universidad</option>
          </select>
        </div>
        <div className="col-12"><label className="form-label">Descripción</label><textarea className="form-control" rows="3" value={editing.description} onChange={e=>setEditing({...editing,description:e.target.value})}/></div>
      </div>

      <h5 className="mt-3">Lecciones</h5>
      <div className="d-grid gap-2">
        {editing.lessons.map((l, i)=>(
          <div key={l.id} className="input-group">
            <span className="input-group-text">#{i+1}</span>
            <input className="form-control" value={l.title} onChange={e=>{
              const ls=[...editing.lessons]; ls[i]={...l,title:e.target.value}; setEditing({...editing,lessons:ls})
            }}/>
            <button className="btn btn-outline-dark" onClick={()=>{
              const ls=editing.lessons.filter((_,idx)=>idx!==i); setEditing({...editing,lessons:ls})
            }}>Eliminar</button>
          </div>
        ))}
      </div>
      <button className="btn btn-outline-dark mt-2" onClick={()=>{
        const ls=[...editing.lessons, {id:crypto.randomUUID(), title:`Lección ${editing.lessons.length+1}`}]
        setEditing({...editing,lessons:ls})
      }}>Añadir lección</button>

      <div className="d-flex gap-2 mt-3">
        <button className="btn btn-primary" onClick={save}>Guardar</button>
        <button className="btn btn-outline-dark" onClick={()=>setEditing(null)}>Cancelar</button>
      </div>
    </div>
  )

  return (
    <div className="surface p-3">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4 className="mb-0">Cursos</h4>
        <button className="btn btn-primary" onClick={startNew}>Nuevo curso</button>
      </div>

      <div className="list-group">
        {list.map(c=>(
          <div key={c.id} className="list-group-item d-flex justify-content-between align-items-center">
            <div>
              <div className="fw-semibold">{c.title}</div>
              <div className="small text-muted">{c.level} · {c.lessons.length} lecciones</div>
            </div>
            <div className="d-flex gap-2">
              <button className="btn btn-outline-dark btn-sm" onClick={()=>setEditing(c)}>Editar</button>
              <button className="btn btn-outline-dark btn-sm" onClick={()=>remove(c.id)}>Eliminar</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default AdminLessons
