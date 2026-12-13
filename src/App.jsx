import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import Services from './components/Services/Services';
import RamPricing from './components/RamPricing/RamPricing';
import HomeService from './components/HomeService/HomeService';
import HowItWorks from './components/HowItWorks/HowItWorks';
import ContactEnquiry from './components/ContactEnquiry/ContactEnquiry';
import Footer from './components/Footer/Footer';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content">
        <Hero />
        <Services />
        <RamPricing />
        <HomeService />
        <HowItWorks />
        <ContactEnquiry />
      </main>
      <Footer />
    </MotionConfig>
  );
}
