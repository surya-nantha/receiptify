import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Receiptify - Branded Receipts for Every Shop",
  description: "Turn any payment into a professional, branded receipt in seconds",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        {/* Novus.ai tracking - replace with your actual key */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                // Novus.ai initialization placeholder
                // Replace with actual Novus script when you get your key
                console.log('Novus.ai tracking ready');
              })();
            `,
          }}
        />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  )
}