import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Brain, Sun, Heart, Users, Compass, Sparkles, ArrowRight, CheckCircle2, X, Calendar } from 'lucide-react';
import { SPECIALTIES } from '../data/psychologyData';
import { Specialty } from '../types';

interface SpecialtiesSectionProps {
  onSelectSpecialtyForBooking: (specialtyTitle: string) => void;
}

export default function SpecialtiesSection({ onSelectSpecialtyForBooking }: SpecialtiesSectionProps) {
  const [selectedSpecialty, setSelectedSpecialty] = useState<Specialty | null>(null);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Brain': return <Brain className="w-6 h-6 text-[#C5A059]" />;
      case 'Sun': return <Sun className="w-6 h-6 text-[#C5A059]" />;
      case 'Heart': return <Heart className="w-6 h-6 text-[#C5A059]" />;
      case 'Users': return <Users className="w-6 h-6 text-[#C5A059]" />;
      case 'Compass': return <Compass className="w-6 h-6 text-[#C5A059]" />;
      case 'Sparkles': return <Sparkles className="w-6 h-6 text-[#C5A059]" />;
      default: return <Brain className="w-6 h-6 text-[#C5A059]" />;
    }
  };

  return (
    <section id="especialidades" className="py-24 sm:py-32 bg-[#F5F2EB] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#D4C5B3]/60 text-xs font-semibold text-[#8C6D38] tracking-widest uppercase mb-4"
          >
            <span>Áreas de Atuação</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#1A1918] tracking-tight mb-6"
          >
            Especialidades Clínicas
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-base sm:text-lg text-[#6B6763] font-light leading-relaxed"
          >
            Abordagens terapêuticas personalizadas para o seu bem-estar emocional.
          </motion.p>
        </div>

        {/* Specialty Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SPECIALTIES.map((spec, index) => (
            <motion.div
              key={spec.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-3xl p-8 border border-[#E8E3D9] hover:border-[#C5A059]/60 shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col justify-between group relative overflow-hidden"
            >
              {/* Subtle accent hover bar */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-transparent group-hover:bg-[#C5A059] transition-colors duration-500" />

              <div>
                <div className="w-14 h-14 rounded-2xl bg-[#F5F2EB] flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-[#C5A059]/10 transition-all duration-300">
                  {getIcon(spec.iconName)}
                </div>

                <h3 className="font-serif text-2xl font-semibold text-[#1A1918] mb-2 group-hover:text-[#8C6D38] transition-colors">
                  {spec.title}
                </h3>

                <p className="text-xs font-semibold uppercase tracking-wider text-[#C5A059] mb-4">
                  {spec.subtitle}
                </p>

                <p className="text-sm text-[#524F4C] leading-relaxed mb-6">
                  {spec.description}
                </p>
              </div>

              <div className="pt-4 border-t border-[#F5F2EB] flex items-center justify-between">
                <button
                  onClick={() => setSelectedSpecialty(spec)}
                  className="text-xs font-semibold uppercase tracking-wider text-[#2C2A29] group-hover:text-[#C5A059] flex items-center gap-2 transition-colors focus:outline-none"
                >
                  <span>Saber Mais</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </button>

                <button
                  onClick={() => onSelectSpecialtyForBooking(spec.title)}
                  className="text-xs text-[#8C6D38] bg-[#F5F2EB] hover:bg-[#C5A059] hover:text-white px-3 py-1.5 rounded-full font-medium transition-colors"
                >
                  Agendar
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Specialty Modal Detail */}
      <AnimatePresence>
        {selectedSpecialty && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-3xl p-6 sm:p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-[#E8E3D9] shadow-2xl relative"
            >
              <button
                onClick={() => setSelectedSpecialty(null)}
                className="absolute top-6 right-6 p-2 text-[#6B7280] hover:text-[#1A1918] hover:bg-[#F5F2EB] rounded-full transition-colors"
                aria-label="Fechar"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-[#F5F2EB] flex items-center justify-center shrink-0">
                  {getIcon(selectedSpecialty.iconName)}
                </div>
                <div>
                  <h3 className="font-serif text-2xl font-bold text-[#1A1918]">
                    {selectedSpecialty.title}
                  </h3>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#C5A059]">
                    {selectedSpecialty.subtitle}
                  </p>
                </div>
              </div>

              <p className="text-base text-[#4A4744] leading-relaxed mb-6">
                {selectedSpecialty.description}
              </p>

              {/* What is addressed */}
              <div className="mb-6">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#8C6D38] mb-3">
                  ✦ Foco do Tratamento & Técnicas
                </h4>
                <div className="space-y-2">
                  {selectedSpecialty.details.map((detail, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-sm text-[#2C2A29]">
                      <CheckCircle2 className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
                      <span>{detail}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* When recommended */}
              <div className="mb-8 p-4 rounded-2xl bg-[#FAF9F6] border border-[#E8E3D9]">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#8C6D38] mb-2">
                  ✓ Indicado para quem vivencia:
                </h4>
                <ul className="list-disc list-inside text-xs sm:text-sm text-[#524F4C] space-y-1">
                  {selectedSpecialty.recommendedFor.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>

              {/* Modal Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center gap-3">
                <button
                  onClick={() => {
                    const title = selectedSpecialty.title;
                    setSelectedSpecialty(null);
                    onSelectSpecialtyForBooking(title);
                  }}
                  className="w-full bg-[#C5A059] hover:bg-[#B89354] text-white py-3.5 px-6 rounded-full font-medium text-sm transition-colors flex items-center justify-center gap-2 shadow-md"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Agendar Consulta Nesta Especialidade</span>
                </button>
                <button
                  onClick={() => setSelectedSpecialty(null)}
                  className="w-full sm:w-auto border border-[#D4C5B3] hover:bg-[#F5F2EB] text-[#2C2A29] py-3.5 px-6 rounded-full font-medium text-sm transition-colors"
                >
                  Fechar
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
