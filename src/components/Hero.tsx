import { useState, useEffect, useRef, MouseEvent } from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'motion/react';
import { Calendar, User, CheckCircle2, ChevronDown, Shield, Globe, Home, Lock } from 'lucide-react';
import { PSYCHOLOGIST_INFO } from '../data/psychologyData';

interface HeroProps {
  onOpenBookingModal: () => void;
  onExploreClick: () => void;
}

export default function Hero({ onOpenBookingModal, onExploreClick }: HeroProps) {
  const [videoLoaded, setVideoLoaded] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Mouse Parallax Effect Setup
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 100 };
  const parallaxX = useSpring(useTransform(x, [-0.5, 0.5], [-12, 12]), springConfig);
  const parallaxY = useSpring(useTransform(y, [-0.5, 0.5], [-12, 12]), springConfig);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const mouseX = (e.clientX - rect.left) / rect.width - 0.5;
    const mouseY = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(mouseX);
    y.set(mouseY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const indicators = [
    { label: 'Atendimento Online', icon: Globe },
    { label: 'Atendimento Presencial', icon: Home },
    { label: 'Sigilo Profissional', icon: Lock },
    { label: 'Ambiente Acolhedor', icon: Shield },
  ];

  const handleScrollToNext = () => {
    const aboutSection = document.getElementById('sobre');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    } else {
      onExploreClick();
    }
  };

  return (
    <section
      id="hero"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-screen h-screen overflow-hidden flex flex-col items-center justify-end pb-12 sm:pb-16 lg:pb-20 bg-[#1A1817]"
      aria-label="Apresentação Principal"
    >
      {/* Video Container with Ken Burns effect */}
      <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
        {/* Placeholder / Fallback background to prevent black screen */}
        <div
          className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${
            videoLoaded ? 'opacity-0' : 'opacity-100'
          }`}
          style={{
            backgroundImage: `radial-gradient(circle at center, rgba(44, 42, 41, 0.8), rgba(26, 24, 23, 0.95))`
          }}
        />

        <video
          autoPlay
          muted
          playsInline
          loop
          preload="auto"
          onLoadedData={() => setVideoLoaded(true)}
          className="w-full h-full object-cover animate-kenburns transform scale-105"
          style={{ objectFit: 'cover' }}
        >
          <source src={PSYCHOLOGIST_INFO.videoUrl} type="video/mp4" />
          Seu navegador não suporta a exibição de vídeos.
        </video>

        {/* 40-50% Gradient Dark Overlay for Superior Contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent pointer-events-none" />
      </div>

      {/* Hero Interactive Content with Parallax */}
      <motion.div
        style={{ x: parallaxX, y: parallaxY }}
        className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white flex flex-col items-center justify-end w-full"
      >
        {/* Badge Superior */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: 'easeOut' }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/40 backdrop-blur-xl border border-[#C5A059]/40 text-xs sm:text-sm font-medium text-[#E8E3D9] mb-4 shadow-xl shadow-black/20"
        >
          <span className="text-[#D4AF37] animate-pulse">✦</span>
          <span className="tracking-wider uppercase text-[11px] sm:text-xs font-semibold text-[#F3E5AB]">Psicologia Clínica • Atendimento Humanizado</span>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55, ease: 'easeOut' }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto mb-8"
        >
          <button
            onClick={onOpenBookingModal}
            id="hero-primary-cta"
            className="relative group overflow-hidden w-full sm:w-auto bg-gradient-to-r from-[#D4B26F] via-[#C5A059] to-[#A37B30] hover:from-[#E3C27E] hover:via-[#D4AF37] hover:to-[#B88A36] text-white font-semibold text-sm sm:text-base px-8 py-3.5 rounded-full shadow-[inset_0_1px_1px_rgba(255,255,255,0.4),0_8px_25px_rgba(197,160,89,0.35)] hover:shadow-[inset_0_1px_2px_rgba(255,255,255,0.6),0_12px_35px_rgba(212,175,55,0.5)] border border-[#F3E5AB]/40 transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-3 tracking-wide"
          >
            {/* Glossy overlay sheen animation */}
            <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/25 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out pointer-events-none" />
            <Calendar className="w-5 h-5 text-white/95 group-hover:scale-110 transition-transform duration-300 relative z-10" />
            <span className="relative z-10 font-medium">Agendar Consulta</span>
          </button>

          <a
            href="#sobre"
            onClick={(e) => {
              e.preventDefault();
              handleScrollToNext();
            }}
            id="hero-secondary-cta"
            className="group w-full sm:w-auto bg-black/35 hover:bg-black/50 backdrop-blur-xl text-white border border-white/25 hover:border-[#C5A059]/70 font-medium text-sm sm:text-base px-8 py-3.5 rounded-full shadow-[inset_0_1px_1px_rgba(255,255,255,0.25),0_8px_20px_rgba(0,0,0,0.3)] hover:shadow-[0_8px_25px_rgba(197,160,89,0.2)] transition-all duration-300 flex items-center justify-center gap-3 tracking-wide transform hover:-translate-y-0.5 active:translate-y-0"
          >
            <User className="w-5 h-5 text-[#E8E3D9] group-hover:text-[#F3E5AB] transition-colors" />
            <span>Conhecer a Psicóloga</span>
          </a>
        </motion.div>

        {/* Staggered Indicators with Elegant Icons */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.15,
                delayChildren: 0.7,
              },
            },
          }}
          className="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-4 pt-4 border-t border-white/15 w-full max-w-3xl"
        >
          {indicators.map((item, index) => {
            return (
              <motion.div
                key={index}
                variants={{
                  hidden: { opacity: 0, y: 15 },
                  visible: { opacity: 1, y: 0 },
                }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                className="flex items-center justify-center gap-2 text-xs sm:text-sm font-medium text-white/90 bg-black/40 backdrop-blur-md px-3.5 py-2.5 rounded-xl border border-white/15 hover:border-[#C5A059]/50 transition-colors shadow-sm"
              >
                <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span className="whitespace-nowrap tracking-wide text-[#E8E3D9]">{item.label}</span>
              </motion.div>
            );
          })}
        </motion.div>
      </motion.div>

      {/* Down Scroll Indicator */}
      <motion.button
        onClick={handleScrollToNext}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{
          opacity: { delay: 1.2, duration: 0.8 },
          y: { repeat: Infinity, duration: 2, ease: 'easeInOut' }
        }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 text-white/70 hover:text-white p-2 rounded-full transition-colors focus:outline-none"
        aria-label="Rolar para próxima seção"
      >
        <ChevronDown className="w-7 h-7 stroke-1" />
      </motion.button>
    </section>
  );
}
