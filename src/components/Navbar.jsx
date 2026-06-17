import { NavLink } from 'react-router-dom'
import { useState } from 'react'

function Navbar() {
  const [regionAbierta, setRegionAbierta] = useState(null)

  const regiones = ["Norte", "Nordeste", "Centro-Oeste", "Sudeste", "Sul"]

  function toggleRegion(nombre) {
    setRegionAbierta(regionAbierta === nombre ? null : nombre)
  }

  return (
    <header>
      <nav>
        <NavLink to="/" className="nav-logo">✦ Brasil Inesperado ✦</NavLink>

        <div className="nav-links">
          <NavLink to="/" end>Inicio</NavLink>
          <NavLink to="/posts">Regiones</NavLink>
          <NavLink to="/admin">Admin</NavLink>
        </div>
      </nav>
    </header>
  )
}

export default Navbar