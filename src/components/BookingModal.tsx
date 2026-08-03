import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, Clock, Globe, Home, CheckCircle2, MessageSquare, ArrowRight } from 'lucide-react';
import { PSYCHOLOGIST_INFO, SPECIALTIES } from '../data/psychologyData';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultSpecialty?: string;
}

export default function BookingModal({ isOpen, onClose, defaultSpecialty = '' }: BookingModalProps) {
  const [modality, setModality] = useState<'online' | 'presencial'>('online');
  const [selectedSpecialty, setSelectedSpecialty] = useState(defaultSpecialty || SPECIALTIES[0].title);
  const [preferredDay, setPreferredDay] = useState('Semana que vem');
  const [preferredShift, setPreferredShift] = useState('Tarde');
  const [patientName, setPatientName] = useState('');
  const [patientPhone, setPatientPhone] = useState('');

  if (!isOpen) return null;

  const handleSendWhatsApp = (e: FormEvent) => {
    e.preventDefault();
    if (!patientName || !patientPhone) return;

    const modalityText = modality === 'online' ? 'Online (Videochamada)' : 'Presencial (Itaim Bibi - SP)';
    const text = `Olá, Dra. Helena! Me chamo *${patientName}*.\n\nGostaria de agendar uma consulta inicial.\n• Modalidade: ${modalityText}\n• Área de interesse: ${selectedSpecialty}\n• Preferência de dia: ${preferredDay}\n• Turno preferido: ${preferredShift}\n• WhatsApp: ${patientPhone}\n\nAguardo seu retorno para confirmarmos o horário!`;

    const encodedText = encodeURIComponent(text);
    window.open(`https://wa.me/5511998427710?text=${encodedText}`, '_blank');
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3 }}
          className="bg-white rounded-3xl p-6 sm:p-8 max-w-xl w-full max-h-[90vh] overflow-y-auto border border-[#E8E3D9] shadow-2xl relative"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 p-2 text-[#6B7280] hover:text-[#1A1918] hover:bg-[#F5F2EB] rounded-full transition-colors"
            aria-label="Fechar Modal"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Modal Header */}
          <div className="mb-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F5F2EB] text-[11px] font-semibold text-[#8C6D38] tracking-widest uppercase mb-2">
              <Calendar className="w-3.5 h-3.5" />
              <span>Agendamento de Consulta</span>
            </div>
            <h3 className="font-serif text-2xl font-bold text-[#1A1918]">
              Escolha as Preferências da sua Sessão
            </h3>
            <p className="text-xs text-[#6B7280] mt-1">
              {PSYCHOLOGIST_INFO.name} • {PSYCHOLOGIST_INFO.crp}
            </p>
          </div>

          <form onSubmit={handleSendWhatsApp} className="space-y-5">
            
            {/* Modality Selector */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#8C6D38] mb-2">
                1. Modalidade Desejada
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setModality('online')}
                  className={`p-3.5 rounded-2xl border flex items-center justify-center gap-2 text-xs font-medium transition-all ${
                    modality === 'online'
                      ? 'bg-[#F5F2EB] border-[#C5A059] text-[#1A1918] font-bold shadow-xs'
                      : 'bg-white border-[#E8E3D9] text-[#6B7280] hover:bg-[#FAF9F6]'
                  }`}
                >
                  <Globe className="w-4 h-4 text-[#C5A059]" />
                  <span>Online (Todo Brasil)</span>
                </button>

                <button
                  type="button"
                  onClick={() => setModality('presencial')}
                  className={`p-3.5 rounded-2xl border flex items-center justify-center gap-2 text-xs font-medium transition-all ${
                    modality === 'presencial'
                      ? 'bg-[#F5F2EB] border-[#C5A059] text-[#1A1918] font-bold shadow-xs'
                      : 'bg-white border-[#E8E3D9] text-[#6B7280] hover:bg-[#FAF9F6]'
                  }`}
                >
                  <Home className="w-4 h-4 text-[#C5A059]" />
                  <span>Presencial (Itaim Bibi - SP)</span>
                </button>
              </div>
            </div>

            {/* Specialty Selector */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#8C6D38] mb-2">
                2. Principal Motivo da Consulta
              </label>
              <select
                value={selectedSpecialty}
                onChange={(e) => setSelectedSpecialty(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-[#E8E3D9] focus:border-[#C5A059] focus:ring-1 focus:ring-[#C5A059] outline-none text-xs sm:text-sm bg-[#FAF9F6]"
              >
                {SPECIALTIES.map((spec) => (
                  <option key={spec.id} value={spec.title}>
                    {spec.title}
                  </option>
                ))}
                <option value="Primeira Consulta / Avaliação Geral">Primeira Consulta / Avaliação Geral</option>
              </select>
            </div>

            {/* Shift & Day */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-[#2C2A29] mb-1.5">
                  Quando deseja iniciar?
                </label>
                <select
                  value={preferredDay}
                  onChange={(e) => setPreferredDay(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-[#E8E3D9] text-xs bg-[#FAF9F6]"
                >
                  <option value="Esta semana">Esta semana</option>
                  <option value="Semana que vem">Semana que vem</option>
                  <option value="Próximo mês">Próximo mês</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#2C2A29] mb-1.5">
                  Turno de preferência
                </label>
                <select
                  value={preferredShift}
                  onChange={(e) => setPreferredShift(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-[#E8E3D9] text-xs bg-[#FAF9F6]"
                >
                  <option value="Manhã (08h às 12h)">Manhã</option>
                  <option value="Tarde (12h às 18h)">Tarde</option>
                  <option value="Noite (18h às 20h)">Noite</option>
                </select>
              </div>
            </div>

            {/* Personal Info */}
            <div className="space-y-3 pt-2">
              <div>
                <label className="block text-xs font-medium text-[#2C2A29] mb-1">
                  Seu Nome *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Nome e Sobrenome"
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-[#E8E3D9] focus:border-[#C5A059] outline-none text-xs sm:text-sm bg-[#FAF9F6]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#2C2A29] mb-1">
                  Seu WhatsApp *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="(11) 99999-9999"
                  value={patientPhone}
                  onChange={(e) => setPatientPhone(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-[#E8E3D9] focus:border-[#C5A059] outline-none text-xs sm:text-sm bg-[#FAF9F6]"
                />
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-4 flex flex-col gap-2">
              <button
                type="submit"
                className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white py-3.5 rounded-2xl font-bold text-xs uppercase tracking-wider shadow-md transition-all flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Confirmar e Finalizar no WhatsApp</span>
              </button>

              <button
                type="button"
                onClick={onClose}
                className="w-full py-2.5 text-xs text-[#6B7280] hover:text-[#1A1918] transition-colors text-center"
              >
                Cancelar
              </button>
            </div>

          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
