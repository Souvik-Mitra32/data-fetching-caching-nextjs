import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Data caching",
  description: "Testing Data caching",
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
