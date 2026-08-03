import { motion } from 'motion/react';
import { Award, GraduationCap, Clock, HeartHandshake, Check, Calendar } from 'lucide-react';
import { PSYCHOLOGIST_INFO } from '../data/psychologyData';

// Image path generated earlier
import portraitImg from '../assets/images/psychologist_portrait_1785794666950.jpg';

interface AboutSectionProps {
  onOpenBookingModal: () => void;
}

export default function AboutSection({ onOpenBookingModal }: AboutSectionProps) {
  return (
    <section id="sobre" className="py-24 sm:py-32 bg-[#FAF9F6] relative overflow-hidden">
      {/* Background Decorative Accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#F5F2EB] rounded-full blur-3xl -z-0 opacity-70 translate-x-1/3 -translate-y-1/3 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#E8E3D9]/50 rounded-full blur-3xl -z-0 opacity-50 -translate-x-1/3 translate-y-1/3 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Column 1: Image & Highlight Badge */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="lg:col-span-5 relative"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Outer Framing */}
              <div className="absolute -inset-4 bg-[#E8E3D9]/60 rounded-[2.5rem] transform rotate-1 -z-10" />
              <div className="absolute -inset-2 bg-[#F5F2EB] rounded-[2rem] transform -rotate-1 -z-10" />
              
              <div className="relative rounded-[2rem] overflow-hidden shadow-2xl border border-[#E8E3D9]">
                <img
                  src={portraitImg}
                  alt="Dra. Helena Vance - Psicóloga Clínica"
                  referrerPolicy="no-referrer"
                  className="w-full h-[520px] object-cover object-top hover:scale-105 transition-transform duration-700"
                />
                
                {/* Floating Experience Badge */}
                <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-md p-5 rounded-2xl border border-[#E8E3D9] shadow-lg flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#C5A059]/15 flex items-center justify-center text-[#C5A059]">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-serif text-2xl font-bold text-[#1A1918]">10+ Anos</p>
                      <p className="text-xs text-[#6B7280]">De Prática Clínica</p>
                    </div>
                  </div>
                  <div className="h-8 w-[1px] bg-[#E8E3D9]" />
                  <div>
                    <p className="font-serif text-2xl font-bold text-[#1A1918]">+2.500</p>
                    <p className="text-xs text-[#6B7280]">Atendimentos</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Column 2: Bio & Professional Philosophy */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.15 }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            {/* Section Tag */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#F5F2EB] border border-[#D4C5B3]/60 text-xs font-semibold text-[#8C6D38] tracking-widest uppercase mb-4 w-fit">
              <span>Sobre a Profissional</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#1A1918] tracking-tight leading-tight mb-6">
              Escuta qualificada e ciência a favor da sua saúde mental.
            </h2>

            <p className="text-base sm:text-lg text-[#524F4C] leading-relaxed mb-6">
              {PSYCHOLOGIST_INFO.bio}
            </p>

            {/* Quote Box */}
            <div className="p-6 rounded-2xl bg-[#F5F2EB]/80 border-l-4 border-[#C5A059] mb-8 shadow-sm">
              <p className="font-serif italic text-lg sm:text-xl text-[#2C2A29] leading-snug">
                "{PSYCHOLOGIST_INFO.quote}"
              </p>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#8C6D38] mt-3">
                — {PSYCHOLOGIST_INFO.name} ({PSYCHOLOGIST_INFO.crp})
              </p>
            </div>

            {/* Academic & Credentials Grid */}
            <div className="space-y-3 mb-8">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#8C6D38] mb-2 flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4" />
                <span>Formação & Qualificações</span>
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {PSYCHOLOGIST_INFO.education.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 p-3 rounded-xl bg-white border border-[#E8E3D9] text-xs sm:text-sm text-[#4A4744]">
                    <Check className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <button
                onClick={onOpenBookingModal}
                className="w-full sm:w-auto bg-[#C5A059] hover:bg-[#B89354] text-white font-medium px-8 py-3.5 rounded-full shadow-md hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2"
              >
                <Calendar className="w-4 h-4" />
                <span>Agendar Consulta Com a Dra. Helena</span>
              </button>

              <div className="text-xs text-[#6B7280] text-center sm:text-left">
                <span>Atendimento Presencial no Itaim Bibi (SP) ou Online</span>
              </div>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}
