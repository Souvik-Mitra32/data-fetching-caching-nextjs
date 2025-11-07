import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Router Cache",
  description: "Testing Router Cache",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  console.log("rendering layout")

  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
