import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Full route cache",
  description: "Testing full route cache",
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
