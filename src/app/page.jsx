import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import ServicesSection from '../components/ServicesSection';
import PackagesSection from '../components/PackagesSection';
import QuoteBuilder from '../components/QuoteBuilder';
import GallerySection from '../components/GallerySection';
import FAQSection from '../components/FAQSection';
import ContactFooter from '../components/ContactFooter';
import FloatingCTA from '../components/FloatingCTA';

export default function HomePage() {
  return (
    <div className="royal-radial-bg min-h-screen w-full overflow-x-hidden text-[#FAF3E8]">
      <Navbar />
      <main>
        <Hero />
        <ServicesSection />
        <PackagesSection />
        <QuoteBuilder />
        <GallerySection />
        <FAQSection />
      </main>
      <ContactFooter />
      <FloatingCTA />
    </div>
  );
}
