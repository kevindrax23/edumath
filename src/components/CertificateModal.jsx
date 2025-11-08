import React from 'react'
import jsPDF from 'jspdf'

const CertificateModal = ({ name, course, onClose }) => {
  const download = () => {
    const pdf = new jsPDF()
    pdf.setFontSize(20)
    pdf.text('Certificado de Finalización', 40, 40)
    pdf.setFontSize(14)
    pdf.text(`Otorgado a ${name}`, 40, 60)
    pdf.text(`Por completar el curso: ${course.title}`, 40, 80)
    pdf.text('EduMath — Aprender con claridad', 40, 100)
    pdf.save(`Certificado_${course.title}.pdf`)
  }

  return (
    <div className="modal fade show d-block" tabIndex="-1" role="dialog">
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">Certificado disponible</h5>
            <button className="btn-close" onClick={onClose}></button>
          </div>
          <div className="modal-body">
            <p>¡Felicidades por completar <strong>{course.title}</strong>!</p>
            <button className="btn btn-primary" onClick={download}>Descargar PDF</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CertificateModal