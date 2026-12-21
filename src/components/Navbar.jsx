import { NavLink } from 'react-router-dom'

function Navbar() {
  return (
    <header className="navbar">
      <h1 className="navbar-logo">Pokédex</h1>
      <nav className="navbar-links">
        <NavLink to="/">Inicio</NavLink>
        <NavLink to="/pokemons">Pokémon</NavLink>
        <NavLink to="/contacto">Contacto</NavLink>
      </nav>
    </header>
  )
}

export default Navbar
