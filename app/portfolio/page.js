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
  // ── PRINT (5) ──────────────────────────────────────────────────────────────
  { id: 1,  cat: 'Print', title: 'Trifold Corporate Brochure',   img: '/images/port-print-brochure.png',     bg: '#FFF3E8' },
  { id: 2,  cat: 'Print', title: 'Event Flyers & Posters',       img: '/images/port-print-flyers.png',       bg: '#FFF3E8' },
  { id: 3,  cat: 'Print', title: 'Premium Magazine Print',       img: '/images/port-print-magazine.png',     bg: '#FFF3E8' },
  { id: 4,  cat: 'Print', title: 'Marketing Leaflets Set',       img: '/images/svc-marketing-prints.png',   bg: '#FFF3E8' },
  { id: 5,  cat: 'Print', title: 'Restaurant Menu Printing',     img: '/images/svc-menu-design.png',        bg: '#FFF3E8' },

  // ── BRANDING (5) ───────────────────────────────────────────────────────────
  { id: 6,  cat: 'Branding', title: 'Full Corporate Stationery Suite', img: '/images/svc-branding.png',     bg: '#F0FFF4' },
  { id: 7,  cat: 'Branding', title: 'Premium Business Cards',         img: '/images/print-products.png',    bg: '#F0FFF4' },
  { id: 8,  cat: 'Branding', title: 'Gold Foil Embossed Cards',       img: '/images/svc-advanced.png',      bg: '#F0FFF4' },
  { id: 9,  cat: 'Branding', title: 'Brand Identity Collage',         img: '/images/portfolio-collage.png', bg: '#F0FFF4' },
  { id: 10, cat: 'Branding', title: 'Letterhead & Envelope Set',      img: '/images/port-print-brochure.png', bg: '#F0FFF4' },

  // ── SIGNAGE (5) ────────────────────────────────────────────────────────────
  { id: 11, cat: 'Signage', title: 'LED Channel Letter Board',      img: '/images/svc-led.png',      bg: '#E8F4FF' },
  { id: 12, cat: 'Signage', title: 'Roll-Up Standee Banners',       img: '/images/svc-outdoor.png',  bg: '#E8F4FF' },
  { id: 13, cat: 'Signage', title: 'Outdoor Flex Hoardings',        img: '/images/signage-led.png',  bg: '#E8F4FF' },
  { id: 14, cat: 'Signage', title: 'Illuminated Shop Fascia',       img: '/images/svc-led.png',      bg: '#E8F4FF' },
  { id: 15, cat: 'Signage', title: 'Exhibition Stall Branding',     img: '/images/svc-events.png',   bg: '#E8F4FF' },

  // ── MERCHANDISE (5) ────────────────────────────────────────────────────────
  { id: 16, cat: 'Merchandise', title: 'Custom Branded Mugs & Bottles', img: '/images/svc-merch.png',     bg: '#FFF0F3' },
  { id: 17, cat: 'Merchandise', title: 'Corporate T-Shirt Printing',    img: '/images/merchandise.png',   bg: '#FFF0F3' },
  { id: 18, cat: 'Merchandise', title: 'Corporate Gift Sets',           img: '/images/svc-merch.png',     bg: '#FFF0F3' },
  { id: 19, cat: 'Merchandise', title: 'Branded Tote & Apparel',        img: '/images/merchandise.png',   bg: '#FFF0F3' },
  { id: 20, cat: 'Merchandise', title: 'Event Giveaway Kits',           img: '/images/svc-packaging.png', bg: '#FFF0F3' },

  // ── PACKAGING (5) ──────────────────────────────────────────────────────────
  { id: 21, cat: 'Packaging', title: 'Luxury Kraft Paper Bags',     img: '/images/svc-packaging.png', bg: '#E8FFF9' },
  { id: 22, cat: 'Packaging', title: 'Custom Product Labels',       img: '/images/svc-labels.png',    bg: '#E8FFF9' },
  { id: 23, cat: 'Packaging', title: 'Premium Gift Box Set',        img: '/images/svc-packaging.png', bg: '#E8FFF9' },
  { id: 24, cat: 'Packaging', title: 'Die-Cut Sticker Collection',  img: '/images/svc-labels.png',    bg: '#E8FFF9' },
  { id: 25, cat: 'Packaging', title: 'Eco Kraft Mailer Boxes',      img: '/images/svc-packaging.png', bg: '#E8FFF9' },

  // ── EVENTS (5) ─────────────────────────────────────────────────────────────
  { id: 26, cat: 'Events', title: 'Exhibition Backdrop Print',    img: '/images/svc-events.png',   bg: '#FFF3E8' },
  { id: 27, cat: 'Events', title: 'Conference Stage Banners',     img: '/images/svc-outdoor.png',  bg: '#FFF3E8' },
  { id: 28, cat: 'Events', title: 'Wedding Event Backdrops',      img: '/images/svc-events.png',   bg: '#FFF3E8' },
  { id: 29, cat: 'Events', title: 'Trade Show Stall Branding',    img: '/images/signage-led.png',  bg: '#FFF3E8' },
  { id: 30, cat: 'Events', title: 'Photo Booth & Standee Setup',  img: '/images/svc-outdoor.png',  bg: '#FFF3E8' },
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
                  <Image src={item.img} alt={item.title} fill style={{ objectFit: 'cover' }} sizes="(max-width:768px) 50vw, 33vw" />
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
