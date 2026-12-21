import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <section className="inicio">
      <h2>Página no encontrada</h2>
      <Link to="/" className="boton">
        Volver al inicio
      </Link>
    </section>
  )
}

export default NotFound
