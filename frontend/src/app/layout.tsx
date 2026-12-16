import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Resident Registration',
  description: 'Ethereum registration prototype. Use test accounts and synthetic data only.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body suppressHydrationWarning={true}>{children}</body>
    </html>
  )
}
