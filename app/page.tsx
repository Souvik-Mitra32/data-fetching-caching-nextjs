import { getTodos } from "@/utils/todos"
import Link from "next/link"

export default async function Home() {
  const todos = await getTodos()
  console.log("rendering home")

  return (
    <>
      <h1>Home Page</h1>
      <Link href="/test">Test</Link>
    </>
  )
}
