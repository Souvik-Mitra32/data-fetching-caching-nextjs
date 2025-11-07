"use server"

import { revalidatePath, revalidateTag } from "next/cache"

export async function revalPath(path: string) {
  revalidatePath(path)
}

export async function revalTag(tag: string) {
  revalidateTag(tag, "max")
}
