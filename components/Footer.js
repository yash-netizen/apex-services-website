import Link from 'next/link';
import Image from 'next/image';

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
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand */}
          <div className="footer-brand">
            <div className="logo-row">
              <Image
                src="/images/logo.png"
                alt="Apex Services Icon"
                width={42}
                height={42}
                style={{ objectFit: 'contain' }}
              />
              <Image
                src="/images/logo-name.png"
                alt="Apex Services"
                width={140}
                height={24}
                style={{ objectFit: 'contain', filter: 'brightness(0) invert(1)' }}
              />
            </div>
            <p>
              Based in Gurugram, Haryana — delivering premium advertising and printing solutions across India.
            </p>
            <div className="gstin">GSTIN: 06AAQPM3256N2Z3</div>
          </div>

          {/* Quick Links */}
          <div>
            <h5>Quick Links</h5>
            <ul>
              {['Home', 'Services', 'Portfolio', 'About', 'Contact'].map(p => (
                <li key={p}>
                  <Link href={p === 'Home' ? '/' : `/${p.toLowerCase()}`}>{p}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h5>Services</h5>
            <ul>
              {services.slice(0, 6).map(s => (
                <li key={s}><Link href="/services">{s}</Link></li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="footer-contact">
            <h5>Contact</h5>
            <p>Based in Gurugram, Haryana</p>
            <p>Pan India Services</p>
            <p><a href="tel:9810961076">+91 98109 61076</a></p>
            <p><a href="mailto:apexservices.ravi@gmail.com">apexservices.ravi@gmail.com</a></p>
          </div>
        </div>

        <div className="footer-bar">
          <span>© {new Date().getFullYear()} Apex Services. All rights reserved.</span>
          <span>Gurugram · Pan India</span>
        </div>
      </div>
    </footer>
  );
}
