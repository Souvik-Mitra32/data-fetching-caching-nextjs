import { cacheLife, cacheTag } from "next/cache"
import { Suspense } from "react"

async function getRandomNumber() {
  "use cache"

  // cacheTag("random_number")
  cacheLife("custom")

  await new Promise((resolve) => setTimeout(resolve, 1500))
  return Math.random()
}

export default function Home() {
  return (
    <h1>
      Random Number -{" "}
      <Suspense fallback="Loading...">
        <Number />
      </Suspense>
    </h1>
  )
}

async function Number() {
  const number = await getRandomNumber()

  return <span>{number}</span>
}
