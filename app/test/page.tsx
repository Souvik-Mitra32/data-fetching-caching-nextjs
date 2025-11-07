import { getTodos } from "@/utils/todos"

export default async function page() {
  const todos = await getTodos()
  console.log("rendering")

  return <h1>Test route</h1>
}
