"use client"

import { revalPath } from "@/utils/actions"
import { FormEvent } from "react"

export default function page() {
  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()

    const form = e.currentTarget
    const formData = new FormData(form)

    const path = formData.get("path") as string

    await revalPath(path)
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="path">Revalidate Path</label>
      <select name="path" id="path">
        <option value="/">"/"</option>
        <option value="/test">"/test"</option>
      </select>
      <button type="submit">Revalidate</button>
    </form>
  )
}
