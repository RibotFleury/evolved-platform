import type { Metadata } from 'next'
import { Montserrat } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-montserrat',
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'EvolveD — Build trust. Drive growth.',
  description: 'Agence digitale pour les PME de services au Cameroun et en Afrique francophone — Douala, Yaoundé, Bafoussam. Des sites qui prennent vos réservations et vos devis sur WhatsApp, 24 h/24, livrés en 7 jours. Prix en $US et en FCFA, paiement Mobile Money.',
  keywords: ['agence digitale', 'création site web', 'Cameroun', 'Afrique francophone', 'Douala', 'Yaoundé', 'PME', 'WhatsApp', 'chatbot IA', 'Next.js', 'web design'],
  authors: [{ name: 'EvolveD' }],
  openGraph: {
    title: 'EvolveD — Votre site prend vos réservations et vos devis sur WhatsApp, 24 h/24.',
    description: 'Agence digitale pour les PME de services au Cameroun et en Afrique francophone. Sites livrés en 7 jours, prix en $US et en FCFA.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr" className={montserrat.variable}>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
