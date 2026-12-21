import { useState } from 'react'

const FORMULARIO_VACIO = { nombre: '', email: '', mensaje: '' }

function Contact() {
  const [form, setForm] = useState(FORMULARIO_VACIO)
  const [errores, setErrores] = useState({})

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const validar = () => {
    const nuevosErrores = {}
    if (form.nombre.trim() === '') {
      nuevosErrores.nombre = 'El nombre es obligatorio.'
    }
    if (form.email.trim() === '') {
      nuevosErrores.email = 'El correo electrónico es obligatorio.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nuevosErrores.email = 'El correo electrónico no es válido.'
    }
    if (form.mensaje.trim().length < 10) {
      nuevosErrores.mensaje = 'El mensaje debe tener al menos 10 caracteres.'
    }
    return nuevosErrores
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const nuevosErrores = validar()
    setErrores(nuevosErrores)
  }

  return (
    <section>
      <form className="formulario" onSubmit={handleSubmit} noValidate>
        <h2>Contacto</h2>

        <label htmlFor="nombre">Nombre</label>
        <input id="nombre" name="nombre" value={form.nombre} onChange={handleChange} />
        {errores.nombre && <p className="texto-error">{errores.nombre}</p>}

        <label htmlFor="email">Correo electrónico</label>
        <input id="email" name="email" type="email" value={form.email} onChange={handleChange} />
        {errores.email && <p className="texto-error">{errores.email}</p>}

        <label htmlFor="mensaje">Mensaje</label>
        <textarea id="mensaje" name="mensaje" rows="5" value={form.mensaje} onChange={handleChange} />
        {errores.mensaje && <p className="texto-error">{errores.mensaje}</p>}

        <button type="submit" className="boton">
          Enviar
        </button>
      </form>
    </section>
  )
}

export default Contact
