import Loader from '../components/Loader.jsx'
import ErrorMessage from '../components/ErrorMessage.jsx'

function Pokemons({ pokemons, cargando, error }) {
  return (
    <section>
      <h2>Pokémon</h2>

      {cargando && <Loader texto="Cargando Pokémon..." />}
      {error && <ErrorMessage mensaje={error} />}

      <ul>
        {pokemons.map((pokemon) => (
          <li key={pokemon.id}>{pokemon.nombre}</li>
        ))}
      </ul>
    </section>
  )
}

export default Pokemons
