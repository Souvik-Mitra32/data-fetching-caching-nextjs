import Todo from "@/models/todo"
import { getTodosFetch } from "@/api/getTodos"

export default async function page() {
  const todos = await getTodosFetch()
  const promises = todos.map((todo) => Todo.insertOne(todo))

  Promise.all(promises)

  return <h1>Database Populated</h1>
}
