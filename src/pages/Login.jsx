import React, { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth.js'
import { auth } from '../lib/firebase.js'
import { sendPasswordResetEmail } from 'firebase/auth'

const siteKey = import.meta.env.VITE_RECAPTCHA_SITE_KEY || ''

const fbErrorMessage = (code, fallback='Ocurrió un error. Intenta de nuevo.') => {
  const map = {
    'auth/invalid-credential':'Credenciales inválidas.',
    'auth/invalid-email':'Correo no válido.',
    'auth/user-disabled':'Tu cuenta está deshabilitada.',
    'auth/user-not-found':'No existe una cuenta con ese correo.',
    'auth/wrong-password':'Contraseña incorrecta.',
    'auth/popup-closed-by-user':'Cerraste la ventana de Google.',
    'auth/cancelled-popup-request':'Se canceló el inicio con Google.'
  }
  return map[code] || fallback
}

const Login = () => {
  const { login, loginWithGoogle } = useAuth()
  const navigate = useNavigate()

  const [email,setEmail] = useState('')
  const [password,setPassword] = useState('')
  const [remember,setRemember] = useState(true)
  const [showPass,setShowPass] = useState(false)
  const [capsOn,setCapsOn] = useState(false)

  const [loading,setLoading] = useState(false)
  const [error,setError] = useState('')
  const [info,setInfo] = useState('')

  const emailError = useMemo(()=> !email ? '' : (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? '' : 'Correo no válido'), [email])
  const passwordError = useMemo(()=> !password ? '' : (password.length>=6 ? '' : 'La contraseña debe tener al menos 6 caracteres'), [password])
  const formValid = useMemo(()=> !emailError && !passwordError && email && password, [emailError,passwordError,email,password])

  useEffect(()=>{ const s=localStorage.getItem('edumath_email'); if(s){ setEmail(s); setRemember(true) } },[])
  const persistEmail = v => remember ? localStorage.setItem('edumath_email', v) : localStorage.removeItem('edumath_email')

  useEffect(()=>{ if(!siteKey || window.grecaptcha) return; const s=document.createElement('script'); s.src=`https://www.google.com/recaptcha/api.js?render=${siteKey}`; s.async=true; document.head.appendChild(s) },[])
  const getToken = async (action) => { if(!siteKey || !window.grecaptcha) return null; try{ await window.grecaptcha.ready(()=>{}); return await window.grecaptcha.execute(siteKey,{action}) }catch{ return null } }

  const onSubmit = async (e)=> {
    e.preventDefault(); setError(''); setInfo('');
    if(!formValid){ setError('Revisa los campos marcados.'); return }
    setLoading(true)
    try{
      await getToken('password_login'); await login(email,password); persistEmail(email); navigate('/dashboard')
    }catch(err){ setError(fbErrorMessage(err?.code,'Credenciales inválidas o usuario no registrado.')) }
    finally{ setLoading(false) }
  }

  const handleGoogle = async ()=> {
    setError(''); setInfo(''); setLoading(true)
    try{ await getToken('google_login'); await loginWithGoogle(); navigate('/dashboard') }
    catch(err){ setError(fbErrorMessage(err?.code,'No se pudo iniciar sesión con Google.')) }
    finally{ setLoading(false) }
  }

  const handleReset = async ()=> {
    setError(''); setInfo('')
    if(!email || emailError){ setError('Escribe un correo válido para recuperación.'); return }
    try{ await getToken('reset_password'); await sendPasswordResetEmail(auth,email); setInfo('Te enviamos un enlace para restablecer la contraseña.') }
    catch(err){ setError(fbErrorMessage(err?.code,'No pudimos enviar el correo de recuperación.')) }
  }

  const onPassKey = e => setCapsOn(e.getModifierState && e.getModifierState('CapsLock'))

  return (
    <div className="container">
      <div className="row align-items-center" style={{minHeight:'calc(100vh - var(--nav-h))'}}>
        <div className="col-lg-6 mb-4 mb-lg-0">
          <h1 className="fw-bold mb-3" style={{letterSpacing:'.2px'}}>Aprende matemáticas con claridad</h1>
          <p className="text-muted">Domina Álgebra, Cálculo y más con rutas guiadas, evaluaciones cronometradas y seguimiento de progreso.</p>
          <div className="chart-box mt-4"><div className="chart-spark"></div></div>
        </div>

        <div className="col-lg-5 ms-auto">
          <div className="surface p-4">
            <h3 className="mb-1">Bienvenido</h3>
            <p className="text-muted mb-4">Accede a tu panel para continuar.</p>

            {error && <div className="alert alert-danger">{error}</div>}
            {info && <div className="alert alert-info">{info}</div>}

            <form onSubmit={onSubmit} className="d-grid gap-3" noValidate>
              <div>
                <label className="form-label" htmlFor="email">Correo</label>
                <input id="email" type="email" className={`form-control ${emailError?'is-invalid':(email?'is-valid':'')}`}
                  value={email} onChange={e=>setEmail(e.target.value)} required autoComplete="email" />
                {emailError && <div className="invalid-feedback">{emailError}</div>}
              </div>

              <div>
                <label className="form-label" htmlFor="password">Contraseña</label>
                <div className="input-group">
                  <input id="password" type={showPass?'text':'password'}
                    className={`form-control ${passwordError?'is-invalid':(password?'is-valid':'')}`}
                    value={password} onChange={e=>setPassword(e.target.value)} onKeyUp={onPassKey} onKeyDown={onPassKey}
                    required autoComplete="current-password" minLength={6} />
                  <button type="button" className="btn btn-outline-dark" onClick={()=>setShowPass(v=>!v)}>
                    <i className={`bi ${showPass?'bi-eye-slash':'bi-eye'}`}></i>
                  </button>
                </div>
                {capsOn && <div className="form-text text-danger">Bloq Mayús activado</div>}
                {passwordError && <div className="invalid-feedback d-block">{passwordError}</div>}
              </div>

              <div className="d-flex justify-content-between align-items-center">
                <div className="form-check">
                  <input id="remember" className="form-check-input" type="checkbox" checked={remember} onChange={e=>setRemember(e.target.checked)} />
                  <label className="form-check-label" htmlFor="remember">Recordarme</label>
                </div>
                <button type="button" className="btn btn-link p-0 text-decoration-none" onClick={handleReset}>¿Olvidaste tu contraseña?</button>
              </div>

              <button className="btn btn-primary w-100" type="submit" disabled={loading || !formValid}>
                {loading ? <><span className="spinner-border spinner-border-sm me-2"></span>Entrando…</> : 'Entrar'}
              </button>

              <div className="text-center text-muted">o</div>

              <button type="button" className="btn btn-outline-dark w-100 d-flex align-items-center justify-content-center gap-2"
                onClick={handleGoogle} disabled={loading}>
                <i className="bi bi-google"></i> <span>{loading ? 'Conectando…' : 'Entrar con Google'}</span>
              </button>
            </form>

            <p className="mt-3 text-muted mb-0">¿No tienes cuenta? <Link to="/register">Crear cuenta</Link></p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login
