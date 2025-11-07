import { getTodos } from "@/utils/todos"
import Link from "next/link"

export default async function page() {
  const todos = await getTodos()
  console.log("rendering test")

  return (
    <>
      <h1>Test Page</h1>
      <Link href="/">Home</Link>
    </>
  )
}
