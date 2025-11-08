import React from 'react'

const StatCard = ({ icon = 'bi-graph-up', label, value, hint }) => {
  return (
    <div className="card">
      <div className="card-body d-flex align-items-center gap-3">
        <div className="rounded-3 p-3 bg-light border">
          <i className={`bi ${icon}`}></i>
        </div>
        <div>
          <div className="text-muted small">{label}</div>
          <div className="h4 mb-0">{value}</div>
          {hint && <div className="small text-muted">{hint}</div>}
        </div>
      </div>
    </div>
  )
}

export default StatCard