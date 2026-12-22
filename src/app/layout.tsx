import React from 'react'
import './globals.css'

export const metadata = {
  title: 'Grace Arena Group | Church Management & Discipleship Platform',
  description: 'Stunning and modern management platform for Grace Arena Group churches and discipleship schools.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="h-full">
      <body className="h-full bg-slate-950 text-slate-100 antialiased font-sans selection:bg-indigo-500 selection:text-white">
        {children}
      </body>
    </html>
  )
}
