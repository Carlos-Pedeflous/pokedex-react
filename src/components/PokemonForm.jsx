import { useState } from 'react'

const FORMULARIO_VACIO = { nombre: '', tipo: '', imagen: '' }

function PokemonForm({ pokemonInicial, onGuardar, onCancelar }) {
  const [form, setForm] = useState(pokemonInicial || FORMULARIO_VACIO)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (form.nombre.trim() === '' || form.tipo.trim() === '') {
      setError('El nombre y el tipo son obligatorios.')
      return
    }
    setError('')
    onGuardar(form)
    setForm(FORMULARIO_VACIO)
  }

  return (
    <form className="formulario" onSubmit={handleSubmit}>
      <h2>{pokemonInicial ? 'Editar Pokémon' : 'Agregar Pokémon'}</h2>

      <label htmlFor="nombre">Nombre</label>
      <input id="nombre" name="nombre" value={form.nombre} onChange={handleChange} />

      <label htmlFor="tipo">Tipo</label>
      <input id="tipo" name="tipo" value={form.tipo} onChange={handleChange} />

      <label htmlFor="imagen">URL de la imagen (opcional)</label>
      <input id="imagen" name="imagen" value={form.imagen} onChange={handleChange} />

      {error && <p className="texto-error">{error}</p>}

      <div className="formulario-botones">
        <button type="submit" className="boton">
          {pokemonInicial ? 'Guardar cambios' : 'Agregar'}
        </button>
        {pokemonInicial && (
          <button type="button" className="boton boton-secundario" onClick={onCancelar}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  )
}

export default PokemonForm
