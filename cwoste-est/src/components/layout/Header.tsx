'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocale } from '@/lib/i18n/LocaleProvider';
import { useTheme } from '@/lib/ThemeProvider';
import {
  Menu, X, Sun, Moon, Globe, ChevronDown,
  Home, Briefcase, FileText, Newspaper, Image, MapPin,
  User, LogIn, Shield
} from 'lucide-react';

export default function Header() {
  const { t, locale, setLocale, isRTL } = useLocale();
  const { isDark, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdown, setServicesDropdown] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, []);

  const navItems = [
    { label: t.nav.home, href: '/', icon: Home },
    { label: t.nav.services, href: '/services', icon: Briefcase, hasDropdown: true },
    { label: t.nav.documents, href: '/documents', icon: FileText },
    { label: t.nav.news, href: '/news', icon: Newspaper },
    { label: t.nav.media, href: '/media', icon: Image },
    { label: t.nav.offices, href: '/offices', icon: MapPin },
  ];

  const serviceLinks = [
    { label: t.services.loans.title, href: '/services/loans' },
    { label: t.services.grants.title, href: '/services/grants' },
    { label: t.services.health.title, href: '/services/health' },
    { label: t.services.hajj.title, href: '/services/hajj' },
    { label: t.services.tourism.title, href: '/services/tourism' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[300] transition-all duration-300 ${
          scrolled
            ? 'glass py-2 shadow-lg'
            : 'bg-transparent py-3'
        }`}
        style={scrolled ? {} : { background: 'linear-gradient(180deg, rgba(0,51,26,0.85) 0%, transparent 100%)' }}
      >
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
          {/* Logo / Branding */}
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none', flexShrink: 0 }}>
            {/* Emblem */}
            <div style={{
              width: 48, height: 48, borderRadius: '50%',
              background: 'linear-gradient(135deg, #006633, #009966)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              border: '2px solid rgba(212,175,55,0.5)',
              boxShadow: '0 2px 12px rgba(0,102,51,0.3)',
              flexShrink: 0,
            }}>
              <span style={{ fontSize: '1.25rem' }}>🏛️</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.2 }}>
              <span style={{
                fontSize: '0.65rem',
                color: scrolled ? 'var(--text-secondary)' : 'rgba(255,255,255,0.7)',
                fontWeight: 500,
              }}>
                {t.ministry}
              </span>
              <span style={{
                fontSize: '0.85rem',
                fontWeight: 700,
                color: scrolled ? 'var(--text-primary)' : '#FFFFFF',
                fontFamily: 'var(--font-arabic)',
                maxWidth: 280,
              }}>
                {t.siteName}
              </span>
              <span style={{
                fontSize: '0.6rem',
                color: scrolled ? 'var(--primary)' : 'var(--accent-light)',
                fontWeight: 600,
              }}>
                {t.committee}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            {navItems.map((item) => (
              <div
                key={item.href}
                style={{ position: 'relative' }}
                onMouseEnter={() => item.hasDropdown && setServicesDropdown(true)}
                onMouseLeave={() => item.hasDropdown && setServicesDropdown(false)}
              >
                <Link
                  href={item.href}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '0.35rem',
                    padding: '0.5rem 0.85rem',
                    borderRadius: 'var(--radius-md)',
                    color: scrolled ? 'var(--text-primary)' : 'rgba(255,255,255,0.9)',
                    textDecoration: 'none',
                    fontSize: '0.875rem',
                    fontWeight: 500,
                    transition: 'all 0.2s',
                    whiteSpace: 'nowrap',
                  }}
                  className="nav-link"
                >
                  {item.label}
                  {item.hasDropdown && <ChevronDown size={14} />}
                </Link>

                {/* Services Dropdown */}
                {item.hasDropdown && (
                  <AnimatePresence>
                    {servicesDropdown && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.2 }}
                        style={{
                          position: 'absolute',
                          top: '100%',
                          [isRTL ? 'right' : 'left']: 0,
                          minWidth: 220,
                          padding: '0.5rem',
                          borderRadius: 'var(--radius-lg)',
                          marginTop: '0.25rem',
                          zIndex: 100,
                        }}
                        className="glass-card-static"
                      >
                        {serviceLinks.map((link) => (
                          <Link
                            key={link.href}
                            href={link.href}
                            style={{
                              display: 'block',
                              padding: '0.6rem 1rem',
                              borderRadius: 'var(--radius-sm)',
                              color: 'var(--text-primary)',
                              textDecoration: 'none',
                              fontSize: '0.85rem',
                              fontWeight: 500,
                              transition: 'background 0.15s',
                            }}
                            className="dropdown-item"
                          >
                            {link.label}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </div>
            ))}
          </nav>

          {/* Actions */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexShrink: 0 }}>
            {/* Language Toggle */}
            <button
              onClick={() => setLocale(locale === 'ar' ? 'fr' : 'ar')}
              aria-label={t.common.language}
              style={{
                display: 'flex', alignItems: 'center', gap: '0.35rem',
                padding: '0.45rem 0.75rem',
                borderRadius: 'var(--radius-full)',
                background: scrolled ? 'var(--bg-secondary)' : 'rgba(255,255,255,0.15)',
                border: '1px solid ' + (scrolled ? 'var(--border-light)' : 'rgba(255,255,255,0.2)'),
                color: scrolled ? 'var(--text-primary)' : '#fff',
                cursor: 'pointer',
                fontSize: '0.8rem',
                fontWeight: 600,
                transition: 'all 0.2s',
              }}
            >
              <Globe size={15} />
              {locale === 'ar' ? 'FR' : 'عربي'}
            </button>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              aria-label={isDark ? t.common.lightMode : t.common.darkMode}
              style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                width: 36, height: 36,
                borderRadius: '50%',
                background: scrolled ? 'var(--bg-secondary)' : 'rgba(255,255,255,0.15)',
                border: '1px solid ' + (scrolled ? 'var(--border-light)' : 'rgba(255,255,255,0.2)'),
                color: scrolled ? 'var(--text-primary)' : '#fff',
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
            >
              {isDark ? <Sun size={16} /> : <Moon size={16} />}
            </button>

            {/* Login Button — Desktop */}
            <Link
              href="/portal/login"
              className="desktop-only"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
                padding: '0.5rem 1.25rem',
                borderRadius: 'var(--radius-full)',
                background: 'linear-gradient(135deg, var(--accent-dark), var(--accent))',
                color: '#1A1A1A',
                textDecoration: 'none',
                fontSize: '0.85rem',
                fontWeight: 700,
                boxShadow: '0 2px 12px rgba(212,175,55,0.3)',
                transition: 'all 0.2s',
              }}
            >
              <LogIn size={15} />
              {t.nav.login}
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              className="mobile-only"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
              style={{
                display: 'none',
                alignItems: 'center', justifyContent: 'center',
                width: 40, height: 40,
                borderRadius: 'var(--radius-md)',
                background: scrolled ? 'var(--bg-secondary)' : 'rgba(255,255,255,0.15)',
                border: '1px solid ' + (scrolled ? 'var(--border-light)' : 'rgba(255,255,255,0.2)'),
                color: scrolled ? 'var(--text-primary)' : '#fff',
                cursor: 'pointer',
              }}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              style={{
                overflow: 'hidden',
                borderTop: '1px solid var(--border-light)',
              }}
              className="glass-card-static"
            >
              <div style={{ padding: '1rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    style={{
                      display: 'flex', alignItems: 'center', gap: '0.75rem',
                      padding: '0.75rem 1rem',
                      borderRadius: 'var(--radius-md)',
                      color: 'var(--text-primary)',
                      textDecoration: 'none',
                      fontSize: '0.95rem',
                      fontWeight: 500,
                    }}
                    className="dropdown-item"
                  >
                    <item.icon size={18} style={{ color: 'var(--primary)', flexShrink: 0 }} />
                    {item.label}
                  </Link>
                ))}
                <hr style={{ border: 'none', borderTop: '1px solid var(--border-light)', margin: '0.5rem 0' }} />
                <Link
                  href="/portal/login"
                  onClick={() => setMobileMenuOpen(false)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '0.75rem',
                    padding: '0.75rem 1rem',
                    borderRadius: 'var(--radius-md)',
                    background: 'linear-gradient(135deg, var(--accent-dark), var(--accent))',
                    color: '#1A1A1A',
                    textDecoration: 'none',
                    fontSize: '0.95rem',
                    fontWeight: 700,
                    justifyContent: 'center',
                  }}
                >
                  <LogIn size={18} />
                  {t.nav.login}
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Styles for responsive behavior */}
      <style jsx global>{`
        .desktop-nav {
          display: flex !important;
        }
        .desktop-only {
          display: inline-flex !important;
        }
        .mobile-only {
          display: none !important;
        }
        .nav-link:hover {
          background: ${scrolled ? 'var(--bg-secondary)' : 'rgba(255,255,255,0.12)'} !important;
        }
        .dropdown-item:hover {
          background: var(--bg-secondary) !important;
        }

        @media (max-width: 1024px) {
          .desktop-nav {
            display: none !important;
          }
          .desktop-only {
            display: none !important;
          }
          .mobile-only {
            display: flex !important;
          }
        }
      `}</style>
    </>
  );
}
