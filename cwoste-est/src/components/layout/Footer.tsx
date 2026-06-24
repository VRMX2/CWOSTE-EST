'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useLocale } from '@/lib/i18n/LocaleProvider';
import {
  MapPin, Phone, Mail, Clock, Send,
  Facebook, Twitter, Youtube, Instagram,
  Heart, ExternalLink, ChevronUp
} from 'lucide-react';

export default function Footer() {
  const { t, isRTL } = useLocale();
  const [email, setEmail] = useState('');

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const quickLinks = [
    { label: t.nav.home, href: '/' },
    { label: t.nav.services, href: '/services' },
    { label: t.nav.documents, href: '/documents' },
    { label: t.nav.news, href: '/news' },
    { label: t.nav.offices, href: '/offices' },
    { label: t.nav.contact, href: '/contact' },
  ];

  const serviceLinks = [
    { label: t.services.loans.title, href: '/services/loans' },
    { label: t.services.grants.title, href: '/services/grants' },
    { label: t.services.health.title, href: '/services/health' },
    { label: t.services.hajj.title, href: '/services/hajj' },
    { label: t.services.tourism.title, href: '/services/tourism' },
  ];

  return (
    <footer style={{ position: 'relative', overflow: 'hidden' }}>
      {/* Top Wave */}
      <div style={{
        background: 'linear-gradient(135deg, var(--primary-dark), var(--primary), var(--secondary))',
        position: 'relative',
      }}>
        {/* Islamic Pattern Overlay */}
        <div className="islamic-pattern" style={{ position: 'absolute', inset: 0, opacity: 0.5 }} />

        {/* Newsletter Section */}
        <div className="container" style={{
          padding: '3rem 1.5rem',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          gap: '2rem', flexWrap: 'wrap', position: 'relative', zIndex: 1,
        }}>
          <div>
            <h3 style={{ color: '#fff', fontSize: '1.5rem', marginBottom: '0.5rem' }}>
              {t.footer.newsletter}
            </h3>
            <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.9rem' }}>
              {t.footer.newsletterText}
            </p>
          </div>
          <form
            onSubmit={(e) => { e.preventDefault(); setEmail(''); }}
            style={{ display: 'flex', gap: '0.5rem', maxWidth: 400, width: '100%' }}
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t.footer.emailPlaceholder}
              style={{
                flex: 1, padding: '0.75rem 1rem',
                borderRadius: 'var(--radius-full)',
                border: '1px solid rgba(255,255,255,0.3)',
                background: 'rgba(255,255,255,0.15)',
                color: '#fff',
                fontSize: '0.9rem',
                backdropFilter: 'blur(10px)',
                outline: 'none',
                fontFamily: 'inherit',
                direction: isRTL ? 'rtl' : 'ltr',
              }}
            />
            <button
              type="submit"
              style={{
                padding: '0.75rem 1.5rem',
                borderRadius: 'var(--radius-full)',
                background: 'linear-gradient(135deg, var(--accent-dark), var(--accent))',
                color: '#1A1A1A',
                border: 'none',
                fontWeight: 700,
                fontSize: '0.85rem',
                cursor: 'pointer',
                display: 'flex', alignItems: 'center', gap: '0.4rem',
                transition: 'transform 0.2s, box-shadow 0.2s',
                fontFamily: 'inherit',
              }}
            >
              <Send size={14} />
              {t.footer.subscribe}
            </button>
          </form>
        </div>
      </div>

      {/* Main Footer */}
      <div style={{
        background: 'var(--bg-surface)',
        borderTop: '1px solid var(--border-light)',
        padding: '3.5rem 0 1.5rem',
      }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '2.5rem',
            marginBottom: '3rem',
          }}>
            {/* About */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                <div style={{
                  width: 40, height: 40, borderRadius: '50%',
                  background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  border: '2px solid var(--accent)',
                }}>
                  <span style={{ fontSize: '1rem' }}>🏛️</span>
                </div>
                <h4 style={{ fontSize: '1rem', color: 'var(--text-primary)' }}>
                  {t.footer.about}
                </h4>
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: 1.8 }}>
                {t.footer.aboutText}
              </p>
              {/* Social Icons */}
              <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1.25rem' }}>
                {[
                  { Icon: Facebook, color: '#1877F2' },
                  { Icon: Twitter, color: '#1DA1F2' },
                  { Icon: Youtube, color: '#FF0000' },
                  { Icon: Instagram, color: '#E4405F' },
                ].map(({ Icon, color }, i) => (
                  <a
                    key={i}
                    href="#"
                    aria-label="Social media"
                    style={{
                      width: 36, height: 36, borderRadius: '50%',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      background: 'var(--bg-secondary)',
                      color: 'var(--text-secondary)',
                      transition: 'all 0.2s',
                      border: '1px solid var(--border-light)',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = color;
                      e.currentTarget.style.color = '#fff';
                      e.currentTarget.style.borderColor = color;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'var(--bg-secondary)';
                      e.currentTarget.style.color = 'var(--text-secondary)';
                      e.currentTarget.style.borderColor = 'var(--border-light)';
                    }}
                  >
                    <Icon size={16} />
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 style={{ fontSize: '1rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>
                {t.footer.quickLinks}
              </h4>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      style={{
                        color: 'var(--text-secondary)',
                        textDecoration: 'none',
                        fontSize: '0.875rem',
                        transition: 'color 0.2s',
                        display: 'flex', alignItems: 'center', gap: '0.35rem',
                      }}
                      onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--primary)'; }}
                      onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--text-secondary)'; }}
                    >
                      <ExternalLink size={12} />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 style={{ fontSize: '1rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>
                {t.footer.services}
              </h4>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {serviceLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      style={{
                        color: 'var(--text-secondary)',
                        textDecoration: 'none',
                        fontSize: '0.875rem',
                        transition: 'color 0.2s',
                        display: 'flex', alignItems: 'center', gap: '0.35rem',
                      }}
                      onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--primary)'; }}
                      onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--text-secondary)'; }}
                    >
                      <ExternalLink size={12} />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 style={{ fontSize: '1rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>
                {t.footer.contactInfo}
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {[
                  { Icon: MapPin, text: t.footer.address, color: '#EF4444' },
                  { Icon: Phone, text: t.footer.phone, color: '#10B981' },
                  { Icon: Mail, text: t.footer.email, color: '#3B82F6' },
                  { Icon: Clock, text: t.footer.workingHoursText, color: '#F59E0B' },
                ].map(({ Icon, text, color }, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div style={{
                      width: 32, height: 32, borderRadius: 'var(--radius-sm)',
                      background: `${color}15`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      flexShrink: 0,
                    }}>
                      <Icon size={15} style={{ color }} />
                    </div>
                    <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>{text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div style={{
            borderTop: '1px solid var(--border-light)',
            paddingTop: '1.25rem',
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            flexWrap: 'wrap', gap: '1rem',
          }}>
            <p style={{ color: 'var(--text-tertiary)', fontSize: '0.8rem' }}>
              © 2025 CWOSTE {t.siteRegion}. {t.footer.rights}
            </p>
            <div style={{ display: 'flex', gap: '1.5rem' }}>
              <Link
                href="/privacy"
                style={{ color: 'var(--text-tertiary)', fontSize: '0.8rem', textDecoration: 'none' }}
              >
                {t.footer.privacy}
              </Link>
              <Link
                href="/terms"
                style={{ color: 'var(--text-tertiary)', fontSize: '0.8rem', textDecoration: 'none' }}
              >
                {t.footer.terms}
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll to Top */}
      <button
        onClick={scrollToTop}
        aria-label="Scroll to top"
        style={{
          position: 'fixed', bottom: '2rem',
          [isRTL ? 'left' : 'right']: '2rem',
          width: 44, height: 44, borderRadius: '50%',
          background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
          color: '#fff', border: 'none', cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 4px 20px rgba(0,102,51,0.3)',
          transition: 'transform 0.2s',
          zIndex: 100,
        }}
        onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-3px)'; }}
        onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; }}
      >
        <ChevronUp size={20} />
      </button>
    </footer>
  );
}
