import { motion } from 'motion/react';
import { Calendar, ArrowRight } from 'lucide-react';
import { STEPS } from '../data/psychologyData';

interface HowItWorksProps {
  onOpenBookingModal: () => void;
}

export default function HowItWorksSection({ onOpenBookingModal }: HowItWorksProps) {
  return (
    <section className="py-24 sm:py-32 bg-[#FAF9F6] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#F5F2EB] border border-[#D4C5B3]/60 text-xs font-semibold text-[#8C6D38] tracking-widest uppercase mb-4"
          >
            <span>Metodologia & Etapas</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#1A1918] tracking-tight mb-6"
          >
            Como Funciona o Atendimento
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-base sm:text-lg text-[#6B6763] font-light leading-relaxed"
          >
            Processo simples, transparente e focado na sua autonomia emocional.
          </motion.p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16 relative">
          {STEPS.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.12 }}
              className="bg-white rounded-3xl p-8 border border-[#E8E3D9] shadow-sm relative flex flex-col justify-between hover:shadow-md transition-shadow group"
            >
              <div>
                {/* Step Number Badge */}
                <div className="flex items-center justify-between mb-6">
                  <span className="font-serif text-4xl font-bold text-[#D4C5B3] group-hover:text-[#C5A059] transition-colors">
                    {step.number}
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-[#F5F2EB] text-[#8C6D38]">
                    {step.duration}
                  </span>
                </div>

                <h3 className="font-serif text-xl font-bold text-[#1A1918] mb-1">
                  {step.title}
                </h3>

                <p className="text-xs font-semibold uppercase tracking-wider text-[#C5A059] mb-3">
                  {step.subtitle}
                </p>

                <p className="text-sm text-[#524F4C] leading-relaxed">
                  {step.description}
                </p>
              </div>

              {index < STEPS.length - 1 && (
                <div className="hidden lg:block absolute -right-4 top-1/2 -translate-y-1/2 z-10 text-[#D4C5B3]">
                  <ArrowRight className="w-6 h-6 stroke-1" />
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Bottom Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="bg-[#F5F2EB] rounded-3xl p-8 sm:p-10 border border-[#E8E3D9] flex flex-col sm:flex-row items-center justify-between gap-6"
        >
          <div>
            <h3 className="font-serif text-2xl font-bold text-[#1A1918] mb-1">
              Pronto para dar o primeiro passo?
            </h3>
            <p className="text-sm text-[#6B6763]">
              Atendimento seguro, acolhedor e com total sigilo profissional.
            </p>
          </div>

          <button
            onClick={onOpenBookingModal}
            className="bg-[#C5A059] hover:bg-[#B89354] text-white font-medium px-8 py-3.5 rounded-full shadow-md hover:shadow-lg transition-all flex items-center gap-2 whitespace-nowrap shrink-0"
          >
            <Calendar className="w-4 h-4" />
            <span>Agendar Primeira Consulta</span>
          </button>
        </motion.div>

      </div>
    </section>
  );
}
