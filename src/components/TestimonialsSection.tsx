import { motion } from 'motion/react';
import { Star, Quote, ShieldCheck } from 'lucide-react';
import { TESTIMONIALS } from '../data/psychologyData';

export default function TestimonialsSection() {
  return (
    <section id="depoimentos" className="py-24 sm:py-32 bg-[#FAF9F6] relative overflow-hidden">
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
            <span>Relatos de Pacientes</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#1A1918] tracking-tight mb-6"
          >
            Histórias de Transformação e Recomeço
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-base sm:text-lg text-[#6B6763] font-light leading-relaxed"
          >
            Veja a experiência de quem decidiu dar o primeiro passo e transformar sua saúde emocional.
          </motion.p>
        </div>

        {/* Testimonials Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {TESTIMONIALS.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-3xl p-8 border border-[#E8E3D9] shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between relative group"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  {/* Rating Stars */}
                  <div className="flex items-center gap-1 text-[#C5A059]">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <Quote className="w-8 h-8 text-[#E8E3D9] group-hover:text-[#C5A059]/40 transition-colors" />
                </div>

                <p className="font-serif italic text-base sm:text-lg text-[#2C2A29] leading-relaxed mb-6">
                  "{testimonial.quote}"
                </p>
              </div>

              <div className="pt-6 border-t border-[#F5F2EB] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="font-semibold text-sm text-[#1A1918]">
                    {testimonial.author}
                  </h3>
                  <p className="text-xs text-[#6B7280]">
                    {testimonial.timeInTherapy}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-semibold tracking-wider uppercase px-2.5 py-1 rounded-full bg-[#F5F2EB] text-[#8C6D38] border border-[#E8E3D9]">
                    {testimonial.modality}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Confidentiality Guarantee Bar */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center justify-center gap-2 text-xs text-[#6B7280] text-center max-w-xl mx-auto"
        >
          <ShieldCheck className="w-4 h-4 text-[#C5A059] shrink-0" />
          <span>Por respeito às normas do CFP e ao sigilo profissional, a identidade dos pacientes é preservada através de iniciais.</span>
        </motion.div>

      </div>
    </section>
  );
}
