import Todo from "@/models/todo"

export default async function page() {
  await Todo.deleteMany()

  return <h1>Database Deleted</h1>
}
