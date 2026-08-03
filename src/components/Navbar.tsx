import { useState, useEffect, MouseEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Calendar, Phone } from 'lucide-react';
import { PSYCHOLOGIST_INFO } from '../data/psychologyData';

interface NavbarProps {
  onOpenBookingModal: () => void;
}

export default function Navbar({ onOpenBookingModal }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Início', href: '#hero' },
    { name: 'Sobre', href: '#sobre' },
    { name: 'Especialidades', href: '#especialidades' },
    { name: 'Depoimentos', href: '#depoimentos' },
    { name: 'Contato', href: '#contato' },
  ];

  const handleNavClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      const offsetTop = element.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  };

  return (
    <header
      id="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-white/85 backdrop-blur-md border-b border-[#E8E3D9]/60 shadow-sm py-3 text-[#2C2A29]'
          : 'bg-gradient-to-b from-black/60 via-black/30 to-transparent py-5 text-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, '#hero')}
            className="flex flex-col group focus:outline-none"
            id="nav-logo-link"
          >
            <span className={`font-serif text-2xl sm:text-3xl font-semibold tracking-tight transition-colors duration-300 ${
              isScrolled ? 'text-[#1A1918]' : 'text-white'
            }`}>
              Dra. Helena Vance
            </span>
            <span className={`text-[10px] tracking-[0.2em] uppercase font-medium transition-colors duration-300 ${
              isScrolled ? 'text-[#C5A059]' : 'text-[#E8E3D9]'
            }`}>
              Psicologia Clínica • {PSYCHOLOGIST_INFO.crp}
            </span>
          </a>

          {/* Desktop Links */}
          <nav className="hidden md:flex items-center space-x-8" id="desktop-nav">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`text-sm font-medium tracking-wide transition-all duration-300 relative py-1 hover:text-[#C5A059] ${
                  isScrolled ? 'text-[#4A4744]' : 'text-white/90'
                }`}
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center space-x-4">
            <a
              href={PSYCHOLOGIST_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`hidden md:inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider px-3 py-2 rounded-full border transition-all duration-300 ${
                isScrolled
                  ? 'border-[#D4C5B3] text-[#2C2A29] hover:bg-[#F5F2EB]'
                  : 'border-white/30 text-white hover:bg-white/10'
              }`}
            >
              <Phone className="w-3.5 h-3.5 text-[#C5A059]" />
              <span>(11) 99842-7710</span>
            </a>

            <button
              onClick={onOpenBookingModal}
              id="navbar-cta-button"
              className="bg-gradient-to-r from-[#D4B26F] via-[#C5A059] to-[#A37B30] hover:from-[#E3C27E] hover:via-[#D4AF37] hover:to-[#B88A36] text-white text-sm font-medium px-5 py-2.5 rounded-full shadow-[inset_0_1px_1px_rgba(255,255,255,0.4),0_4px_15px_rgba(197,160,89,0.3)] hover:shadow-[inset_0_1px_2px_rgba(255,255,255,0.6),0_6px_20px_rgba(212,175,55,0.45)] border border-[#F3E5AB]/30 transition-all duration-300 transform hover:-translate-y-0.5 flex items-center gap-2"
            >
              <Calendar className="w-4 h-4 text-white/95" />
              <span>Agendar</span>
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={onOpenBookingModal}
              className="bg-[#C5A059] text-white p-2 rounded-full sm:hidden"
              aria-label="Agendar Consulta"
            >
              <Calendar className="w-4 h-4" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 rounded-lg transition-colors ${
                isScrolled ? 'text-[#2C2A29] hover:bg-[#F5F2EB]' : 'text-white hover:bg-white/10'
              }`}
              aria-label="Abrir menu"
              id="mobile-menu-toggle"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="md:hidden bg-[#FAF9F6] border-b border-[#E8E3D9] text-[#2C2A29] px-6 py-6 shadow-xl"
          >
            <div className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="text-base font-medium py-2 border-b border-[#F5F2EB] text-[#2C2A29] hover:text-[#C5A059]"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-2 flex flex-col gap-3">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenBookingModal();
                  }}
                  className="w-full bg-[#C5A059] text-white py-3 rounded-xl font-medium text-center shadow-md flex items-center justify-center gap-2"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Agendar Consulta</span>
                </button>
                <a
                  href={PSYCHOLOGIST_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full border border-[#D4C5B3] text-[#2C2A29] py-3 rounded-xl font-medium text-center flex items-center justify-center gap-2"
                >
                  <Phone className="w-4 h-4 text-[#C5A059]" />
                  <span>Atendimento via WhatsApp</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
