import { useParams, Link } from 'react-router-dom'
import Loader from '../components/Loader.jsx'
import ErrorMessage from '../components/ErrorMessage.jsx'

const IMAGEN_POR_DEFECTO =
  'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/poke-ball.png'

function PokemonDetail({ pokemons, cargando, error }) {
  const { id } = useParams()

  if (cargando) return <Loader texto="Cargando Pokémon..." />
  if (error) return <ErrorMessage mensaje={error} />

  const pokemon = pokemons.find((p) => p.id === Number(id))

  if (!pokemon) {
    return (
      <section className="detalle">
        <p className="mensaje">No se encontró el Pokémon.</p>
        <Link to="/pokemons" className="boton">
          Volver
        </Link>
      </section>
    )
  }

  return (
    <section className="detalle">
      <img src={pokemon.imagen || IMAGEN_POR_DEFECTO} alt={pokemon.nombre} />
      <h2>{pokemon.nombre}</h2>
      <p>
        <strong>Tipo:</strong> {pokemon.tipo}
      </p>
      <p>
        <strong>Altura:</strong> {pokemon.altura ? `${pokemon.altura / 10} m` : '-'}
      </p>
      <p>
        <strong>Peso:</strong> {pokemon.peso ? `${pokemon.peso / 10} kg` : '-'}
      </p>
      <Link to="/pokemons" className="boton">
        Volver
      </Link>
    </section>
  )
}

export default PokemonDetail
