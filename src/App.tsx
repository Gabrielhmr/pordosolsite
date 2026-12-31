import { AboutSection } from './components/AboutSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { LiveKiteRadarSection } from './components/LiveKiteRadarSection';
import { Navbar } from './components/Navbar';
import { ReservationSection } from './components/ReservationSection';
import { ReviewsSection } from './components/ReviewsSection';
import { RoomsSection } from './components/RoomsSection';

export default function App() {
  const scrollToSection = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F242D]">
      <Navbar onReserveClick={() => scrollToSection('reserva')} />
      <main className="flex-1">
        <HeroSection
          onReserveClick={() => scrollToSection('reserva')}
          onExploreKiteClick={() => scrollToSection('kite-ao-vivo')}
        />
        <AboutSection />
        <LiveKiteRadarSection />
        <RoomsSection />
        <ReviewsSection />
        <ReservationSection />
      </main>
      <Footer />
    </div>
  );
}
