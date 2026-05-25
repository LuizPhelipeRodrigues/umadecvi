import type { Metadata } from 'next'
import { Bebas_Neue, Montserrat } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const bebasNeue = Bebas_Neue({
  weight: '400',
  subsets: ["latin"],
  variable: '--font-bebas'
})

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: '--font-montserrat'
})

export const metadata: Metadata = {
  title: 'UMADECVI - Congresso de Jovens',
  description: 'Congresso de Jovens UMADECVI - Assembleia de Deus Ministério Madureira, Vicentinópolis-GO',
  keywords: ['UMADECVI', 'Vicentinópolis', 'Congresso de Jovens', 'Assembleia de Deus', 'Igreja', '2026'],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" className="bg-[#1a2e23]">
      <body className={`${bebasNeue.variable} ${montserrat.variable} font-sans antialiased crt-effect`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
