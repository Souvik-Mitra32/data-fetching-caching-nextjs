"use client"

import { getTodosFetch, Todo } from "@/api/getTodos"
import { useEffect, useState } from "react"

export default function page() {
  const [todos, setTodos] = useState<Todo[]>([])

  useEffect(() => {
    getTodosFetch().then(setTodos)
  }, [])

  return (
    <>
      <h1>Todos from Client</h1>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>{todo.title}</li>
        ))}
      </ul>
    </>
  )
}
