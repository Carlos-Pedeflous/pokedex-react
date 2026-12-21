import { useState } from 'react'

// Reemplazar por la Access Key que te envía Web3Forms por correo
const ACCESS_KEY = 'ea64f2f0-0168-455a-ac9e-4266c78d6c3c'

const FORMULARIO_VACIO = { nombre: '', email: '', mensaje: '' }

function Contact() {
  const [form, setForm] = useState(FORMULARIO_VACIO)
  const [errores, setErrores] = useState({})
  const [enviando, setEnviando] = useState(false)
  const [enviado, setEnviado] = useState(false)
  const [errorEnvio, setErrorEnvio] = useState('')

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

  const handleSubmit = async (e) => {
    e.preventDefault()
    setEnviado(false)
    setErrorEnvio('')

    const nuevosErrores = validar()
    setErrores(nuevosErrores)
    if (Object.keys(nuevosErrores).length > 0) return

    setEnviando(true)
    try {
      const respuesta = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          name: form.nombre,
          email: form.email,
          message: form.mensaje,
        }),
      })
      const resultado = await respuesta.json()

      if (resultado.success) {
        setEnviado(true)
        setForm(FORMULARIO_VACIO)
      } else {
        setErrorEnvio('No se pudo enviar el mensaje. Intentá de nuevo.')
      }
    } catch {
      setErrorEnvio('Ocurrió un error de conexión. Intentá de nuevo.')
    } finally {
      setEnviando(false)
    }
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

        <button type="submit" className="boton" disabled={enviando}>
          {enviando ? 'Enviando...' : 'Enviar'}
        </button>

        {enviado && <p className="texto-exito">¡Mensaje enviado correctamente!</p>}
        {errorEnvio && <p className="texto-error">{errorEnvio}</p>}
      </form>
    </section>
  )
}

export default Contact
