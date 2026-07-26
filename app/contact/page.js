'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';

const services = [
  'Marketing & Promotional Prints',
  'Menu Designing & Making',
  'Branding & Business Essentials',
  'Custom Merchandising',
  'Labels & Packaging',
  'Display & Outdoor Advertising',
  'Packaging Solutions',
  'Event & Exhibition Printing',
  'Advanced Printing Options',
  'LED Boards',
  'Other / Not Listed',
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.55, delay: i * 0.09, ease: [0.4, 0, 0.2, 1] } }),
};
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', service: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = e => {
    e.preventDefault();
    setSubmitted(true);
  };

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
          position: 'absolute', left: -60, top: -60, width: 360, height: 360,
          background: 'radial-gradient(circle, rgba(232,114,12,0.18) 0%, transparent 70%)',
          borderRadius: '50%',
        }} />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="section-eyebrow">Reach Out</span>
            <h1 style={{ color: '#fff', marginTop: 8, marginBottom: 16 }}>Contact Us</h1>
            <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '1.1rem', maxWidth: 540 }}>
              Ready to get started? Send us a message or give us a call — we respond fast.
            </p>
          </motion.div>
        </div>
      </section>

      <section style={{ padding: '96px 0 100px', background: 'var(--cream)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: 60, alignItems: 'start' }}>

            {/* Left: Contact Info */}
            <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger}>
              <motion.div variants={fadeUp} custom={0}>
                <span className="section-eyebrow">Get In Touch</span>
                <h2 style={{ marginTop: 8, marginBottom: 24 }}>Let's Talk About Your Project</h2>
                <p style={{ marginBottom: 40, fontSize: '1.02rem' }}>
                  Whether you need a single brochure or a complete brand overhaul, we're here to help. Fill out the form or reach us directly.
                </p>
              </motion.div>

              {[
                {
                  svg: <svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>,
                  label: 'Location', val: 'Based in Gurugram, Haryana\nPan India Services'
                },
                {
                  svg: <svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>,
                  label: 'Phone', val: '+91 98109 61076', href: 'tel:9810961076'
                },
                {
                  svg: <svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>,
                  label: 'Email', val: 'apexservices.ravi@gmail.com', href: 'mailto:apexservices.ravi@gmail.com'
                },
                {
                  svg: <svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>,
                  label: 'GSTIN', val: '06AAQPM3256N2Z3'
                },
              ].map((c, i) => (
                <motion.div key={i} variants={fadeUp} custom={i + 1}
                  style={{
                    display: 'flex', gap: 16, alignItems: 'flex-start',
                    marginBottom: 24,
                    background: '#fff',
                    borderRadius: 'var(--radius-md)',
                    padding: '20px 22px',
                    boxShadow: 'var(--shadow-sm)',
                    border: '1px solid rgba(26,22,20,0.05)',
                  }}
                >
                  <div style={{
                    width: 44, height: 44, background: 'var(--orange-pale)',
                    borderRadius: 'var(--radius-sm)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'var(--orange)',
                    flexShrink: 0,
                  }}>{c.svg}</div>
                  <div>
                    <div style={{ fontSize: '0.72rem', fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: 4 }}>{c.label}</div>
                    {c.href
                      ? <a href={c.href} style={{ color: 'var(--orange)', fontWeight: 600, fontSize: '0.95rem' }}>{c.val}</a>
                      : <p style={{ color: 'var(--text-primary)', fontWeight: 500, fontSize: '0.95rem', whiteSpace: 'pre-line' }}>{c.val}</p>
                    }
                  </div>
                </motion.div>
              ))}

              <motion.div variants={fadeUp} custom={5}
                style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden', boxShadow: 'var(--shadow-md)', marginTop: 8 }}>
                <iframe
                  title="Gurugram, Haryana"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d112076.30885208327!2d76.9294718!3d28.4594965!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d19d582e38859%3A0x2cf5fe8e5c64b1e!2sGurugram%2C%20Haryana!5e0!3m2!1sen!2sin!4v1720000000001"
                  width="100%"
                  height="240"
                  style={{ border: 0, display: 'block' }}
                  allowFullScreen=""
                  loading="lazy"
                />
              </motion.div>
            </motion.div>

            {/* Right: Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              style={{
                background: '#fff',
                borderRadius: 'var(--radius-xl)',
                padding: '48px 40px',
                boxShadow: 'var(--shadow-lg)',
                border: '1px solid rgba(26,22,20,0.06)',
              }}
            >
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  style={{ textAlign: 'center', padding: '40px 0' }}
                >
                  <div style={{ fontSize: '4rem', marginBottom: 20 }}>🎉</div>
                  <h3 style={{ marginBottom: 12 }}>Message Sent!</h3>
                  <p>Thank you! We'll get back to you within 24 hours.</p>
                  <button className="btn btn-primary" style={{ marginTop: 28 }} onClick={() => setSubmitted(false)}>
                    Send Another
                  </button>
                </motion.div>
              ) : (
                <>
                  <h3 style={{ marginBottom: 6 }}>Request a Quote</h3>
                  <p style={{ fontSize: '0.9rem', marginBottom: 32 }}>Fill in the details and we'll get back to you shortly.</p>

                  <form onSubmit={handleSubmit}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 20px' }}>
                      <div className="form-group">
                        <label className="form-label">Full Name *</label>
                        <input className="form-input" name="name" value={form.name} onChange={handleChange} placeholder="Your name" required />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Phone *</label>
                        <input className="form-input" name="phone" value={form.phone} onChange={handleChange} placeholder="+91 XXXXX XXXXX" required />
                      </div>
                    </div>

                    <div className="form-group">
                      <label className="form-label">Email Address</label>
                      <input className="form-input" type="email" name="email" value={form.email} onChange={handleChange} placeholder="your@email.com" />
                    </div>

                    <div className="form-group">
                      <label className="form-label">Service Interested In *</label>
                      <select className="form-select" name="service" value={form.service} onChange={handleChange} required>
                        <option value="">Select a service...</option>
                        {services.map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>

                    <div className="form-group">
                      <label className="form-label">Message</label>
                      <textarea className="form-textarea" name="message" value={form.message} onChange={handleChange}
                        placeholder="Tell us about your project — quantity, size, deadline, any special requirements..." />
                    </div>

                    <motion.button
                      type="submit"
                      className="btn btn-primary"
                      style={{ width: '100%', justifyContent: 'center', fontSize: '1rem', padding: '16px' }}
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                    >
                      Send Message →
                    </motion.button>
                  </form>
                </>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
