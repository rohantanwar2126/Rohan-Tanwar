import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Rohan Tanwar - Full Stack Developer & AI Enthusiast',
  description: 'Personal portfolio of Rohan Tanwar, a passionate Full Stack Developer and AI enthusiast from Haryana, India. Specializing in Web Development, Game Development, and AI.',
  keywords: 'Rohan Tanwar, Full Stack Developer, AI, Web Development, Game Development, Portfolio, India',
  authors: [{ name: 'Rohan Tanwar' }],
  creator: 'Rohan Tanwar',
  openGraph: {
    title: 'Rohan Tanwar - Full Stack Developer & AI Enthusiast',
    description: 'Personal portfolio of Rohan Tanwar, a passionate Full Stack Developer and AI enthusiast.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Rohan Tanwar - Full Stack Developer & AI Enthusiast',
    description: 'Personal portfolio of Rohan Tanwar, a passionate Full Stack Developer and AI enthusiast.',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
} 