import { getTodosFetch } from "@/api/getTodos"

export default async function page() {
  const todos = await getTodosFetch()

  return (
    <>
      <h1>Todos from fetch</h1>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>{todo.title}</li>
        ))}
      </ul>
    </>
  )
}
