import { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Home from './pages/Home.jsx'
import Pokemons from './pages/Pokemons.jsx'
import PokemonDetail from './pages/PokemonDetail.jsx'
import Contact from './pages/Contact.jsx'
import NotFound from './pages/NotFound.jsx'

function App() {
  const [pokemons, setPokemons] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)

  // READ: obtenemos los Pokémon de la API al iniciar la aplicación
  useEffect(() => {
    const obtenerPokemons = async () => {
      try {
        const respuesta = await fetch('https://pokeapi.co/api/v2/pokemon?limit=20')
        if (!respuesta.ok) {
          throw new Error('No se pudo obtener la lista de Pokémon.')
        }
        const datos = await respuesta.json()

        const detalles = await Promise.all(
          datos.results.map(async (pokemon) => {
            const res = await fetch(pokemon.url)
            if (!res.ok) {
              throw new Error('No se pudo obtener el detalle de un Pokémon.')
            }
            return res.json()
          })
        )

        const lista = detalles.map((pokemon) => ({
          id: pokemon.id,
          nombre: pokemon.name,
          tipo: pokemon.types[0].type.name,
          imagen: pokemon.sprites.other['official-artwork'].front_default,
          altura: pokemon.height,
          peso: pokemon.weight,
        }))

        setPokemons(lista)
      } catch (err) {
        setError(err.message)
      } finally {
        setCargando(false)
      }
    }

    obtenerPokemons()
  }, [])

  // CREATE: la PokéAPI no permite guardar cambios, así que se manejan con el estado de React
  const agregarPokemon = (nuevoPokemon) => {
    setPokemons([...pokemons, { ...nuevoPokemon, id: Date.now() }])
  }

  // UPDATE
  const editarPokemon = (pokemonEditado) => {
    setPokemons(pokemons.map((p) => (p.id === pokemonEditado.id ? pokemonEditado : p)))
  }

  // DELETE
  const eliminarPokemon = (id) => {
    setPokemons(pokemons.filter((p) => p.id !== id))
  }

  return (
    <>
      <Navbar />
      <main className="contenedor">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/pokemons"
            element={
              <Pokemons
                pokemons={pokemons}
                cargando={cargando}
                error={error}
                onAgregar={agregarPokemon}
                onEditar={editarPokemon}
                onEliminar={eliminarPokemon}
              />
            }
          />
          <Route
            path="/pokemons/:id"
            element={<PokemonDetail pokemons={pokemons} cargando={cargando} error={error} />}
          />
          <Route path="/contacto" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </>
  )
}

export default App
