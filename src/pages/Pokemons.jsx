import PokemonCard from '../components/PokemonCard.jsx'
import Loader from '../components/Loader.jsx'
import ErrorMessage from '../components/ErrorMessage.jsx'

function Pokemons({ pokemons, cargando, error }) {
  return (
    <section>
      <h2>Pokémon</h2>

      {cargando && <Loader texto="Cargando Pokémon..." />}
      {error && <ErrorMessage mensaje={error} />}

      {!cargando && !error && pokemons.length === 0 && (
        <p className="mensaje">No hay Pokémon para mostrar.</p>
      )}

      <div className="grilla">
        {pokemons.map((pokemon) => (
          <PokemonCard key={pokemon.id} pokemon={pokemon} />
        ))}
      </div>
    </section>
  )
}

export default Pokemons
