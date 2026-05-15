import { useState } from "react"

export function useUsers() {

  const [users, setUsers] = useState([
    { id: 1, nombre: "Juan", email: "juan@mail.com" },
    { id: 2, nombre: "Ana", email: "ana@mail.com" },
    { id: 3, nombre: "Luis", email: "luis@mail.com"},
    { id: 4, nombre: "Maria", email: "maria@mail.com"},
  ])

  const addUser = (user) => {
    setUsers([...users, { ...user, id: Date.now() }])
  }

  return {
    users,
    addUser
  }
}