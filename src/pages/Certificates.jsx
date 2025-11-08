import React, { useState } from 'react'
import CertificateModal from '../components/CertificateModal.jsx'
import { courses } from '../data/courses.js'
import { useAuth } from '../hooks/useAuth.js'

const Certificates = () => {
  const { user } = useAuth()
  const [selected, setSelected] = useState(null)

  return (
    <div className="surface p-3">
      <h4 className="mb-3">Certificados obtenidos</h4>
      <div className="row g-3">
        {courses.map(c => (
          <div key={c.id} className="col-md-4">
            <div className="card p-3">
              <h6>{c.title}</h6>
              <button className="btn btn-primary mt-2" onClick={()=>setSelected(c)}>Ver certificado</button>
            </div>
          </div>
        ))}
      </div>
      {selected && <CertificateModal name={user?.name} course={selected} onClose={()=>setSelected(null)} />}
    </div>
  )
}

export default Certificates