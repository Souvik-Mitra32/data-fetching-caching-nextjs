import { connectDB } from "@/lib/mongodb"
import Todo from "@/models/todo"

export async function getTodosDatabase() {
  await connectDB()
  const todos = await Todo.find().lean()
  return todos as any[]
}
