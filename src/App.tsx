import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import SpecialtiesSection from './components/SpecialtiesSection';
import HowItWorksSection from './components/HowItWorksSection';
import BenefitsSection from './components/BenefitsSection';
import TestimonialsSection from './components/TestimonialsSection';
import FAQSection from './components/FAQSection';
import ContactMapSection from './components/ContactMapSection';
import BookingModal from './components/BookingModal';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import Footer from './components/Footer';

export default function App() {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [selectedSpecialtyForBooking, setSelectedSpecialtyForBooking] = useState('');

  const handleOpenBooking = (specialtyTitle?: string) => {
    if (specialtyTitle) {
      setSelectedSpecialtyForBooking(specialtyTitle);
    }
    setBookingModalOpen(true);
  };

  const handleCloseBooking = () => {
    setBookingModalOpen(false);
  };

  const handleExploreClick = () => {
    const aboutElement = document.getElementById('sobre');
    if (aboutElement) {
      aboutElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#2C2A29] font-sans antialiased overflow-x-hidden selection:bg-[#C5A059]/20 selection:text-[#1A1918]">
      {/* Fixed Navbar */}
      <Navbar onOpenBookingModal={() => handleOpenBooking()} />

      {/* Main Full-Screen Hero */}
      <main>
        <Hero
          onOpenBookingModal={() => handleOpenBooking()}
          onExploreClick={handleExploreClick}
        />

        {/* About Psychologist */}
        <AboutSection onOpenBookingModal={() => handleOpenBooking()} />

        {/* Specialties */}
        <SpecialtiesSection
          onSelectSpecialtyForBooking={(title) => handleOpenBooking(title)}
        />

        {/* How Therapy Works */}
        <HowItWorksSection onOpenBookingModal={() => handleOpenBooking()} />

        {/* Benefits of Therapy */}
        <BenefitsSection />

        {/* Testimonials */}
        <TestimonialsSection />

        {/* FAQ Accordion */}
        <FAQSection />

        {/* Contact Form & Map */}
        <ContactMapSection initialSpecialty={selectedSpecialtyForBooking} />
      </main>

      {/* Footer */}
      <Footer onOpenBookingModal={() => handleOpenBooking()} />

      {/* Floating Discreet WhatsApp Button */}
      <FloatingWhatsApp />

      {/* Booking Modal Dialog */}
      <BookingModal
        isOpen={bookingModalOpen}
        onClose={handleCloseBooking}
        defaultSpecialty={selectedSpecialtyForBooking}
      />
    </div>
  );
}
