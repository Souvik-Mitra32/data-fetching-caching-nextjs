"use client"

import { revalTag } from "@/utils/actions"
import { FormEvent } from "react"

export default function page() {
  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()

    const form = e.currentTarget
    const formData = new FormData(form)

    const tag = formData.get("tag") as string

    await revalTag(tag)
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="tag">Revalidate Tag</label>
      <select name="tag" id="tag">
        <option value="Todos">Todos</option>
        <option value="Users">Users</option>
        <option value="random_number">Random Number</option>
      </select>
      <button type="submit">Revalidate</button>
    </form>
  )
}
