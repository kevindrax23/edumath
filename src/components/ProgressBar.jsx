import React from 'react'

const ProgressBar = ({ value = 0 }) => {
  const pct = Math.min(100, Math.max(0, value))
  return (
    <div className="progress" role="progressbar" aria-label="Progreso" aria-valuenow={pct} aria-valuemin="0" aria-valuemax="100">
      <div className="progress-bar" style={{ width: `${pct}%` }}>{pct}%</div>
    </div>
  )
}

export default ProgressBar
