import { PSYCHOLOGIST_INFO } from '../data/psychologyData';
import { ShieldCheck, Heart, ArrowUp } from 'lucide-react';

interface FooterProps {
  onOpenBookingModal: () => void;
}

export default function Footer({ onOpenBookingModal }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#1A1817] text-white pt-20 pb-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          
          {/* Brand Col */}
          <div className="lg:col-span-5 space-y-4">
            <div>
              <h3 className="font-serif text-3xl font-semibold text-white tracking-tight">
                {PSYCHOLOGIST_INFO.name}
              </h3>
              <p className="text-xs text-[#C5A059] uppercase tracking-widest font-medium mt-1">
                Psicologia Clínica • {PSYCHOLOGIST_INFO.crp}
              </p>
            </div>

            <p className="text-sm text-[#D4C5B3]/80 leading-relaxed max-w-md font-light">
              Atendimento psicológico clínico pautado pela ética, sigilo, acolhimento humano e fundamentação em evidências científicas.
            </p>

            <div className="pt-2 flex items-center gap-2 text-xs text-[#E8E3D9]/70">
              <ShieldCheck className="w-4 h-4 text-[#C5A059]" />
              <span>Conselho Regional de Psicologia de São Paulo</span>
            </div>
          </div>

          {/* Nav Links Col */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#C5A059]">
              Navegação
            </h4>
            <ul className="space-y-2 text-sm text-[#E8E3D9]/80 font-light">
              <li><a href="#hero" className="hover:text-white transition-colors">Início</a></li>
              <li><a href="#sobre" className="hover:text-white transition-colors">Sobre a Psicóloga</a></li>
              <li><a href="#especialidades" className="hover:text-white transition-colors">Especialidades</a></li>
              <li><a href="#depoimentos" className="hover:text-white transition-colors">Depoimentos</a></li>
              <li><a href="#contato" className="hover:text-white transition-colors">Contato & Agendamento</a></li>
            </ul>
          </div>

          {/* Clinic & Hours Col */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#C5A059]">
              Atendimento & Consultório
            </h4>
            <p className="text-xs text-[#E8E3D9]/80 leading-relaxed">
              {PSYCHOLOGIST_INFO.address}
            </p>
            <p className="text-xs text-[#E8E3D9]/80">
              {PSYCHOLOGIST_INFO.hours}
            </p>

            <div className="pt-3">
              <button
                onClick={onOpenBookingModal}
                className="bg-[#C5A059] hover:bg-[#B89354] text-white text-xs font-semibold uppercase tracking-wider px-5 py-2.5 rounded-full shadow-sm transition-colors"
              >
                Agendar Consulta
              </button>
            </div>
          </div>

        </div>

        {/* Ethical Disclaimer */}
        <div className="py-8 text-xs text-[#9CA3AF] leading-relaxed border-b border-white/5 space-y-2">
          <p>
            <strong className="text-[#E8E3D9]">Aviso Ético & Legal:</strong> A psicoterapia não substitui atendimentos de urgência ou emergência psiquiátrica. Caso você esteja vivenciando uma crise emocional grave ou risco de vida, procure o serviço de emergência mais próximo (SAMU 192 ou UPA) ou entre em contato com o Centro de Valorização da Vida (CVV) ligando gratuitamente para o número <strong>188</strong> (atendimento 24h).
          </p>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#827D78]">
          <p>© {new Date().getFullYear()} {PSYCHOLOGIST_INFO.name}. Todos os direitos reservados.</p>
          
          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-xs text-[#D4C5B3] hover:text-white transition-colors p-2"
          >
            <span>Voltar ao topo</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
}
