import type { Metadata, Viewport } from 'next'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

// Montserrat est chargée via un <link> Google Fonts ci-dessous, et non via
// next/font/google : le chargement au build échouait de façon intermittente
// sur Vercel (TypeError dans le loader next/font). Le navigateur charge la
// police à l'exécution, le rendu reste identique.

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
}

export const metadata: Metadata = {
  title: 'EvolveD — Build trust. Drive growth.',
  description: 'Agence digitale pour les PME du Canada et d\'Afrique francophone — Montréal, Laval, Douala, Yaoundé, Bafoussam. Des sites qui prennent vos réservations et vos devis sur WhatsApp, 24 h/24, livrés en 7 jours. Chatbot WhatsApp IA, automatisation IA et pack IA complet. Prix en dollars canadiens.',
  keywords: ['agence digitale', 'création site web', 'Montréal', 'Canada', 'Québec', 'Laval', 'Cameroun', 'Afrique francophone', 'Douala', 'Yaoundé', 'PME', 'WhatsApp', 'chatbot IA', 'automatisation IA', 'offres IA', 'Next.js', 'web design'],
  authors: [{ name: 'EvolveD' }],
  openGraph: {
    title: 'EvolveD — Votre site prend vos réservations et vos devis sur WhatsApp, 24 h/24.',
    description: 'Agence digitale pour les PME du Canada et d\'Afrique francophone. Sites livrés en 7 jours, chatbot WhatsApp IA et automatisation IA, prix en dollars canadiens.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
