import React, { useEffect, useState } from 'react'

const ProgressTracker = ({ courseId }) => {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const raw = localStorage.getItem(`progress_${courseId}`)
    if (raw) setProgress(Number(raw))
  }, [courseId])

  const update = (val) => {
    setProgress(val)
    localStorage.setItem(`progress_${courseId}`, val)
  }

  return (
    <div className="d-flex align-items-center gap-3">
      <div className="flex-fill progress" style={{height:'10px'}}>
        <div className="progress-bar" style={{width:`${progress}%`}}></div>
      </div>
      <input type="range" min="0" max="100" value={progress} onChange={e => update(e.target.value)} />
    </div>
  )
}

export default ProgressTracker