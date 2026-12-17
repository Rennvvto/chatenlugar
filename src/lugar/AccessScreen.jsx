import { useRef, useState } from 'react'
import { login, register } from '../platform-api'
import LugarShell, { Anchor, Icon, SearchBar } from './LugarShell'

const MIN_PASSWORD = 8

// La API pide un nombre al registrar; la pantalla solo pide correo y contrasena, asi que se usa la parte del correo antes de la @.
const nameFromEmail = (email) => {
  const local = email.split('@')[0].trim()
  return (local.length >= 2 ? local : email).slice(0, 80)
}

// Acceso de usuario nuevo o ya inscrito. INGRESAR inicia sesion; los dos botones llevan a los pasos de creacion.
// CREAR USUARIO deriva siempre a crear usuario (lo pidio el CEO): si hay correo y contrasena, registra antes de seguir.
export default function AccessScreen() {
  const emailRef = useRef(null)
  const passwordRef = useRef(null)
  const [busy, setBusy] = useState(null)
  const [status, setStatus] = useState({ text: '', error: false })
  const [invalid, setInvalid] = useState(null)
  const [showPassword, setShowPassword] = useState(false)
  const [shaking, setShaking] = useState(false)

  const fail = (field, text) => {
    setInvalid(field)
    setStatus({ text, error: true })
    setShaking(true)
    ;(field === 'password' ? passwordRef : emailRef).current?.focus()
  }

  const submit = async (creating) => {
    if (busy) return
    const email = emailRef.current
    const password = passwordRef.current
    setInvalid(null)
    setStatus({ text: '', error: false })
    if (creating && !email.value.trim() && !password.value) return window.location.assign('/crear-usuario')
    if (!email.value.trim()) return fail('email', 'Escribe tu correo.')
    if (!email.checkValidity()) return fail('email', 'Revisa el correo: debe verse como nombre@dominio.cl.')
    if (!password.value) return fail('password', 'Escribe tu contraseña.')
    if (creating && password.value.length < MIN_PASSWORD) return fail('password', `La contraseña debe tener al menos ${MIN_PASSWORD} caracteres.`)
    setBusy(creating ? 'crear' : 'ingresar')
    setStatus({ text: creating ? 'Creando tu usuario…' : 'Revisando tus datos…', error: false })
    try {
      if (creating) await register({ name: nameFromEmail(email.value), email: email.value, password: password.value })
      else await login({ email: email.value, password: password.value })
      window.location.assign('/crear-usuario')
    } catch (error) {
      setBusy(null)
      fail('email', error.message)
    }
  }

  const clearField = (field) => {
    if (invalid === field) setInvalid(null)
    if (status.error) setStatus({ text: '', error: false })
  }

  return (
    <LugarShell>
      <Anchor side="center">
        <form
          className={`lg-access ${shaking ? 'is-shaking' : ''}`}
          noValidate
          aria-labelledby="acceso-titulo"
          onSubmit={(event) => { event.preventDefault(); submit(false) }}
          onAnimationEnd={() => setShaking(false)}
        >
          <h1 id="acceso-titulo">ACCESO DE USUARIO</h1>
          <p className="lg-access-hint">Ingresa con tu correo o crea tu usuario nuevo.</p>
          <label className="lg-field">
            <span className="lg-field-label">CORREO</span>
            <span className="lg-input">
              <Icon name="user" />
              <input ref={emailRef} type="email" autoComplete="email" placeholder="nombre@dominio.cl" aria-invalid={invalid === 'email'} aria-describedby="acceso-estado" onInput={() => clearField('email')} />
            </span>
          </label>
          <label className="lg-field">
            <span className="lg-field-label">CONTRASEÑA</span>
            <span className="lg-input">
              <Icon name="lock" />
              <input ref={passwordRef} type={showPassword ? 'text' : 'password'} autoComplete="current-password" placeholder="Mínimo 8 caracteres para crear" aria-invalid={invalid === 'password'} aria-describedby="acceso-estado" onInput={() => clearField('password')} />
              <button className="lg-peek" type="button" aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'} aria-pressed={showPassword} onClick={() => setShowPassword((shown) => !shown)}>
                <Icon name={showPassword ? 'eyeOff' : 'eye'} />
              </button>
            </span>
          </label>
          <div className="lg-access-actions">
            <button className="lg-btn is-primary" type="submit" disabled={Boolean(busy)}>{busy === 'ingresar' ? 'INGRESANDO…' : 'INGRESAR'}</button>
            <button className="lg-btn" type="button" disabled={Boolean(busy)} onClick={() => submit(true)}>{busy === 'crear' ? 'CREANDO…' : 'CREAR USUARIO'}</button>
          </div>
          <p id="acceso-estado" className={`lg-access-status ${status.error ? 'is-error' : ''}`} role="status" aria-live="polite">{status.text}</p>
          <button className="lg-access-forgot" type="button" onClick={() => setStatus({ text: 'La recuperación de contraseña todavía no está disponible.', error: false })}>¿Olvidó su contraseña?</button>
        </form>
        <SearchBar x={281.6} y={81.5} placeholder="CONCEPTO INSTANTE" />
      </Anchor>
    </LugarShell>
  )
}
