import type { Metadata } from 'next'
import { Inter, Orbitron, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const orbitron = Orbitron({
  subsets: ['latin'],
  variable: '--font-orbitron',
  display: 'swap',
})

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
})

export const metadata = {
  title: 'Conflux todo | AI-Enhanced Task Management',
  description: 'A futuristic, 3D-enhanced todo application with immersive soundscapes',
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: '#050829',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${orbitron.variable} ${jetbrains.variable}`}>
      <body className="antialiased font-sans min-h-screen">
        {/* Animated background mesh */}
        <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
          <div className="absolute inset-0 bg-mesh-gradient opacity-30 animate-pulse-slow" />
          <div className="absolute inset-0 bg-grid opacity-20" />
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-plasma-cyan/10 rounded-full blur-[100px] animate-float" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-plasma-magenta/10 rounded-full blur-[100px] animate-float" style={{ animationDelay: '2s' }} />
          <div className="absolute inset-0 bg-noise opacity-[0.03]" />
          
          {/* Scan line effect */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-plasma-cyan/5 to-transparent h-[2px] animate-scan-line opacity-30" />
        </div>
        
        {/* Ambient glow orbs */}
        <div className="fixed top-20 left-10 w-2 h-2 bg-plasma-cyan rounded-full shadow-[0_0_20px_#00f5ff] animate-pulse-slow" />
        <div className="fixed bottom-40 right-20 w-2 h-2 bg-plasma-magenta rounded-full shadow-[0_0_20px_#ff00ff] animate-pulse-slow" style={{ animationDelay: '1s' }} />
        <div className="fixed top-1/2 right-40 w-1 h-1 bg-plasma-amber rounded-full shadow-[0_0_15px_#ffb86c] animate-pulse-slow" style={{ animationDelay: '2s' }} />
        
        {children}
      </body>
    </html>
  )
}
