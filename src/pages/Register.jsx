import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth.js'

const Register = () => {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const onSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (password !== confirm) {
      setError('Las contraseñas no coinciden')
      return
    }
    try {
      setLoading(true)
      await register(email, password, name)
      navigate('/dashboard')
    } catch (err) {
      setError(err.message || 'Error al registrarse')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="row justify-content-center">
      <div className="col-md-6">
        <div className="card shadow-sm rounded-4 border-0">
          <div className="card-body p-4">
            <h4 className="mb-3">Crear cuenta</h4>
            {error && <div className="alert alert-danger">{error}</div>}

            <form onSubmit={onSubmit} className="d-grid gap-3">
              <div>
                <label className="form-label">Nombre</label>
                <input className="form-control" value={name} onChange={e => setName(e.target.value)} required />
              </div>
              <div>
                <label className="form-label">Correo</label>
                <input type="email" className="form-control" value={email} onChange={e => setEmail(e.target.value)} required />
              </div>
              <div>
                <label className="form-label">Contraseña</label>
                <input type="password" className="form-control" value={password} onChange={e => setPassword(e.target.value)} required />
              </div>
              <div>
                <label className="form-label">Confirmar contraseña</label>
                <input type="password" className="form-control" value={confirm} onChange={e => setConfirm(e.target.value)} required />
              </div>
              <button className="btn btn-primary" type="submit" disabled={loading}>
                {loading ? 'Creando…' : 'Crear cuenta'}
              </button>
            </form>

            <p className="mt-3 mb-0 text-muted">
              ¿Ya tienes cuenta? <Link to="/login">Entrar</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Register
