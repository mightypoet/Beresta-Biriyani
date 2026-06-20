import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Menu } from './components/Menu';
import { Features } from './components/Features';
import { Reviews } from './components/Reviews';
import { Gallery } from './components/Gallery';
import { Promo } from './components/Promo';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export default function App() {
  return (
    <div className="min-h-screen bg-base font-poppins text-charcoal">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Menu />
        <Promo />
        <Features />
        <Gallery />
        <Reviews />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
