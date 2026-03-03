import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { Gallery } from '@/components/Gallery';
import { ServicesCarousel } from '@/components/ServicesCarousel';
import { Location } from '@/components/Location';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-primary-50 selection:bg-accent-500 selection:text-white">
      <Header />
      <main>
        <Hero />
        <Gallery />
        <ServicesCarousel />
        <Location />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
