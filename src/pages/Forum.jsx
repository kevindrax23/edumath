import React, { useState } from 'react'

const Forum = () => {
  const [threads, setThreads] = useState([])
  const [text, setText] = useState('')

  const post = (e) => {
    e.preventDefault()
    if (!text.trim()) return
    setThreads(prev => [{ id: crypto.randomUUID(), text, likes: 0, replies: [] }, ...prev])
    setText('')
  }

  const like = (id) => setThreads(prev => prev.map(t => t.id===id ? {...t, likes:t.likes+1}:t))

  const reply = (id, msg) => setThreads(prev => prev.map(t => t.id===id ? {...t, replies:[...t.replies,{id:crypto.randomUUID(),text:msg}]}:t))

  return (
    <div className="surface p-3">
      <h4 className="mb-3">Foro de estudiantes</h4>
      <form onSubmit={post} className="d-flex gap-2 mb-3">
        <input className="form-control" placeholder="Publica una duda o tema" value={text} onChange={e=>setText(e.target.value)} />
        <button className="btn btn-primary">Publicar</button>
      </form>

      {threads.map(t => (
        <div key={t.id} className="p-3 border rounded mb-3">
          <div className="d-flex justify-content-between align-items-center">
            <div>{t.text}</div>
            <button className="btn btn-outline-dark btn-sm" onClick={()=>like(t.id)}><i className="bi bi-hand-thumbs-up"></i> {t.likes}</button>
          </div>
          <div className="mt-2 small text-muted">Respuestas:</div>
          <ul>
            {t.replies.map(r=><li key={r.id}>{r.text}</li>)}
          </ul>
          <ReplyBox onSend={(msg)=>reply(t.id,msg)} />
        </div>
      ))}
    </div>
  )
}

const ReplyBox = ({ onSend }) => {
  const [msg, setMsg] = useState('')
  return (
    <form className="d-flex gap-2 mt-2" onSubmit={(e)=>{e.preventDefault(); if(!msg.trim())return; onSend(msg); setMsg('')}}>
      <input className="form-control" placeholder="Responder..." value={msg} onChange={e=>setMsg(e.target.value)} />
      <button className="btn btn-outline-dark btn-sm">Enviar</button>
    </form>
  )
}

export default Forum