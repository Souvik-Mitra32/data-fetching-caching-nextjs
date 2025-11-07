import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Use cache",
  description: "Testing Data caching with use_cache",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
