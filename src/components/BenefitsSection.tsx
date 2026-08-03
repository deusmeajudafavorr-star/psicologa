import { motion } from 'motion/react';
import { Feather, ShieldCheck, CheckCircle2, HeartHandshake, Sparkles } from 'lucide-react';
import { BENEFITS } from '../data/psychologyData';

// Clinic interior image generated earlier
import clinicInteriorImg from '../assets/images/clinic_office_interior_1785794676388.jpg';

export default function BenefitsSection() {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Feather': return <Feather className="w-6 h-6 text-[#C5A059]" />;
      case 'ShieldCheck': return <ShieldCheck className="w-6 h-6 text-[#C5A059]" />;
      case 'CheckCircle2': return <CheckCircle2 className="w-6 h-6 text-[#C5A059]" />;
      case 'HeartHandshake': return <HeartHandshake className="w-6 h-6 text-[#C5A059]" />;
      default: return <Sparkles className="w-6 h-6 text-[#C5A059]" />;
    }
  };

  return (
    <section className="py-24 sm:py-32 bg-[#F5F2EB] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Benefits Content & List */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#D4C5B3]/60 text-xs font-semibold text-[#8C6D38] tracking-widest uppercase mb-4"
            >
              <span>Transformação Pessoal</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#1A1918] tracking-tight mb-6"
            >
              Benefícios Concretos da Psicoterapia
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-base sm:text-lg text-[#6B6763] font-light leading-relaxed mb-10"
            >
              Um investimento na sua mente para conquistar clareza, equilíbrio e bem-estar em todas as áreas da vida.
            </motion.p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {BENEFITS.map((benefit, index) => (
                <motion.div
                  key={benefit.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white p-6 rounded-2xl border border-[#E8E3D9] shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#F5F2EB] flex items-center justify-center mb-4">
                    {getIcon(benefit.iconName)}
                  </div>
                  <h3 className="font-serif text-lg font-bold text-[#1A1918] mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#524F4C] leading-relaxed">
                    {benefit.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Column: Office Ambience Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="lg:col-span-5 relative"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="rounded-3xl overflow-hidden shadow-2xl border border-[#E8E3D9] relative group">
                <img
                  src={clinicInteriorImg}
                  alt="Consultório de Psicologia em São Paulo - Ambiente Acolhedor"
                  referrerPolicy="no-referrer"
                  className="w-full h-[480px] object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex flex-col justify-end p-8 text-white">
                  <span className="text-xs font-semibold uppercase tracking-widest text-[#C5A059] mb-1">
                    Atendimento Presencial
                  </span>
                  <h3 className="font-serif text-2xl font-semibold mb-1">
                    Consultório Itaim Bibi
                  </h3>
                  <p className="text-xs text-[#E8E3D9]">
                    Ambiente planejado nos mínimos detalhes para garantir máximo conforto, isolamento acústico e aconchego.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
