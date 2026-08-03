import { useState, FormEvent } from 'react';
import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Clock, MessageSquare, Send, CheckCircle2, Navigation, Car, Shield } from 'lucide-react';
import { PSYCHOLOGIST_INFO } from '../data/psychologyData';
import { BookingFormData } from '../types';

interface ContactMapProps {
  initialSpecialty?: string;
}

export default function ContactMapSection({ initialSpecialty = '' }: ContactMapProps) {
  const [formData, setFormData] = useState<BookingFormData>({
    name: '',
    email: '',
    phone: '',
    modality: 'online',
    preferredTime: 'tarde',
    specialtyOfInterest: initialSpecialty || 'Ansiedade & Síndrome do Pânico',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;

    // Build formatted message for WhatsApp redirect
    const modalityText = formData.modality === 'online' ? 'Atendimento Online' : 'Atendimento Presencial no Itaim Bibi';
    const text = `Olá, Dra. Helena! Me chamo *${formData.name}*.\n\nGostaria de solicitar informações para agendamento de consulta.\n• Modalidade: ${modalityText}\n• Horário de preferência: ${formData.preferredTime}\n• Especialidade de interesse: ${formData.specialtyOfInterest}\n• E-mail: ${formData.email}\n${formData.message ? `• Mensagem: ${formData.message}` : ''}`;

    const encodedText = encodeURIComponent(text);
    const whatsappUrl = `https://wa.me/5511998427710?text=${encodedText}`;

    setSubmitted(true);
    setTimeout(() => {
      window.open(whatsappUrl, '_blank');
    }, 400);
  };

  return (
    <section id="contato" className="py-24 sm:py-32 bg-[#FAF9F6] relative overflow-hidden">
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
            <span>Agendamento & Localização</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#1A1918] tracking-tight mb-4"
          >
            Entre em Contato e Agende
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-base text-[#6B6763] font-light leading-relaxed"
          >
            Preencha o formulário para enviar sua solicitação diretamente via WhatsApp ou utilize os canais diretos abaixo.
          </motion.p>
        </div>

        {/* Form and Contact Details Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">
          
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 bg-white p-8 sm:p-10 rounded-3xl border border-[#E8E3D9] shadow-sm relative"
          >
            <h3 className="font-serif text-2xl font-bold text-[#1A1918] mb-2">
              Solicitar Agendamento
            </h3>
            <p className="text-xs text-[#6B7280] mb-8">
              Atendimento confidencial e com retorno rápido em horário comercial.
            </p>

            {submitted ? (
              <div className="py-12 text-center flex flex-col items-center justify-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#F5F2EB] flex items-center justify-center text-[#C5A059] mx-auto">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h4 className="font-serif text-2xl font-bold text-[#1A1918]">Solicitação Enviada!</h4>
                <p className="text-sm text-[#6B7280] max-w-md">
                  Abrimos a conversa no WhatsApp para finalizar os detalhes da sua primeira consulta. Se a janela não abriu automaticamente, clique no botão abaixo.
                </p>
                <a
                  href={PSYCHOLOGIST_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#25D366] text-white px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-wider inline-flex items-center gap-2"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Abrir WhatsApp Novamente</span>
                </a>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Modality Selection */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#8C6D38] mb-2">
                    Modalidade do Atendimento
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, modality: 'online' })}
                      className={`p-3.5 rounded-xl border text-xs font-medium transition-all text-center ${
                        formData.modality === 'online'
                          ? 'bg-[#F5F2EB] border-[#C5A059] text-[#1A1918] font-semibold shadow-xs'
                          : 'bg-white border-[#E8E3D9] text-[#6B7280] hover:bg-[#FAF9F6]'
                      }`}
                    >
                      🌐 Atendimento Online
                    </button>

                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, modality: 'presencial' })}
                      className={`p-3.5 rounded-xl border text-xs font-medium transition-all text-center ${
                        formData.modality === 'presencial'
                          ? 'bg-[#F5F2EB] border-[#C5A059] text-[#1A1918] font-semibold shadow-xs'
                          : 'bg-white border-[#E8E3D9] text-[#6B7280] hover:bg-[#FAF9F6]'
                      }`}
                    >
                      🏢 Presencial (Itaim Bibi - SP)
                    </button>
                  </div>
                </div>

                {/* Name & Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-[#2C2A29] mb-1.5">
                      Seu Nome Completo *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: Maria Silva"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-[#E8E3D9] focus:border-[#C5A059] focus:ring-1 focus:ring-[#C5A059] outline-none text-sm transition-colors bg-[#FAF9F6]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#2C2A29] mb-1.5">
                      Telefone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="(11) 99999-9999"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-[#E8E3D9] focus:border-[#C5A059] focus:ring-1 focus:ring-[#C5A059] outline-none text-sm transition-colors bg-[#FAF9F6]"
                    />
                  </div>
                </div>

                {/* Email & Preferred Time */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-[#2C2A29] mb-1.5">
                      E-mail (opcional)
                    </label>
                    <input
                      type="email"
                      placeholder="seu.email@exemplo.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-[#E8E3D9] focus:border-[#C5A059] focus:ring-1 focus:ring-[#C5A059] outline-none text-sm transition-colors bg-[#FAF9F6]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#2C2A29] mb-1.5">
                      Período de Preferência
                    </label>
                    <select
                      value={formData.preferredTime}
                      onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value as 'manha' | 'tarde' | 'noite' })}
                      className="w-full px-4 py-3 rounded-xl border border-[#E8E3D9] focus:border-[#C5A059] focus:ring-1 focus:ring-[#C5A059] outline-none text-sm transition-colors bg-[#FAF9F6]"
                    >
                      <option value="manha">Manhã (08h às 12h)</option>
                      <option value="tarde">Tarde (12h às 18h)</option>
                      <option value="noite">Noite (18h às 20h)</option>
                    </select>
                  </div>
                </div>

                {/* Message / Topic */}
                <div>
                  <label className="block text-xs font-medium text-[#2C2A29] mb-1.5">
                    Assunto / O que você busca trabalhar na terapia?
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Conte brevemente sobre o seu momento atual (ex: crises de ansiedade, mudanças na carreira, luto...)"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-[#E8E3D9] focus:border-[#C5A059] focus:ring-1 focus:ring-[#C5A059] outline-none text-sm transition-colors bg-[#FAF9F6] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#C5A059] hover:bg-[#B89354] text-white font-medium py-4 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2 text-sm"
                >
                  <Send className="w-4 h-4" />
                  <span>Enviar Solicitação de Agendamento</span>
                </button>

              </form>
            )}
          </motion.div>

          {/* Contact Cards */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 flex flex-col justify-between space-y-6"
          >
            {/* WhatsApp Direct */}
            <div className="bg-white p-6 rounded-3xl border border-[#E8E3D9] shadow-sm flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#25D366]/10 flex items-center justify-center shrink-0 text-[#25D366]">
                <MessageSquare className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-[#1A1918]">Atendimento WhatsApp Direct</h4>
                <p className="text-xs text-[#6B7280] mb-2">Tire suas dúvidas ou agende de forma imediata.</p>
                <a
                  href={PSYCHOLOGIST_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-[#25D366] hover:underline flex items-center gap-1"
                >
                  <span>(11) 99842-7710</span>
                  <Navigation className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* Address */}
            <div className="bg-white p-6 rounded-3xl border border-[#E8E3D9] shadow-sm flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#F5F2EB] flex items-center justify-center shrink-0 text-[#C5A059]">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-[#1A1918]">Consultório Presencial</h4>
                <p className="text-xs text-[#524F4C] leading-snug mt-1">
                  {PSYCHOLOGIST_INFO.address}
                </p>
                <p className="text-[11px] text-[#6B7280] mt-1">CEP: {PSYCHOLOGIST_INFO.zipCode}</p>
              </div>
            </div>

            {/* Hours */}
            <div className="bg-white p-6 rounded-3xl border border-[#E8E3D9] shadow-sm flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#F5F2EB] flex items-center justify-center shrink-0 text-[#C5A059]">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-[#1A1918]">Horário de Atendimento</h4>
                <p className="text-xs text-[#524F4C] mt-1">
                  {PSYCHOLOGIST_INFO.hours}
                </p>
                <p className="text-[11px] text-[#8C6D38] mt-1 font-semibold">
                  Sessões com horário marcado previamente
                </p>
              </div>
            </div>

            {/* Security Note */}
            <div className="bg-[#F5F2EB] p-5 rounded-2xl border border-[#E8E3D9] flex items-center gap-3">
              <Shield className="w-5 h-5 text-[#C5A059] shrink-0" />
              <p className="text-xs text-[#4A4744]">
                Todas as mensagens e dados trocados são mantidos sob absoluto sigilo ético-profissional.
              </p>
            </div>

          </motion.div>

        </div>

        {/* Map View */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="bg-white rounded-3xl border border-[#E8E3D9] overflow-hidden shadow-sm"
        >
          <div className="p-6 border-b border-[#F5F2EB] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-serif text-xl font-bold text-[#1A1918]">
                Localização do Consultório no Itaim Bibi
              </h3>
              <p className="text-xs text-[#6B7280]">
                Região nobre de São Paulo com fácil acesso via Marginal Pinheiros e Av. Brigadeiro Faria Lima.
              </p>
            </div>

            <a
              href="https://maps.google.com/?q=Av.+Brigadeiro+Faria+Lima,+3477,+Itaim+Bibi,+São+Paulo+-+SP"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#F5F2EB] hover:bg-[#C5A059] hover:text-white text-[#2C2A29] px-5 py-2.5 rounded-full text-xs font-semibold transition-colors flex items-center gap-2 shrink-0"
            >
              <Navigation className="w-3.5 h-3.5" />
              <span>Abrir no Google Maps</span>
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Interactive Simulated Map Canvas / Embed */}
            <div className="lg:col-span-8 h-[340px] bg-[#E8E3D9]/40 relative overflow-hidden flex items-center justify-center">
              <iframe
                title="Mapa do Consultório"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3656.402322521946!2d-46.68532162375825!3d-23.58988906263599!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce576f3f01f017%3A0xb304ef24cb613b18!2sAv.%20Brigadeiro%20Faria%20Lima%2C%203477%20-%20Itaim%20Bibi%2C%20S%C3%A3o%20Paulo%20-%20SP%2C%2004538-133!5e0!3m2!1spt-BR!2sbr!4v1700000000000!5m2!1spt-BR!2sbr"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full filter grayscale contrast-125 opacity-90"
              />
            </div>

            {/* Access Details */}
            <div className="lg:col-span-4 p-6 bg-[#FAF9F6] border-t lg:border-t-0 lg:border-l border-[#E8E3D9] flex flex-col justify-center space-y-4">
              <div className="flex items-start gap-3">
                <Car className="w-5 h-5 text-[#C5A059] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-xs uppercase tracking-wider text-[#1A1918]">Estacionamento</h4>
                  <p className="text-xs text-[#524F4C]">Valet no próprio edifício comercial com manobrista e total comodidade.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Navigation className="w-5 h-5 text-[#C5A059] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-xs uppercase tracking-wider text-[#1A1918]">Transporte & Acesso</h4>
                  <p className="text-xs text-[#524F4C]">Próximo ao Parque do Povo e estações Cidade Jardim e Vila Olímpia da CPTM.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Shield className="w-5 h-5 text-[#C5A059] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-xs uppercase tracking-wider text-[#1A1918]">Segurança</h4>
                  <p className="text-xs text-[#524F4C]">Edifício corporativo de alto padrão com portaria 24h e controle rígido de acesso.</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
