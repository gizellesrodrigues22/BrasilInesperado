import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Login() {
  const [usuario, setUsuario] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  const handleLogin = (e) => {
    e.preventDefault()
    if (usuario === 'admin' && password === '1234') {
      localStorage.setItem('autenticado', 'true')
      navigate('/admin')
    } else {
      alert('Usuario o contraseña incorrectos')
    }
  }

  return (
  <div className="login-page">
    <div className="login-card">
      <h1 className="login-title">Acceso Admin</h1>
      <form onSubmit={handleLogin} className="login-form">
        <input
          className="login-input"
          placeholder="Usuario"
          value={usuario}
          onChange={e => setUsuario(e.target.value)}
        />
        <input
          className="login-input"
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />
        <button type="submit" className="login-btn">Entrar</button>
      </form>
    </div>
  </div>
)
}

export default Login