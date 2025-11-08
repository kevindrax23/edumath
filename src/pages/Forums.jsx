import React, { useEffect, useState } from 'react'

const key = 'edumath_forums'

const Forums = () => {
  const [threads, setThreads] = useState([])
  const [title, setTitle] = useState('')
  const [text, setText] = useState('')
  const [replyText, setReplyText] = useState({}) // {threadId: text}

  useEffect(() => {
    const raw = localStorage.getItem(key)
    if (raw) setThreads(JSON.parse(raw))
  }, [])
  useEffect(() => { localStorage.setItem(key, JSON.stringify(threads)) }, [threads])

  const postThread = (e) => {
    e.preventDefault()
    if (!title.trim() || !text.trim()) return
    const th = { id: crypto.randomUUID(), title, text, ts: Date.now(), replies: [] }
    setThreads([th, ...threads])
    setTitle(''); setText('')
  }

  const postReply = (threadId) => {
    const body = (replyText[threadId] || '').trim()
    if (!body) return
    const r = { id: crypto.randomUUID(), text: body, ts: Date.now() }
    setThreads(prev => prev.map(t => t.id === threadId ? { ...t, replies: [r, ...t.replies] } : t))
    setReplyText(prev => ({ ...prev, [threadId]: '' }))
  }

  return (
    <div className="d-grid gap-3">
      <div className="surface p-3">
        <h4 className="mb-3">Nuevo hilo</h4>
        <form className="row g-2" onSubmit={postThread}>
          <div className="col-md-4">
            <input className="form-control" placeholder="Título del hilo"
              value={title} onChange={e => setTitle(e.target.value)} />
          </div>
          <div className="col-md-6">
            <input className="form-control" placeholder="Pregunta o tema"
              value={text} onChange={e => setText(e.target.value)} />
          </div>
          <div className="col-md-2 d-grid">
            <button className="btn btn-primary" type="submit">Publicar</button>
          </div>
        </form>
      </div>

      <div className="d-grid gap-2">
        {threads.map(t => (
          <div key={t.id} className="surface p-3">
            <div className="d-flex justify-content-between">
              <h5 className="mb-1">{t.title}</h5>
              <small className="text-muted"><i className="bi bi-clock me-1"></i>{new Date(t.ts).toLocaleString()}</small>
            </div>
            <p className="mb-2">{t.text}</p>

            {/* Responder */}
            <div className="input-group mb-2">
              <input className="form-control" placeholder="Escribe una respuesta…"
                value={replyText[t.id] || ''} onChange={e => setReplyText(prev => ({ ...prev, [t.id]: e.target.value }))} />
              <button className="btn btn-outline-dark" onClick={() => postReply(t.id)}>Responder</button>
            </div>

            {/* Respuestas */}
            <div className="d-grid gap-2">
              {t.replies.map(r => (
                <div key={r.id} className="p-2 border rounded-3 bg-white">
                  <div>{r.text}</div>
                  <div className="small text-muted mt-1"><i className="bi bi-clock me-1"></i>{new Date(r.ts).toLocaleString()}</div>
                </div>
              ))}
              {!t.replies.length && <div className="text-muted">Sé el primero en responder.</div>}
            </div>
          </div>
        ))}
        {!threads.length && <div className="text-muted">No hay hilos aún. ¡Crea el primero!</div>}
      </div>
    </div>
  )
}

export default Forums
