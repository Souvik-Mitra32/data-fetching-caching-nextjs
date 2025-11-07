import { cache } from "react"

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

export const getTodos = cache(async () => {
  console.log("GET /todos")
  const res = await fetch("https://jsonplaceholder.typicode.com/todos")
  return res.json() as Promise<Todo[]>
})

export const getUsers = cache(async () => {
  console.log("GET /users")
  const res = await fetch("https://jsonplaceholder.typicode.com/users")
  return res.json() as Promise<User[]>
})
