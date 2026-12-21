import { useState } from 'react'
import PokemonCard from '../components/PokemonCard.jsx'
import PokemonForm from '../components/PokemonForm.jsx'
import Loader from '../components/Loader.jsx'
import ErrorMessage from '../components/ErrorMessage.jsx'

function Pokemons({ pokemons, cargando, error, onAgregar, onEditar, onEliminar }) {
  const [pokemonEditando, setPokemonEditando] = useState(null)

  const handleGuardar = (pokemon) => {
    if (pokemonEditando) {
      onEditar(pokemon)
      setPokemonEditando(null)
    } else {
      onAgregar(pokemon)
    }
  }

  const handleEditar = (pokemon) => {
    setPokemonEditando(pokemon)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleEliminar = (id) => {
    if (window.confirm('¿Seguro que querés eliminar este Pokémon?')) {
      onEliminar(id)
      if (pokemonEditando && pokemonEditando.id === id) {
        setPokemonEditando(null)
      }
    }
  }

  return (
    <section>
      <h2>Pokémon</h2>

      <PokemonForm
        key={pokemonEditando ? pokemonEditando.id : 'nuevo'}
        pokemonInicial={pokemonEditando}
        onGuardar={handleGuardar}
        onCancelar={() => setPokemonEditando(null)}
      />

      {cargando && <Loader texto="Cargando Pokémon..." />}
      {error && <ErrorMessage mensaje={error} />}

      {!cargando && !error && pokemons.length === 0 && (
        <p className="mensaje">No hay Pokémon para mostrar.</p>
      )}

      <div className="grilla">
        {pokemons.map((pokemon) => (
          <PokemonCard
            key={pokemon.id}
            pokemon={pokemon}
            onEditar={handleEditar}
            onEliminar={handleEliminar}
          />
        ))}
      </div>
    </section>
  )
}

export default Pokemons
