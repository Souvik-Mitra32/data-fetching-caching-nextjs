import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Data Fetching & Caching",
  description: "Testing data fetching and caching in Nextjs app router",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>
        <div style={{ display: "flex", gap: "1rem" }}>
          <Link href="/fetch">Fetch</Link>
          <Link href="/database">Database</Link>
          <Link href="/client">Client</Link>
          <Link href="/delete-database">Delete DB</Link>
          <Link href="/populate-database">Populate DB</Link>
        </div>
        {children}
      </body>
    </html>
  )
}
