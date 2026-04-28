import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'HĀAL — Questionnaire · Expérience Sensorielle',
  description: 'Questionnaire HĀAL — CFC Casablanca, recherche utilisateur',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  )
}
