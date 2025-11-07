import { unstable_cache } from "next/cache"

export type Todo = {
  userId: number
  id: number
  title: string
  completed: boolean
}

export type User = {
  id: number
  name: string
}

export const getTodos = unstable_cache(
  async () => {
    console.log("GET /todos")
    const res = await fetch("https://jsonplaceholder.typicode.com/todos")
    return res.json() as Promise<Todo[]>
  },
  ["Todos"],
  { tags: ["Todos"] }
)

export const getUsers = unstable_cache(
  async () => {
    console.log("GET /users")
    const res = await fetch("https://jsonplaceholder.typicode.com/users")
    return res.json() as Promise<User[]>
  },
  ["Users"],
  { tags: ["Users"] }
)
