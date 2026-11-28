'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

const links = [
  { href: '/', label: 'Accueil' },
  { href: '/services', label: 'Services' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/about', label: 'À propos' },
]

export default function Navbar() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  const linkStyle = (href: string): React.CSSProperties => ({
    color: pathname === href ? 'var(--white)' : 'var(--gray)',
    fontSize: '13px',
    fontWeight: 500,
    padding: '8px 14px',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'all 0.2s',
    textDecoration: 'none',
    background: pathname === href ? 'rgba(255,255,255,0.08)' : 'transparent',
  })

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 999,
      padding: '0 5%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      height: '70px',
      background: 'rgba(15, 23, 42, 0.95)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid rgba(255,255,255,0.07)',
    }}>
      <Link href="/" style={{
        fontSize: '22px',
        fontWeight: 800,
        color: 'var(--white)',
        letterSpacing: '-0.5px',
        textDecoration: 'none',
        flexShrink: 0,
      }}>
        Evolve<span style={{ color: 'var(--orange)' }}>D</span>
      </Link>

      {/* Liens desktop */}
      <div className="nav-desktop">
        {links.map((link) => (
          <Link key={link.href} href={link.href} style={linkStyle(link.href)}>
            {link.label}
          </Link>
        ))}
        <Link
          href="/contact"
          style={{
            background: 'var(--orange)',
            color: 'var(--white)',
            fontSize: '13px',
            fontWeight: 700,
            padding: '8px 18px',
            borderRadius: '8px',
            textDecoration: 'none',
            transition: 'background 0.2s',
            whiteSpace: 'nowrap',
          }}
        >
          Contact
        </Link>
      </div>

      {/* Bouton burger : mobile uniquement */}
      <button
        className="nav-burger"
        onClick={() => setOpen(!open)}
        aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
        aria-expanded={open}
      >
        {open ? '✕' : '☰'}
      </button>

      {/* Menu déroulant mobile */}
      <div
        className={`nav-mobile-menu${open ? ' open' : ''}`}
        style={{
          position: 'absolute',
          top: '70px',
          left: 0,
          right: 0,
          background: 'rgba(15, 23, 42, 0.98)',
          backdropFilter: 'blur(12px)',
          flexDirection: 'column',
          padding: '12px 5% 20px',
          gap: '4px',
          borderBottom: '1px solid rgba(255,255,255,0.07)',
        }}
      >
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={() => setOpen(false)}
            style={{ ...linkStyle(link.href), fontSize: '15px', padding: '12px 14px' }}
          >
            {link.label}
          </Link>
        ))}
        <Link
          href="/contact"
          onClick={() => setOpen(false)}
          style={{
            background: 'var(--orange)',
            color: 'var(--white)',
            fontSize: '15px',
            fontWeight: 700,
            padding: '12px 18px',
            borderRadius: '8px',
            textDecoration: 'none',
            marginTop: '8px',
            textAlign: 'center',
          }}
        >
          Contact
        </Link>
      </div>
    </nav>
  )
}
