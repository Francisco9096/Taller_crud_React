import { useUsers } from "../hooks/useUsers"

function Users() {

  const { users } = useUsers()

  return (
    <div>
      <h2>Lista de usuarios</h2>

      <ul>
        {users.map(user => (
          <li key={user.id}>
            {user.nombre} - {user.email}
          </li>
        ))}
      </ul>

    </div>
  )
}

export default Users
