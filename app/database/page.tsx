import { getTodosDatabase } from "@/utils/getTodos"

export default async function page() {
  const todos = await getTodosDatabase()

  return (
    <>
      <h1>Todos from database</h1>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>{todo.title}</li>
        ))}
      </ul>
    </>
  )
}
