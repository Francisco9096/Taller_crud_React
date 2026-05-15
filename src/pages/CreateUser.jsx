import { useState } from "react"
import { useUsers } from "../hooks/useUsers"

export default function CreateUser() {
  const { addUser } = useUsers()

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
``