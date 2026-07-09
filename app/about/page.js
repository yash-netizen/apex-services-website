'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';

const fadeUp = {
  hidden: { opacity: 0, y: 36 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.55, delay: i * 0.1, ease: [0.4, 0, 0.2, 1] } }),
};
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.09 } } };

const SvgIcon = ({ d, size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'block' }}>
    <path d={d} />
  </svg>
);

const WHY_ICONS = [
  'M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z',
  'M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z',
  'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z',
  'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z',
  'M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 11h.01M12 11h.01M15 11h.01M12 14h.01M15 14h.01M9 14h.01M5 20h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v11a2 2 0 002 2z',
];

const whyUs = [
  { iconIdx: 0, title: 'Creativity & Innovation', desc: 'Fresh ideas and innovative solutions on every project so your brand stands out in a competitive market.' },
  { iconIdx: 1, title: 'Quality Assurance', desc: 'State-of-the-art printing technology and meticulous attention to detail deliver superior products that exceed expectations.' },
  { iconIdx: 2, title: 'Client Focus', desc: 'Personalized service focused on understanding your unique needs and goals, every step of the way.' },
  { iconIdx: 3, title: 'Timely Delivery', desc: 'Deadlines matter. Projects are delivered on time without compromising on quality — guaranteed.' },
  { iconIdx: 4, title: 'Value-Driven Pricing', desc: 'Competitive, transparent pricing to help you achieve your marketing goals within budget.' },
];

const stats = [
  { num: '15+', label: 'Years in Business' },
  { num: '500+', label: 'Happy Clients' },
  { num: '10', label: 'Service Categories' },
  { num: '1000+', label: 'Projects Completed' },
];

export default function AboutPage() {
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
          position: 'absolute', right: -80, top: -80, width: 400, height: 400,
          background: 'radial-gradient(circle, rgba(232,114,12,0.2) 0%, transparent 70%)',
          borderRadius: '50%',
        }} />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="section-eyebrow">Our Story</span>
            <h1 style={{ color: '#fff', marginTop: 8, marginBottom: 16 }}>About Apex Services</h1>
            <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '1.1rem', maxWidth: 560 }}>
              A Gurugram family business with decades of expertise in printing, advertising, and brand building.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section style={{ padding: '96px 0 80px', background: 'var(--cream)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 72, alignItems: 'center' }}>
            {/* Left: Story */}
            <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger}>
              <motion.div variants={fadeUp} custom={0}>
                <span className="section-eyebrow">Who We Are</span>
                <h2 style={{ marginTop: 8, marginBottom: 24 }}>Rooted in Family,<br />Driven by Craft</h2>
              </motion.div>
              <motion.p variants={fadeUp} custom={1} style={{ marginBottom: 20, fontSize: '1.05rem' }}>
                Apex Services was founded with a simple belief: every business deserves print and advertising materials that truly represent their brand. What started as a small family venture in Gurugram has grown into a trusted name across Haryana and beyond.
              </motion.p>
              <motion.p variants={fadeUp} custom={2} style={{ marginBottom: 20 }}>
                Led by Ravi Shivam and backed by a passionate team, we bring together creativity, precision, and a personal commitment to every client relationship. We don't just print — we partner with you to build something that lasts.
              </motion.p>
              <motion.p variants={fadeUp} custom={3} style={{ marginBottom: 36 }}>
                From single business cards to full exhibition stall branding, we treat every project — large or small — with the same level of care and craftsmanship that has made us a preferred printing partner for businesses across the region.
              </motion.p>
              <motion.div variants={fadeUp} custom={4}>
                <Link href="/contact" className="btn btn-primary">Work With Us →</Link>
              </motion.div>
            </motion.div>

            {/* Right: Stats grid */}
            <motion.div
              style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={stagger}
            >
              {stats.map((s, i) => (
                <motion.div key={i} variants={fadeUp} custom={i * 0.1}
                  style={{
                    background: i % 2 === 0 ? 'var(--charcoal)' : 'var(--orange)',
                    borderRadius: 'var(--radius-lg)',
                    padding: '40px 32px',
                    display: 'flex', flexDirection: 'column',
                    alignItems: 'flex-start', justifyContent: 'flex-end',
                    aspectRatio: '1',
                    boxShadow: i % 2 === 0 ? 'var(--shadow-md)' : 'var(--shadow-orange)',
                  }}
                  whileHover={{ scale: 1.03 }}
                >
                  <div style={{
                    fontSize: 'clamp(2.2rem, 5vw, 3.2rem)',
                    fontWeight: 900,
                    fontFamily: 'var(--font-serif)',
                    color: '#fff',
                    lineHeight: 1,
                    marginBottom: 8,
                  }}>{s.num}</div>
                  <div style={{
                    fontSize: '0.82rem',
                    fontWeight: 700,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    color: 'rgba(255,255,255,0.7)',
                  }}>{s.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section style={{ background: 'var(--cream-dark)', padding: '80px 0 96px' }}>
        <div className="container">
          <motion.div className="section-heading center mb-12"
            initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <span className="section-eyebrow">Why Choose Us</span>
            <h2>Five Reasons to Partner With Apex</h2>
            <p>Our commitment goes beyond printing — we're invested in your brand's success.</p>
          </motion.div>

          <motion.div
            style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 20 }}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-60px' }}
            variants={stagger}
          >
            {whyUs.map((w, i) => (
              <motion.div key={i} variants={fadeUp} custom={i * 0.08}>
                <div className="why-card">
                  <div className="why-card-icon"><SvgIcon d={WHY_ICONS[w.iconIdx]} size={26} /></div>
                  <h4>{w.title}</h4>
                  <p style={{ marginTop: 10, fontSize: '0.9rem' }}>{w.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: 'var(--charcoal)', padding: '72px 0' }}>
        <div className="container text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 style={{ color: '#fff', marginBottom: 14 }}>Let's Create Together</h2>
            <p style={{ color: 'rgba(255,255,255,0.6)', maxWidth: 440, margin: '0 auto 32px' }}>
              Ready to bring your brand to life? We're just a call or message away.
            </p>
            <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link href="/contact" className="btn btn-primary">Get a Quote →</Link>
              <a href="tel:9810901076" className="btn btn-ghost">Call Us</a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
