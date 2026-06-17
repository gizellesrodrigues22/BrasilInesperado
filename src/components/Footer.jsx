function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">

        {/* Columna 1 — Marca */}
        <div className="footer-brand">
          <h3>Brasil Inesperado</h3>
          <p>Revista digital de viajes y cultura brasileña para el público hispanohablante.</p>
        </div>

        {/* Columna 2 — Regiones */}
        <div className="footer-col">
          <h4>Regiones</h4>
          <ul>
            <li>Norte</li>
            <li>Nordeste</li>
            <li>Centro-Oeste</li>
            <li>Sudeste</li>
            <li>Sul</li>
          </ul>
        </div>

        {/* Columna 3 — Descubre */}
        <div className="footer-col">
          <h4>Descubre</h4>
          <ul>
            <li>Comidas típicas</li>
            <li>Fiestas populares</li>
            <li>Naturaleza</li>
            <li>Cultura</li>
          </ul>
        </div>

        {/* Columna 4 — Proyecto */}
        <div className="footer-col">
          <h4>Proyecto</h4>
          <ul>
            <li>Sobre el proyecto</li>
            <li>Admin</li>
          </ul>
        </div>

      </div>

      {/* Línea inferior */}
      <div className="footer-bottom">
        <p>© 2026 · Brasil Inesperado · Proyecto React creado por <strong>Gizelle SR</strong> para Bootcamp Frontend · Eurofirms</p>
      </div>
    </footer>
  )
}

export default Footer