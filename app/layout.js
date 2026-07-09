import './globals.css';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Apex Services — Advertising & Printing Solutions | Gurugram',
  description: 'Apex Services is a leading provider of advertising and printing solutions in Gurugram. Brochures, business cards, LED boards, custom merchandise, event printing and more.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
