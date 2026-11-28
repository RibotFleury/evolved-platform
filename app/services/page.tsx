'use client'

import Link from 'next/link'

const services = [
  {
    icon: '⚡',
    title: 'Landing page rapide',
    subtitle: 'Lancez vite, testez vite',
    desc: 'Une page unique, percutante et optimisée pour la conversion. Idéale pour lancer une offre promotionnelle, valider une idée business ou promouvoir un événement. Livraison en 5-7 jours.',
    features: ['1 page optimisée', 'Formulaire de capture', 'Compatible mobile', 'Bouton WhatsApp', 'Livraison en 5-7 jours'],
    price: '286 $CAD',
    period: 'Forfait unique',
    cta: 'Commander',
  },
  {
    icon: '🌐',
    title: 'Démarrage — Site vitrine',
    subtitle: 'Notre service phare',
    desc: 'Un site web professionnel conçu sur mesure pour votre activité. Design moderne, expérience utilisateur optimisée, compatible mobile et bien positionné sur Google. Nous gérons tout : design, développement, mise en ligne.',
    features: ['Design sur mesure', 'Compatible mobile', 'SEO de base', 'Formulaire de contact', 'Google Analytics', 'Livraison en 2-3 semaines'],
    price: '357 $CAD',
    period: 'Forfait unique',
    cta: 'Demander un devis',
  },
  {
    icon: '💬',
    title: 'Croissance — Site + chatbot WhatsApp IA',
    subtitle: 'Votre commercial 24 h/24',
    desc: 'Votre site prend vos réservations et vos devis sur WhatsApp, 24 h/24, grâce à un assistant IA entraîné sur vos prix, vos services et vos horaires. Il répond, qualifie et vous transmet les demandes. Livraison en 7-10 jours.',
    features: ['Site vitrine complet', 'Chatbot WhatsApp IA 24 h/24', 'Réservations et devis en ligne', 'Google Business', 'Formation incluse', 'Livraison en 7-10 jours'],
    price: '833 $CAD',
    period: 'Forfait unique',
    cta: 'Demander un devis',
  },
  {
    icon: '🔄',
    title: 'Refonte de site existant',
    subtitle: 'Modernisez votre image',
    desc: 'Votre site web date un peu et ne reflète plus votre professionnalisme ? Nous le refondons complètement tout en préservant votre contenu existant et votre référencement acquis.',
    features: ['Audit complet', 'Migration de contenu', 'Nouveau design', 'Performance améliorée', 'Livraison en 2 semaines'],
    price: '595 $CAD',
    period: 'Forfait unique',
    cta: 'Demander un devis',
  },
  {
    icon: '📱',
    title: 'Présence en ligne complète',
    subtitle: 'Package tout-en-un',
    desc: 'Le package idéal pour les entrepreneurs qui démarrent ou qui veulent tout centraliser. Site web + fiche Google Business optimisée + configuration des pages réseaux sociaux. Une image cohérente partout. Forfait unique.',
    features: ['Site web complet', 'Google Business', 'Facebook / Instagram', 'Cohérence visuelle', 'Formation incluse'],
    price: '1 190 $CAD',
    period: 'Forfait unique',
    cta: 'Demander un devis',
  },
  {
    icon: '🛡️',
    title: 'Maintenance mensuelle — Essentiel',
    subtitle: "Tranquillité d'esprit",
    desc: 'Votre site a besoin d\'attention continue pour rester performant et sécurisé. Nous prenons en charge les mises à jour, la sécurité, les sauvegardes et les petites modifications mensuelles.',
    features: ['Mises à jour régulières', 'Sauvegardes hebdo', 'Surveillance sécurité', '2h de modifications/mois', 'Rapport mensuel'],
    price: '60 $CAD',
    period: 'Par mois',
    cta: "S'abonner",
  },
  {
    icon: '🤖',
    title: 'Maintenance mensuelle — Pro',
    subtitle: 'Avec chatbot IA et contenu SEO',
    desc: 'Tout le forfait Essentiel, plus un chatbot WhatsApp IA actif et 2 articles SEO par mois pour attirer de nouveaux clients sur Google.',
    features: ['Tout le forfait Essentiel', 'Chatbot WhatsApp IA actif', '2 articles SEO par mois', 'Support prioritaire', 'Rapport mensuel'],
    price: '119 $CAD',
    period: 'Par mois',
    cta: "S'abonner",
  },
]

const aiServices = [
  {
    icon: '🤖',
    title: 'Chatbot WhatsApp IA',
    subtitle: 'Votre commercial 24 h/24',
    desc: "Un assistant IA qui répond à vos clients 24 h/24 sur WhatsApp : il donne vos prix et vos horaires, prend les rendez-vous et transfère vers vous quand une question demande un humain. Entraîné sur vos prix, vos services et vos horaires.",
    features: ['Réponses 24 h/24', 'Prix et horaires', 'Prise de rendez-vous', 'Transfert vers un humain', 'Entraîné sur vos services'],
    price: '499 $CAD',
    period: 'Forfait unique + 69 $CAD/mois',
    cta: 'Demander un devis',
  },
  {
    icon: '⚙️',
    title: 'Automatisation IA',
    subtitle: 'Gagnez du temps chaque jour',
    desc: "L'IA s'occupe de vos tâches répétitives : devis automatiques, relances clients, emails et tri des messages entrants. Vous restez concentré sur votre métier, l'IA gère le reste.",
    features: ['Devis automatiques', 'Relances clients', 'Emails automatisés', 'Tri des messages', 'Mise en place en 1 semaine'],
    price: '749 $CAD',
    period: 'Forfait unique',
    cta: 'Demander un devis',
  },
  {
    icon: '🚀',
    title: 'Pack IA Complet',
    subtitle: 'Site + IA, tout-en-un',
    desc: "Le pack le plus complet : site web, chatbot WhatsApp IA, automatisation (devis, relances, emails) et petit tableau de bord pour suivre vos demandes. À ne pas confondre avec « Présence en ligne complète » (site + Google Business + réseaux sociaux, sans automatisation). Forfait unique.",
    features: ['Site web complet', 'Chatbot WhatsApp IA', 'Automatisation complète', 'Tableau de bord', 'Formation incluse'],
    price: '1 190 $CAD',
    period: 'Forfait unique',
    cta: 'Demander un devis',
  },
]

export default function ServicesPage() {
  return (
    <>
      {/* Page Hero */}
      <section style={{ padding: '120px 5% 40px', textAlign: 'center' }}>
        <div className="section-tag">Nos services</div>
        <h1 style={{ fontSize: 'clamp(32px,4vw,52px)', fontWeight: 800, letterSpacing: '-1.5px', lineHeight: 1.1, marginBottom: '16px' }}>
          Des solutions pour chaque <span style={{ color: '#60a5fa' }}>étape</span>
        </h1>
        <p style={{ fontSize: '16px', color: 'var(--gray)', lineHeight: 1.7, maxWidth: '560px', margin: '0 auto' }}>
          Que vous partiez de zéro ou souhaitiez améliorer ce qui existe, nous avons la solution adaptée à votre réalité et à votre budget, au Canada comme en Afrique francophone. Prix affichés en dollars canadiens ($CAD). Paiement : virement Interac ou bancaire au Canada, Mobile Money en Afrique — 50 % à la commande, 50 % à la livraison. Support de 30 jours inclus après la livraison.
        </p>
      </section>

      {/* Services IA */}
      <section style={{ padding: '20px 5% 60px' }}>
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <div className="section-tag">Services IA</div>
          <h2 style={{ fontSize: 'clamp(28px,3.5vw,44px)', fontWeight: 800, letterSpacing: '-1px', lineHeight: 1.1, marginBottom: '12px' }}>
            L'IA au service de <span style={{ color: '#60a5fa' }}>votre PME</span>
          </h2>
          <p style={{ fontSize: '16px', color: 'var(--gray)', lineHeight: 1.7, maxWidth: '560px', margin: '0 auto' }}>
            Un assistant qui répond à vos clients jour et nuit, des tâches répétitives automatisées, et un tableau de bord pour suivre vos résultats. Prix affichés en dollars canadiens ($CAD).
          </p>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {aiServices.map((s) => (
            <div
              key={s.title}
              className="service-card card-pad"
              style={{
                background: 'var(--dark2)',
                border: '1px solid rgba(20,93,161,0.3)',
                borderRadius: '20px',
                padding: '36px',
                transition: 'border-color 0.2s',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.borderColor = 'rgba(20,93,161,0.4)')}
              onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'rgba(20,93,161,0.3)')}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '16px' }}>
                  <div style={{ width: '52px', height: '52px', borderRadius: '14px', background: 'rgba(20,93,161,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px', flexShrink: 0 }}>
                    {s.icon}
                  </div>
                  <div>
                    <h2 style={{ fontSize: '20px', fontWeight: 800, letterSpacing: '-0.3px' }}>{s.title}</h2>
                    <p style={{ fontSize: '13px', color: '#60a5fa', fontWeight: 600 }}>{s.subtitle}</p>
                  </div>
                </div>
                <p style={{ fontSize: '14px', color: 'var(--gray)', lineHeight: 1.75, marginBottom: '20px' }}>{s.desc}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {s.features.map((f) => (
                    <span key={f} style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '100px', padding: '5px 12px', fontSize: '12px', color: 'var(--gray2)', fontWeight: 500 }}>
                      {f}
                    </span>
                  ))}
                </div>
              </div>

              <div className="service-price">
                <p style={{ fontSize: '11px', color: 'var(--gray)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '4px' }}>À partir de</p>
                <p className="service-price-value">{s.price}</p>
                <p style={{ fontSize: '12px', color: 'var(--gray)', marginBottom: '16px' }}>{s.period}</p>
                <Link href="/contact" className="btn-sm">{s.cta}</Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Services Detail */}
      <section style={{ padding: '20px 5% 60px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {services.map((s) => (
            <div
              key={s.title}
              className="service-card card-pad"
              style={{
                background: 'var(--dark2)',
                border: '1px solid rgba(255,255,255,0.07)',
                borderRadius: '20px',
                padding: '36px',
                transition: 'border-color 0.2s',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.borderColor = 'rgba(20,93,161,0.4)')}
              onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)')}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '16px' }}>
                  <div style={{ width: '52px', height: '52px', borderRadius: '14px', background: 'rgba(20,93,161,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px', flexShrink: 0 }}>
                    {s.icon}
                  </div>
                  <div>
                    <h2 style={{ fontSize: '20px', fontWeight: 800, letterSpacing: '-0.3px' }}>{s.title}</h2>
                    <p style={{ fontSize: '13px', color: '#60a5fa', fontWeight: 600 }}>{s.subtitle}</p>
                  </div>
                </div>
                <p style={{ fontSize: '14px', color: 'var(--gray)', lineHeight: 1.75, marginBottom: '20px' }}>{s.desc}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {s.features.map((f) => (
                    <span key={f} style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '100px', padding: '5px 12px', fontSize: '12px', color: 'var(--gray2)', fontWeight: 500 }}>
                      {f}
                    </span>
                  ))}
                </div>
              </div>

              <div className="service-price">
                <p style={{ fontSize: '11px', color: 'var(--gray)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '4px' }}>À partir de</p>
                <p className="service-price-value">{s.price}</p>
                <p style={{ fontSize: '12px', color: 'var(--gray)', marginBottom: '16px' }}>{s.period}</p>
                <Link href="/contact" className="btn-sm">{s.cta}</Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '0 5% 80px' }}>
        <div className="cta-box" style={{ background: 'linear-gradient(135deg,var(--blue-dark) 0%,var(--dark2) 100%)', border: '1px solid rgba(20,93,161,0.3)', borderRadius: '24px', padding: '64px 5%', textAlign: 'center' }}>
          <h2 style={{ fontSize: 'clamp(24px,3vw,40px)', fontWeight: 800, marginBottom: '14px', letterSpacing: '-1px' }}>
            Vous ne savez pas quel service choisir ?
          </h2>
          <p style={{ fontSize: '16px', color: 'var(--gray)', marginBottom: '32px' }}>
            Dites-nous simplement où vous en êtes. Nous vous conseillerons la meilleure option.
          </p>
          <Link href="/contact" className="btn-primary">Consultation gratuite</Link>
        </div>
      </section>
    </>
  )
}
