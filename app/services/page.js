'use client';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';

const fadeUp = {
  hidden: { opacity: 0, y: 36 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.55, delay: i * 0.1, ease: [0.4, 0, 0.2, 1] } }),
};
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };

const SvgIcon = ({ d, size = 36 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'block' }}>
    <path d={d} />
  </svg>
);

const SERVICE_ICONS = [
  'M9 12h6m-3-3v6M4 6h16M4 10h16M4 14h10M4 18h8',
  'M3 6h18M3 10h18M8 14h8M5 18h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
  'M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5',
  'M20 12V22H4V12M22 7H2v5h20V7zM12 22V7M12 7a5 5 0 000-10 5 5 0 000 10',
  'M7 7h10M7 11h10M7 15h6M5 3h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2z',
  'M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z',
  'M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8',
  'M4 4h16v12H4zM8 20h8M12 16v4',
  'M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 3.9 2.4-7.4L2 9.4h7.6z',
  'M9 19V6l12-3v13M9 19c0 1.1-.9 2-2 2s-2-.9-2-2 .9-2 2-2 2 .9 2 2zm12-3c0 1.1-.9 2-2 2s-2-.9-2-2 .9-2 2-2 2 .9 2 2z',
];

const services = [
  {
    iconIdx: 0, color: '#FFF3E8', tag: '01', img: '/images/svc-marketing-prints.png',
    title: 'Marketing & Promotional Prints',
    desc: 'High-impact printed materials to help your business communicate clearly and convert customers.',
    items: ['Brochures', 'Magazines', 'Leaflets', 'Flyers', 'Pamphlets', 'Posters'],
  },
  {
    iconIdx: 1, color: '#E8F4FF', tag: '02', img: '/images/svc-menu-design.png',
    title: 'Menu Designing & Making',
    desc: 'Beautiful, durable menus that enhance your dining experience and reinforce your restaurant brand.',
    items: ['Restaurant Menus', 'Café Board Menus', 'Laminated Menus', 'Spiral-Bound Menus', 'Digital Menus', 'Table Tent Cards'],
  },
  {
    iconIdx: 2, color: '#F0FFF4', tag: '03', img: '/images/svc-branding.png',
    title: 'Branding & Business Essentials',
    desc: 'First impressions matter. Build a cohesive brand identity with premium printed essentials.',
    items: ['Business Cards', 'Envelopes', 'Letterheads', 'Notepads', 'Folders', 'Complete Stationery Sets'],
  },
  {
    iconIdx: 3, color: '#FFF0F3', tag: '04', img: '/images/svc-merch.png',
    title: 'Custom Merchandising',
    desc: 'Branded gifts and giveaways that keep your brand top-of-mind long after the event.',
    items: ['Custom Mugs', 'Printed T-Shirts', 'Branded Bottles', 'Coasters', 'Key Rings', 'Corporate Gift Sets'],
  },
  {
    iconIdx: 4, color: '#FFF8E8', tag: '05', img: '/images/svc-labels.png',
    title: 'Labels & Packaging',
    desc: 'Make your products stand out on shelves with eye-catching labels and packaging.',
    items: ['Product Stickers', 'Product Labels', 'Vinyl Printing', 'Die-Cut Stickers', 'Barcode Labels', 'Custom Shape Labels'],
  },
  {
    iconIdx: 5, color: '#F3F0FF', tag: '06', img: '/images/svc-outdoor.png',
    title: 'Display & Outdoor Advertising',
    desc: 'Large-format solutions that grab attention outdoors and at point-of-sale.',
    items: ['Flex Printing', 'One Way Vision', 'Sunpack Boards', 'Sunboard Cutouts', 'Roll-up Standees', 'Danglers & Signage'],
  },
  {
    iconIdx: 6, color: '#E8FFF9', tag: '07', img: '/images/svc-packaging.png',
    title: 'Packaging Solutions',
    desc: 'Premium packaging that protects your product and reinforces your brand identity.',
    items: ['Printed Paper Bags', 'Product Boxes', 'Kraft Packaging', 'Luxury Gift Boxes', 'Eco-Friendly Packaging', 'Custom Inserts'],
  },
  {
    iconIdx: 7, color: '#FFF3E8', tag: '08', img: '/images/svc-events.png',
    title: 'Event & Exhibition Printing',
    desc: 'Make your events unforgettable with large-format, high-quality event print materials.',
    items: ['Event Backdrops', 'Exhibition Stall Branding', 'Wedding/Party Prints', 'Conference Materials', 'Stage Banners', 'Photo Booths'],
  },
  {
    iconIdx: 8, color: '#F0F8FF', tag: '09', img: '/images/svc-advanced.png',
    title: 'Advanced Printing Options',
    desc: 'Premium finishing techniques that add a luxury touch and make your prints truly shine.',
    items: ['UV Printing', 'Laser Cutting & Engraving', 'Embossing', 'Foil Stamping', 'Matte / Gloss Finishes', 'Textured Finishes'],
  },
  {
    iconIdx: 9, color: '#FFFDE8', tag: '10', img: '/images/svc-led.png',
    title: 'LED Boards',
    desc: 'Illuminate your brand 24/7 with vibrant, energy-efficient LED signage that never goes unnoticed.',
    items: ['Backlit LED Boards', 'Neon-Effect Signage', 'Channel Letters', 'Scrolling LED Displays', 'Indoor LED Panels', 'Outdoor LED Hoardings'],
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Page Header */}
      <section style={{
        background: 'linear-gradient(135deg, #1A1614 0%, #2E2420 60%, #3D2E1A 100%)',
        padding: 'calc(var(--nav-h) + 60px) 0 80px',
        position: 'relative',
        overflow: 'hidden',
        clipPath: 'polygon(0 0, 100% 0, 100% 88%, 0 100%)',
        marginBottom: -48,
      }}>
        <div style={{
          position: 'absolute', right: -80, top: -80, width: 480, height: 480,
          background: 'radial-gradient(circle, rgba(232,114,12,0.2) 0%, transparent 70%)',
          borderRadius: '50%',
        }} />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="section-eyebrow">What We Do</span>
            <h1 style={{ color: '#fff', marginTop: 8, marginBottom: 16 }}>Our Services</h1>
            <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '1.1rem', maxWidth: 560 }}>
              10 comprehensive service categories — everything your brand needs to stand out.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services List */}
      <section style={{ padding: '80px 0 100px', background: 'var(--cream)' }}>
        <div className="container">
          <motion.div
            style={{ display: 'flex', flexDirection: 'column', gap: 32 }}
            initial="hidden"
            animate="show"
            variants={stagger}
          >
            {services.map((s, i) => (
              <motion.div key={i} variants={fadeUp} custom={i * 0.05}
                style={{
                  background: '#fff',
                  borderRadius: 'var(--radius-lg)',
                  padding: 0,
                  overflow: 'hidden',
                  boxShadow: 'var(--shadow-sm)',
                  border: '1px solid rgba(26,22,20,0.06)',
                  display: 'grid',
                  gridTemplateColumns: '280px 1fr',
                  transition: 'all var(--transition)',
                }}
                whileHover={{ boxShadow: '0 8px 40px rgba(232,114,12,0.12)', y: -2 }}
              >
                {/* Left image panel */}
                <div style={{
                  position: 'relative',
                  width: 280,
                  flexShrink: 0,
                  overflow: 'hidden',
                  borderRight: '1px solid rgba(26,22,20,0.05)',
                  minHeight: 200,
                  background: s.color,
                }}>
                  <Image
                    src={s.img}
                    alt={s.title}
                    fill
                    style={{ objectFit: 'cover', transition: 'transform 0.5s ease' }}
                    className="svc-panel-photo"
                    sizes="280px"
                  />
                  {/* dark gradient at bottom for badge readability */}
                  <div style={{
                    position: 'absolute', inset: 0,
                    background: 'linear-gradient(to top, rgba(26,22,20,0.6) 0%, transparent 50%)',
                  }} />
                  {/* tag badge */}
                  <div style={{
                    position: 'absolute', bottom: 14, left: 14,
                    background: 'var(--orange)',
                    color: '#fff',
                    fontWeight: 800,
                    fontSize: '0.72rem',
                    letterSpacing: '0.1em',
                    padding: '4px 12px',
                    borderRadius: 100,
                  }}>
                    {s.tag}
                  </div>
                </div>

                {/* Right content */}
                <div style={{ padding: '36px 40px' }}>
                  <h3 style={{ marginBottom: 10 }}>{s.title}</h3>
                  <p style={{ marginBottom: 24, maxWidth: 520 }}>{s.desc}</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 28 }}>
                    {s.items.map(item => (
                      <span key={item} style={{
                        background: 'var(--cream)',
                        border: '1px solid var(--cream-dark)',
                        borderRadius: 100,
                        padding: '5px 14px',
                        fontSize: '0.82rem',
                        fontWeight: 600,
                        color: 'var(--text-secondary)',
                      }}>
                        {item}
                      </span>
                    ))}
                  </div>
                  <Link href="/contact" className="btn btn-primary" style={{ padding: '10px 24px', fontSize: '0.88rem' }}>
                    Request a Quote →
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section style={{ background: 'var(--charcoal)', padding: '72px 0' }}>
        <div className="container text-center">
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 style={{ color: '#fff', marginBottom: 14 }}>Don't See What You Need?</h2>
            <p style={{ color: 'rgba(255,255,255,0.6)', maxWidth: 480, margin: '0 auto 32px' }}>
              We handle custom projects too. Contact us and we'll work something out.
            </p>
            <Link href="/contact" className="btn btn-primary">Talk to Us →</Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
