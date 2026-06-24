'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useLocale } from '@/lib/i18n/LocaleProvider';
import { ArrowLeft, ArrowRight, FileText, Sparkles } from 'lucide-react';
import Link from 'next/link';

export default function HeroSection() {
  const { t, isRTL } = useLocale();
  const Arrow = isRTL ? ArrowLeft : ArrowRight;

  return (
    <section
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
      }}
    >
      {/* Background */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(160deg, #001A0D 0%, #002E17 15%, #006633 40%, #009966 65%, #006633 85%, #001A0D 100%)',
        zIndex: 0,
      }} />

      {/* Animated gradient orbs */}
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute', top: '-20%', right: '-10%',
          width: 600, height: 600, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(0,153,102,0.3) 0%, transparent 70%)',
          zIndex: 0,
        }}
      />
      <motion.div
        animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        style={{
          position: 'absolute', bottom: '-15%', left: '-5%',
          width: 500, height: 500, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(212,175,55,0.2) 0%, transparent 70%)',
          zIndex: 0,
        }}
      />

      {/* Islamic Pattern Overlay */}
      <div className="islamic-pattern" style={{ position: 'absolute', inset: 0, zIndex: 1 }} />

      {/* Star/Crescent decorative element */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 120, repeat: Infinity, ease: 'linear' }}
        style={{
          position: 'absolute', top: '10%', left: '5%',
          width: 200, height: 200, opacity: 0.06, zIndex: 1,
        }}
      >
        <svg viewBox="0 0 200 200" fill="white">
          <path d="M100 10L115 75H180L125 110L140 175L100 140L60 175L75 110L20 75H85Z" />
        </svg>
      </motion.div>

      {/* Content */}
      <div className="container" style={{ position: 'relative', zIndex: 2, paddingTop: '6rem', paddingBottom: '4rem' }}>
        <div style={{ maxWidth: 800, margin: '0 auto', textAlign: 'center' }}>
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
              padding: '0.5rem 1.5rem',
              borderRadius: 'var(--radius-full)',
              background: 'rgba(255,255,255,0.1)',
              border: '1px solid rgba(255,255,255,0.2)',
              color: 'rgba(255,255,255,0.9)',
              fontSize: '0.85rem',
              fontWeight: 600,
              backdropFilter: 'blur(10px)',
            }}>
              <Sparkles size={16} style={{ color: 'var(--accent)' }} />
              {t.hero.badge}
            </span>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            style={{
              color: '#FFFFFF',
              fontSize: 'clamp(1.75rem, 5vw, 3.25rem)',
              fontWeight: 800,
              lineHeight: 1.25,
              marginTop: '1.5rem',
              marginBottom: '0.5rem',
              textShadow: '0 2px 20px rgba(0,0,0,0.2)',
            }}
          >
            {t.hero.title}
          </motion.h1>

          {/* Subtitle */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            style={{
              fontSize: 'clamp(1.25rem, 3vw, 2rem)',
              fontWeight: 700,
              marginBottom: '1.5rem',
            }}
          >
            <span style={{
              background: 'linear-gradient(135deg, var(--accent), var(--accent-light))',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              {t.hero.subtitle}
            </span>
          </motion.div>

          {/* Arch Divider */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <div style={{
              width: 60, height: 30, margin: '0 auto 1.5rem',
              position: 'relative',
            }}>
              <div style={{
                width: 60, height: 30,
                borderRadius: '30px 30px 0 0',
                border: '2px solid rgba(212,175,55,0.5)',
                borderBottom: 'none',
              }} />
              <span style={{
                position: 'absolute', bottom: -6, left: '50%',
                transform: 'translateX(-50%)',
                color: 'var(--accent)',
                fontSize: '0.6rem',
              }}>✦</span>
            </div>
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            style={{
              color: 'rgba(255,255,255,0.8)',
              fontSize: 'clamp(0.9rem, 1.5vw, 1.1rem)',
              maxWidth: 640,
              margin: '0 auto 2.5rem',
              lineHeight: 1.9,
            }}
          >
            {t.hero.description}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}
          >
            <Link href="/portal/login" className="btn btn-accent btn-lg" style={{ gap: '0.5rem' }}>
              {t.hero.cta}
              <Arrow size={18} />
            </Link>
            <Link href="/documents" className="btn btn-lg" style={{
              background: 'rgba(255,255,255,0.1)',
              color: '#fff',
              border: '1.5px solid rgba(255,255,255,0.3)',
              backdropFilter: 'blur(10px)',
              gap: '0.5rem',
            }}>
              <FileText size={18} />
              {t.hero.ctaSecondary}
            </Link>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            style={{
              marginTop: '4rem',
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem',
            }}
          >
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                width: 24, height: 40, borderRadius: 12,
                border: '2px solid rgba(255,255,255,0.3)',
                display: 'flex', justifyContent: 'center', paddingTop: 6,
              }}
            >
              <motion.div
                animate={{ opacity: [1, 0.3, 1], y: [0, 12, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                style={{
                  width: 3, height: 8, borderRadius: 2,
                  background: 'rgba(255,255,255,0.6)',
                }}
              />
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0,
        height: 120,
        background: 'linear-gradient(transparent, var(--bg-primary))',
        zIndex: 2,
      }} />
    </section>
  );
}
