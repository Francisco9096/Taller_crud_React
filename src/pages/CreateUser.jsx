import { useState } from "react"

function CreateUser({ addUser }) {
  const [form, setForm] = useState({
    nombre: "",
    email: ""
  })
    const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }
    const handleSubmit = (e) => {
    e.preventDefault()
    addUser(form)
  }
    return (
    <div>
      <h2>Crear usuario</h2>
      <form onSubmit={handleSubmit}>
        <input
          name="nombre"
          placeholder="Nombre"
          onChange={handleChange}
          value={form.nombre}
        />
        <input
          name="email"
          placeholder="Email"
          onChange={handleChange}
          value={form.email}
        />
        <button>Guardar</button>
      </form>
    </div>
  )
}

export default CreateUser