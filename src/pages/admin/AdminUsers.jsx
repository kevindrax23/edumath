import React, { useEffect, useState } from 'react'
import { onAuthStateChanged } from 'firebase/auth'
import { auth } from '../../lib/firebase.js'

const AdminUsers = () => {
  const [current, setCurrent] = useState(null)

  useEffect(()=>{
    const unsub = onAuthStateChanged(auth, u => setCurrent(u))
    return () => unsub()
  }, [])

  return (
    <div className="surface p-3">
      <h4 className="mb-3">Usuarios (demo)</h4>
      <p className="text-muted">Para administración completa (roles/claims) usar Firebase Admin/Cloud Functions.</p>
      <div className="card">
        <div className="card-body">
          <div className="fw-semibold mb-2">Sesión actual</div>
          {current ? (
            <>
              <div>Email: {current.email}</div>
              <div>UID: {current.uid}</div>
              <div>Nombre: {current.displayName || '(sin nombre)'}</div>
            </>
          ) : <div className="text-muted">No autenticado</div>}
        </div>
      </div>
    </div>
  )
}

export default AdminUsers
