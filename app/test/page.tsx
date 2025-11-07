import { getTodos, getUsers } from "@/utils/todos"

export default async function page() {
  const todos = await getTodos()
  const users = await getUsers()

  return (
    <>
      <h1>Test Route</h1>
      <h1>Todos Count: {todos.length}</h1>
      <h1>Users Count: {users.length}</h1>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>{todo.title}</li>
        ))}
      </ul>
    </>
  )
}
