import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Customer Complaint Router — Route complaints to the right team instantly",
  description: "AI categorizes customer complaints and routes to the appropriate team or person automatically."
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="2f8166ee-0a0c-4ed8-abe9-31003b04a580"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
