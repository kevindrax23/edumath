import React, { useEffect, useState } from 'react'

const Notes = () => {
  const [value, setValue] = useState('')

  useEffect(() => {
    const raw = localStorage.getItem('edumath_notes')
    if (raw) setValue(raw)
  }, [])

  useEffect(() => {
    localStorage.setItem('edumath_notes', value)
  }, [value])

  return (
    <div className="surface p-3">
      <div className="d-flex justify-content-between align-items-center mb-2">
        <h4 className="mb-0">Notas</h4>
        <span className="text-muted small">Guardado automático</span>
      </div>
      <textarea
        className="form-control" rows="12"
        value={value} onChange={e => setValue(e.target.value)}
        placeholder="Escribe tus apuntes aquí…"
      />
    </div>
  )
}

export default Notes
