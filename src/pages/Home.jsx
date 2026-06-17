import { useNavigate } from 'react-router-dom'

function Home() {
  const navigate = useNavigate()

  const regiones = [
    { nombre: 'Norte', emoji: '🌿', descripcion: 'Amazonia y selva tropical', color: '#1E5E3A' },
    { nombre: 'Nordeste', emoji: '🌊', descripcion: 'Playas, cultura y forró', color: '#E9C46A' },
    { nombre: 'Centro-Oeste', emoji: '🐆', descripcion: 'Pantanal y cerrado', color: '#0F3D2E' },
    { nombre: 'Sudeste', emoji: '🏙️', descripcion: 'Rio, São Paulo e historia', color: '#1A1A1A' },
    { nombre: 'Sul', emoji: '🍷', descripcion: 'Cultura europea y naturaleza', color: '#2C5F8A' },
  ]

  return (
    <div className="home">

      {/* HERO */}
      <div className="hero">
        <div className="hero-content">
          <h1>Descubre el Brasil<br />que no conocías</h1>
          <p>Cultura, gastronomía, naturaleza y tradiciones<br />más allá de los estereotipos</p>
          <button className="hero-btn" onClick={() => navigate('/posts')}>
            Explorar regiones →
          </button>
        </div>
      </div>

      {/* REGIONES */}
      <div className="home-regiones">
        <h2 className="home-subtitle">Las 5 regiones de Brasil</h2>
        <div className="regiones-grid">
          {regiones.map(region => (
            <div
              key={region.nombre}
              className="region-card"
              style={{ backgroundColor: region.color }}
              onClick={() => navigate(`/posts?categoria=${region.nombre}`)}
            >
              <span className="region-emoji">{region.emoji}</span>
              <h3>{region.nombre}</h3>
              <p>{region.descripcion}</p>
            </div>
          ))}
        </div>
      </div>

    </div>
  )
}

export default Home