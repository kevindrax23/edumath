import React, { useEffect, useState } from 'react'
import { updateProfile } from 'firebase/auth'
import { useAuth } from '../hooks/useAuth.js'
import { auth } from '../lib/firebase.js'

const prefKey = 'edumath_prefs'

const Settings = () => {
  const { user } = useAuth()
  const [displayName, setDisplayName] = useState(user?.name || '')
  const [prefs, setPrefs] = useState({ emailReminders: false, sound: true })

  useEffect(() => {
    const raw = localStorage.getItem(prefKey)
    if (raw) setPrefs(JSON.parse(raw))
  }, [])
  useEffect(() => { localStorage.setItem(prefKey, JSON.stringify(prefs)) }, [prefs])

  const saveName = async () => {
    try {
      await updateProfile(auth.currentUser, { displayName })
      alert('Nombre actualizado.')
    } catch {
      alert('No se pudo actualizar el nombre.')
    }
  }

  return (
    <div className="surface p-3">
      <h4 className="mb-3">Ajustes</h4>

      <div className="row g-3">
        <div className="col-md-6">
          <div className="card">
            <div className="card-body">
              <h5>Cuenta</h5>
              <div className="text-muted small">Email</div>
              <div className="mb-2">{user?.email}</div>

              <div className="mb-2">
                <label className="form-label">Nombre</label>
                <div className="input-group">
                  <input className="form-control" value={displayName} onChange={e => setDisplayName(e.target.value)} />
                  <button className="btn btn-outline-dark" onClick={saveName}>Guardar</button>
                </div>
              </div>

              <div className="text-muted small">UID</div>
              <div className="mb-0">{user?.uid}</div>
            </div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card">
            <div className="card-body">
              <h5>Preferencias</h5>
              <div className="form-check form-switch">
                <input className="form-check-input" type="checkbox" id="pref1"
                  checked={prefs.emailReminders}
                  onChange={e => setPrefs(p => ({ ...p, emailReminders: e.target.checked }))} />
                <label className="form-check-label" htmlFor="pref1">Recordatorios por email</label>
              </div>
              <div className="form-check form-switch">
                <input className="form-check-input" type="checkbox" id="pref2"
                  checked={prefs.sound}
                  onChange={e => setPrefs(p => ({ ...p, sound: e.target.checked }))} />
                <label className="form-check-label" htmlFor="pref2">Sonido de notificaciones</label>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Settings
