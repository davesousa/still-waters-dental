import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Still Waters Dental Group | Dentist in Georgetown, Ontario',
  description: 'Exceptional dental care in Georgetown, Ontario. Dr. Corey and Dr. Grossman provide gentle, personalized dentistry for the whole family. Book your appointment today.',
  keywords: 'dentist, Georgetown, Ontario, dental, Still Waters Dental, family dentist, dental care',
  openGraph: {
    title: 'Still Waters Dental Group | Georgetown Dentist',
    description: 'Exceptional dental care in Georgetown, Ontario.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white">{children}</body>
    </html>
  )
}
