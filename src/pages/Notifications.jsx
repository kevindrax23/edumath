import React, { useEffect, useState } from 'react'

const key = 'edumath_notifications'

const seed = [
  { id: 'n1', text: 'Tienes una nueva evaluación en Álgebra.', ts: Date.now(), read: false },
  { id: 'n2', text: 'Tu racha de estudio aumentó a 5 días.', ts: Date.now(), read: false },
  { id: 'n3', text: 'Nueva discusión en Cálculo I.', ts: Date.now(), read: false },
]

const Notifications = () => {
  const [items, setItems] = useState([])

  useEffect(() => {
    const raw = localStorage.getItem(key)
    setItems(raw ? JSON.parse(raw) : seed)
  }, [])
  useEffect(() => { localStorage.setItem(key, JSON.stringify(items)) }, [items])

  const markAll = () => setItems(prev => prev.map(n => ({ ...n, read: true })))
  const toggle = (id) => setItems(prev => prev.map(n => n.id===id ? ({ ...n, read: !n.read }) : n))

  return (
    <div className="surface p-3">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4 className="mb-0">Notificaciones</h4>
        <button className="btn btn-outline-dark btn-sm" onClick={markAll}>
          <i className="bi bi-check2-all me-1"></i> Marcar todas como leídas
        </button>
      </div>

      <div className="d-grid gap-2">
        {items.map(n => (
          <div key={n.id}
            className={`p-3 border rounded-3 d-flex justify-content-between align-items-center ${n.read ? 'bg-white' : 'bg-light'}`}>
            <div>{n.text}</div>
            <div className="d-flex align-items-center gap-3">
              <small className="text-muted"><i className="bi bi-clock me-1"></i>{new Date(n.ts).toLocaleTimeString()}</small>
              <button className="btn btn-outline-dark btn-sm" onClick={() => toggle(n.id)}>
                {n.read ? 'Marcar no leído' : 'Marcar leído'}
              </button>
            </div>
          </div>
        ))}
        {!items.length && <div className="text-muted">Sin notificaciones.</div>}
      </div>
    </div>
  )
}

export default Notifications
