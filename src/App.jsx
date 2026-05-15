import { useState } from "react"
import { BrowserRouter, Routes, Route, Link } from "react-router-dom"
import Home from "./pages/Home"
import Users from "./pages/Users"
import CreateUser from "./pages/CreateUser"

function App() {

  const [users, setUsers] = useState([
    { id: 1, nombre: "Juan", email: "juan@mail.com" },
    { id: 2, nombre: "Ana", email: "ana@mail.com" },
    { id: 3, nombre: "Luis", email: "luis@mail.com" },
    { id: 4, nombre: "Maria", email: "maria@mail.com" },
  ])

  const deleteUser = (id) => {
    setUsers(prevUsers => prevUsers.filter(user => user.id !== id))
  } 

  const updateUser = (id, updatedData) => {
    setUsers(prevUsers => prevUsers.map(user => 
      user.id === id ? { ...user, ...updatedData } : user
    ))
  } 


  const addUser = (user) => {
    const newUser = {
      ...user,
      id: Date.now()
    }

    setUsers(prevUsers => [...prevUsers, newUser])
  }

  return (
    <BrowserRouter>

      <nav>
        <Link to="/">Inicio</Link> |{" "}
        <Link to="/usuarios">Usuarios</Link> |{" "}
        <Link to="/crear">Crear Usuario</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/usuarios"
          element={<Users users={users} deleteUser={deleteUser} updateUser={updateUser} />}
        />
        <Route
          path="/crear"
          element={<CreateUser addUser={addUser} />}
        />
      </Routes>

    </BrowserRouter>
  )
}

export default App
