function Users({ users, deleteUser, updateUser }) {
  const handleUpdate = (id) => {
    const newName = prompt("Ingrese el nuevo nombre:")
    const newEmail = prompt("Ingrese el nuevo email:")
    if (!newName || !newEmail) {
      alert("Ambos campos son obligatorios")
      return
    }
    updateUser(id, { nombre: newName, email: newEmail })
  }

  return (
    <div>
      <h2>Lista de usuarios</h2>

      <ul>
        {users.map(user => (
          <li key={user.id}>
            {user.nombre} - {user.email}
            <button onClick={() => deleteUser(user.id)}>Eliminar</button>
            <button onClick={() => handleUpdate(user.id)}>Editar</button>
          </li>
        ))}
      </ul>

    </div>
  )
}

export default Users

