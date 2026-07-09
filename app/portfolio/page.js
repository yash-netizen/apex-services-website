'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';

const categories = ['All', 'Print', 'Branding', 'Signage', 'Merchandise', 'Packaging', 'Events'];

const SvgIcon = ({ d, size = 36 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'block' }}>
    <path d={d} />
  </svg>
);

const PORTFOLIO_ICONS = {
  print:     'M9 12h6m-3-3v6M4 6h16M4 10h16M4 14h10M4 18h8',
  packaging: 'M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8',
  display:   'M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z',
  events:    'M4 4h16v12H4zM8 20h8M12 16v4',
  branding:  'M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5',
  merch:     'M20 12V22H4V12M22 7H2v5h20V7zM12 22V7M12 7a5 5 0 000-10 5 5 0 000 10',
  label:     'M7 7h10M7 11h10M7 15h6M5 3h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2z',
  advanced:  'M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 3.9 2.4-7.4L2 9.4h7.6z',
};

const portfolioItems = [
  { id: 1, cat: 'Print', title: 'Marketing Brochures Set', img: '/images/print-products.png', bg: '#FFF3E8' },
  { id: 2, cat: 'Signage', title: 'LED & Outdoor Displays', img: '/images/signage-led.png', bg: '#E8F4FF' },
  { id: 3, cat: 'Merchandise', title: 'Custom Brand Merchandise', img: '/images/merchandise.png', bg: '#FFF0F3' },
  { id: 4, cat: 'Branding', title: 'Premium Stationery Suite', img: '/images/portfolio-collage.png', bg: '#F0FFF4' },
  { id: 5, cat: 'Print', title: 'Event Flyers & Posters', img: null, bg: '#FFF8E8', iconKey: 'print' },
  { id: 6, cat: 'Packaging', title: 'Luxury Packaging Boxes', img: null, bg: '#E8FFF9', iconKey: 'packaging' },
  { id: 7, cat: 'Signage', title: 'Exhibition Stall Branding', img: null, bg: '#F3F0FF', iconKey: 'display' },
  { id: 8, cat: 'Events', title: 'Wedding Event Backdrops', img: null, bg: '#FFF3E8', iconKey: 'events' },
  { id: 9, cat: 'Branding', title: 'Business Card Collection', img: null, bg: '#F0F8FF', iconKey: 'branding' },
  { id: 10, cat: 'Merchandise', title: 'Corporate Gift Sets', img: null, bg: '#FFFDE8', iconKey: 'merch' },
  { id: 11, cat: 'Packaging', title: 'Product Label Designs', img: null, bg: '#FFF0F3', iconKey: 'label' },
  { id: 12, cat: 'Events', title: 'Conference Materials', img: null, bg: '#E8F4FF', iconKey: 'advanced' },
];

export default function PortfolioPage() {
  const [active, setActive] = useState('All');

  const filtered = active === 'All' ? portfolioItems : portfolioItems.filter(p => p.cat === active);

  return (
    <>
      {/* Header */}
      <section style={{
        background: 'linear-gradient(135deg, #1A1614 0%, #2E2420 60%, #3D2E1A 100%)',
        padding: 'calc(var(--nav-h) + 60px) 0 80px',
        clipPath: 'polygon(0 0, 100% 0, 100% 88%, 0 100%)',
        marginBottom: -48,
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', left: -80, bottom: -80, width: 400, height: 400,
          background: 'radial-gradient(circle, rgba(232,114,12,0.18) 0%, transparent 70%)',
          borderRadius: '50%',
        }} />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="section-eyebrow">Our Work</span>
            <h1 style={{ color: '#fff', marginTop: 8, marginBottom: 16 }}>Portfolio</h1>
            <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '1.1rem', maxWidth: 540 }}>
              A showcase of print, design, signage, and branding work — built to make brands stand out.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Grid */}
      <section style={{ padding: '80px 0 100px', background: 'var(--cream)' }}>
        <div className="container">
          {/* Filter tabs */}
          <div className="filter-tabs">
            {categories.map(cat => (
              <button
                key={cat}
                className={`filter-tab${active === cat ? ' active' : ''}`}
                onClick={() => setActive(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <motion.div className="portfolio-grid" layout>
            <AnimatePresence>
              {filtered.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.35 }}
                  className="portfolio-item"
                  style={{ background: item.bg }}
                >
                  {item.img ? (
                    <Image src={item.img} alt={item.title} fill style={{ objectFit: 'cover' }} />
                  ) : (
                    <div className="portfolio-item-placeholder" style={{ background: item.bg, position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--orange)' }}>
                      <SvgIcon d={PORTFOLIO_ICONS[item.iconKey]} size={48} />
                    </div>
                  )}
                  <div className="portfolio-overlay">
                    <div>
                      <span>{item.cat}</span>
                      <h4>{item.title}</h4>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: 'var(--orange)', padding: '72px 0' }}>
        <div className="container text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 style={{ color: '#fff', marginBottom: 14 }}>Like What You See?</h2>
            <p style={{ color: 'rgba(255,255,255,0.8)', maxWidth: 440, margin: '0 auto 32px' }}>
              Let's create something remarkable for your brand too.
            </p>
            <Link href="/contact" className="btn" style={{ background: '#fff', color: 'var(--orange)', fontWeight: 800 }}>
              Start Your Project →
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
