export type Todo = {
  userId: number
  id: number
  title: string
  completed: boolean
}

export async function getTodosFetch() {
  const res = await fetch("https://jsonplaceholder.typicode.com/todos")
  return res.json() as Promise<Todo[]>
}
