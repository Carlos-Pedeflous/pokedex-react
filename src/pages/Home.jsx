import { Link } from 'react-router-dom'

function Home() {
  return (
    <section className="inicio">
      <h2>Bienvenido a la Pokédex</h2>
      <p>
        En esta aplicación podés ver Pokémon obtenidos desde la PokéAPI, agregar nuevos,
        editarlos y eliminarlos.
      </p>
      <Link to="/pokemons" className="boton">
        Ver Pokémon
      </Link>
    </section>
  )
}

export default Home
