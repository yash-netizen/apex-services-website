'use client';
import { useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.12, ease: [0.4, 0, 0.2, 1] } }),
};

const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };

const SvgIcon = ({ d, size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'block' }}>
    <path d={d} />
  </svg>
);

const SERVICE_ICONS = [
  'M9 12h6m-3-3v6M4 6h16M4 10h16M4 14h10M4 18h8',                            // print / document
  'M3 6h18M3 10h18M8 14h8M5 18h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z', // menu
  'M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5',               // branding layers
  'M20 12V22H4V12M22 7H2v5h20V7zM12 22V7M12 7a5 5 0 000-10 5 5 0 000 10', // gift
  'M7 7h10M7 11h10M7 15h6M5 3h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2z', // label
  'M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z',                    // display grid
  'M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8', // packaging box
  'M4 4h16v12H4zM8 20h8M12 16v4',                                            // event / screen
  'M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 3.9 2.4-7.4L2 9.4h7.6z', // advanced / star
  'M9 19V6l12-3v13M9 19c0 1.1-.9 2-2 2s-2-.9-2-2 .9-2 2-2 2 .9 2 2zm12-3c0 1.1-.9 2-2 2s-2-.9-2-2 .9-2 2-2 2 .9 2 2z', // LED / music note
];

const services = [
  { iconIdx: 0, label: 'Marketing & Promotional Prints', desc: 'Brochures, magazines, leaflets, flyers, posters', color: '#FFF3E8', img: '/images/svc-marketing-prints.png' },
  { iconIdx: 1, label: 'Menu Designing & Making', desc: 'Restaurant menus, cafe boards, digital menus', color: '#E8F4FF', img: '/images/svc-menu-design.png' },
  { iconIdx: 2, label: 'Branding & Business Essentials', desc: 'Business cards, letterheads, stationery sets', color: '#F0FFF4', img: '/images/svc-branding.png' },
  { iconIdx: 3, label: 'Custom Merchandising', desc: 'Mugs, t-shirts, bottles, coasters, key rings', color: '#FFF0F3', img: '/images/svc-merch.png' },
  { iconIdx: 4, label: 'Labels & Packaging', desc: 'Stickers, product labels, vinyl printing', color: '#FFF8E8', img: '/images/svc-labels.png' },
  { iconIdx: 5, label: 'Display & Outdoor Advertising', desc: 'Flex printing, signage, roll-up standees', color: '#F3F0FF', img: '/images/svc-outdoor.png' },
  { iconIdx: 6, label: 'Packaging Solutions', desc: 'Paper bags, product packaging, printed boxes', color: '#E8FFF9', img: '/images/svc-packaging.png' },
  { iconIdx: 7, label: 'Event & Exhibition Printing', desc: 'Backdrops, stall branding, conference materials', color: '#FFF3E8', img: '/images/svc-events.png' },
  { iconIdx: 8, label: 'Advanced Printing Options', desc: 'UV, laser cutting, foil stamping, embossing', color: '#F0F8FF', img: '/images/svc-advanced.png' },
  { iconIdx: 9, label: 'LED Boards', desc: 'Illuminated LED signage and display boards', color: '#FFFDE8', img: '/images/svc-led.png' },
];

const WHY_ICONS = [
  'M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z', // creativity / bulb
  'M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z', // quality / badge
  'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z', // customer / people
  'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z', // timely / clock
  'M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 11h.01M12 11h.01M15 11h.01M12 14h.01M15 14h.01M9 14h.01M5 20h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v11a2 2 0 002 2z', // cost / calculator
];

const whyUs = [
  { iconIdx: 0, title: 'Creativity & Innovation', desc: 'Fresh ideas and innovative solutions on every project so your brand stands out in a competitive market.' },
  { iconIdx: 1, title: 'Quality Assurance', desc: 'State-of-the-art printing technology and meticulous attention to detail deliver superior products.' },
  { iconIdx: 2, title: 'Client Focus', desc: 'Personalized service focused on understanding your unique needs and goals, every step of the way.' },
  { iconIdx: 3, title: 'Timely Delivery', desc: 'Deadlines matter — projects delivered on time without ever compromising on quality.' },
  { iconIdx: 4, title: 'Value-Driven Pricing', desc: 'Competitive, transparent pricing to help you achieve your marketing goals within budget.' },
];

function ScrollReveal({ children, delay = 0, className = '' }) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-60px' }}
      custom={delay}
      variants={fadeUp}
    >
      {children}
    </motion.div>
  );
}

export default function HomePage() {
  return (
    <>
      {/* ── HERO ─────────────────────────────────────────── */}
      <section style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        background: 'linear-gradient(135deg, #1A1614 0%, #2E2420 55%, #3D2E1A 100%)',
        overflow: 'hidden',
        paddingTop: 'var(--nav-h)',
      }}>
        {/* Background pattern */}
        <div style={{
          position: 'absolute', inset: 0, opacity: 0.04,
          backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
          backgroundSize: '40px 40px',
        }} />
        {/* Orange glow blob */}
        <div style={{
          position: 'absolute', right: '-100px', top: '10%',
          width: '600px', height: '600px',
          background: 'radial-gradient(circle, rgba(232,114,12,0.22) 0%, transparent 70%)',
          borderRadius: '50%',
        }} />
        <div style={{
          position: 'absolute', left: '-80px', bottom: '10%',
          width: '400px', height: '400px',
          background: 'radial-gradient(circle, rgba(232,114,12,0.1) 0%, transparent 70%)',
          borderRadius: '50%',
        }} />

        <div className="container" style={{ position: 'relative', zIndex: 1, padding: '80px clamp(1rem,4vw,2rem)' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center' }}>
            {/* Left: Text */}
            <motion.div initial="hidden" animate="show" variants={stagger}>
              <motion.div variants={fadeUp} custom={0}>
                <span className="section-eyebrow">Gurugram's Premier Print Studio</span>
              </motion.div>
              <motion.h1 variants={fadeUp} custom={1} style={{ color: '#fff', marginBottom: 24, lineHeight: 1.1 }}>
                Where Brands <br />
                <span style={{ color: 'var(--orange)' }}>Come to Life</span>
              </motion.h1>
              <motion.p variants={fadeUp} custom={2} style={{ color: 'rgba(255,255,255,0.65)', fontSize: '1.1rem', maxWidth: 480, marginBottom: 36 }}>
                Comprehensive advertising and printing solutions — from brochures and LED boards to custom merchandise and event branding. Quality that speaks for itself.
              </motion.p>
              <motion.div variants={fadeUp} custom={3} style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
                <Link href="/contact" className="btn btn-primary">Get a Free Quote →</Link>
                <Link href="/services" className="btn btn-ghost">Explore Services</Link>
              </motion.div>
            </motion.div>

            {/* Right: Product Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92, x: 40 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.4, 0, 0.2, 1] }}
              style={{ position: 'relative' }}
            >
              <div style={{
                borderRadius: 24,
                overflow: 'hidden',
                boxShadow: '0 32px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(232,114,12,0.2)',
                position: 'relative',
              }}>
                <Image
                  src="/images/portfolio-collage.png"
                  alt="Premium branded print materials"
                  width={600} height={500}
                  style={{ objectFit: 'cover', width: '100%', height: 'auto' }}
                  priority
                />
                {/* Floating badge */}
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
                  style={{
                    position: 'absolute', bottom: 24, left: 24,
                    background: 'rgba(232,114,12,0.95)',
                    backdropFilter: 'blur(10px)',
                    borderRadius: 14,
                    padding: '14px 20px',
                    color: '#fff',
                  }}
                >
                  <div style={{ fontSize: '1.5rem', fontWeight: 900, fontFamily: 'var(--font-serif)' }}>10+</div>
                  <div style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase' }}>Service Categories</div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom wave */}
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0 }}>
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 60L1440 60L1440 20C1200 60 800 0 400 40C200 55 0 30 0 30L0 60Z" fill="#FBF7F2" />
          </svg>
        </div>
      </section>

      {/* ── TRUST STRIP ──────────────────────────────────── */}
      <section className="trust-strip">
        <div className="container">
          <div className="trust-items">
            {[
              { d: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z', num: '15+', label: 'Years Experience' },
              { d: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z', num: '500+', label: 'Happy Clients' },
              { d: 'M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10', num: '10', label: 'Service Categories' },
              { d: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z', num: 'GSTIN', label: 'Registered Business' },
            ].map((t, i) => (
              <motion.div key={i} className="trust-item"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="trust-item-icon">
                  <SvgIcon d={t.d} size={24} />
                </div>
                <div className="trust-item-text">
                  <strong>{t.num}</strong>
                  <span>{t.label}</span>
                </div>
                {i < 3 && <div className="trust-divider" />}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES GRID ────────────────────────────────── */}
      <section className="py-24" style={{ background: 'var(--cream)' }}>
        <div className="container">
          <ScrollReveal className="section-heading center mb-12">
            <span className="section-eyebrow">What We Offer</span>
            <h2>Our Services</h2>
            <p>From concept to creation — 10 comprehensive categories covering all your printing and advertising needs.</p>
          </ScrollReveal>

          <motion.div
            className="services-grid-5"
            style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 20 }}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-80px' }}
            variants={stagger}
          >
            {services.map((s, i) => (
              <motion.div key={i} variants={fadeUp} custom={i * 0.05} style={{ display: 'flex' }}>
                <Link href="/services" style={{ display: 'flex', width: '100%' }}>
                  <div className="service-card" style={{ width: '100%' }}>
                    {/* Image area */}
                    <div className="service-card-img-placeholder" style={{ background: s.color, position: 'relative', overflow: 'hidden' }}>
                      <Image
                        src={s.img}
                        alt={s.label}
                        fill
                        style={{ objectFit: 'cover', transition: 'transform 0.5s ease' }}
                        className="service-card-photo"
                        sizes="(max-width: 768px) 50vw, 20vw"
                      />
                      {/* gradient overlay + icon badge */}
                      <div style={{
                        position: 'absolute', inset: 0,
                        background: 'linear-gradient(to top, rgba(26,22,20,0.55) 0%, transparent 55%)',
                      }} />
                      <div style={{
                        position: 'absolute', bottom: 10, left: 10,
                        background: 'var(--orange)',
                        borderRadius: 8,
                        width: 36, height: 36,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        color: '#fff',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.25)',
                      }}>
                        <SvgIcon d={SERVICE_ICONS[s.iconIdx]} size={18} />
                      </div>
                    </div>
                    <div className="service-card-body">
                      <h4>{s.label}</h4>
                      <p style={{ fontSize: '0.88rem', marginTop: 6 }}>{s.desc}</p>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>

          <div className="text-center mt-6" style={{ marginTop: 40 }}>
            <Link href="/services" className="btn btn-outline">View All Services →</Link>
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE US ─────────────────────────────────── */}
      <section className="py-24" style={{ background: 'var(--charcoal)', position: 'relative', overflow: 'hidden' }}>
        <div style={{
          position: 'absolute', right: -100, top: -100,
          width: 500, height: 500,
          background: 'radial-gradient(circle, rgba(232,114,12,0.12) 0%, transparent 70%)',
          borderRadius: '50%',
        }} />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <ScrollReveal className="section-heading center mb-12">
            <span className="section-eyebrow">Why Apex Services</span>
            <h2 style={{ color: '#fff' }}>Built on Quality & Trust</h2>
            <p style={{ color: 'rgba(255,255,255,0.6)' }}>Five pillars that make us Gurugram's most reliable printing partner.</p>
          </ScrollReveal>

          <motion.div
            className="why-grid-5"
            style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 20 }}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-80px' }}
            variants={stagger}
          >
            {whyUs.map((w, i) => (
              <motion.div key={i} variants={fadeUp} custom={i * 0.07} style={{ display: 'flex' }}>
                <div className="why-card" style={{ width: '100%' }}>
                  <div className="why-card-icon"><SvgIcon d={WHY_ICONS[w.iconIdx]} size={26} /></div>
                  <h4>{w.title}</h4>
                  <p style={{ marginTop: 8 }}>{w.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── PORTFOLIO PREVIEW ─────────────────────────────── */}
      <section className="py-24">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 40, flexWrap: 'wrap', gap: 16 }}>
            <ScrollReveal className="section-heading">
              <span className="section-eyebrow">Our Work</span>
              <h2>Featured Portfolio</h2>
            </ScrollReveal>
            <Link href="/portfolio" className="btn btn-outline">View All →</Link>
          </div>

          <motion.div
            style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={stagger}
          >
            {[
              { img: '/images/print-products.png', title: 'Marketing Prints', cat: 'Print' },
              { img: '/images/signage-led.png', title: 'LED & Outdoor Signage', cat: 'Signage' },
              { img: '/images/merchandise.png', title: 'Custom Merchandise', cat: 'Merchandise' },
            ].map((item, i) => (
              <motion.div key={i} variants={fadeUp} custom={i * 0.1}>
                <div className="portfolio-item">
                  <Image src={item.img} alt={item.title} fill style={{ objectFit: 'cover' }} />
                  <div className="portfolio-overlay">
                    <div>
                      <span>{item.cat}</span>
                      <h4>{item.title}</h4>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── CTA BANNER ────────────────────────────────────── */}
      <section style={{
        background: 'linear-gradient(135deg, var(--orange-dark), var(--orange), var(--orange-light))',
        padding: '80px 0',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', inset: 0, opacity: 0.06,
          backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
          backgroundSize: '32px 32px',
        }} />
        <div className="container text-center" style={{ position: 'relative', zIndex: 1 }}>
          <ScrollReveal>
            <h2 style={{ color: '#fff', marginBottom: 16 }}>Ready to Elevate Your Brand?</h2>
            <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '1.1rem', maxWidth: 500, margin: '0 auto 36px' }}>
              Get a free quote today. We'll bring your vision to life — fast, sharp, and within budget.
            </p>
            <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link href="/contact" className="btn" style={{ background: '#fff', color: 'var(--orange)', borderColor: '#fff', fontWeight: 800 }}>
                Get a Free Quote →
              </Link>
              <a href="tel:9810961076" className="btn btn-ghost">+91 98109 61076</a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
