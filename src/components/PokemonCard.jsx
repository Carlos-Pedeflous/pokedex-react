import { Link } from 'react-router-dom'

const IMAGEN_POR_DEFECTO =
  'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/poke-ball.png'

function PokemonCard({ pokemon, onEditar, onEliminar }) {
  return (
    <article className="tarjeta">
      <img src={pokemon.imagen || IMAGEN_POR_DEFECTO} alt={pokemon.nombre} />
      <h3>{pokemon.nombre}</h3>
      <p className="tipo">{pokemon.tipo}</p>
      <div className="tarjeta-botones">
        <Link to={`/pokemons/${pokemon.id}`} className="boton">
          Ver detalle
        </Link>
        <button className="boton boton-secundario" onClick={() => onEditar(pokemon)}>
          Editar
        </button>
        <button className="boton boton-peligro" onClick={() => onEliminar(pokemon.id)}>
          Eliminar
        </button>
      </div>
    </article>
  )
}

export default PokemonCard
