import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X } from 'lucide-react';
import { PSYCHOLOGIST_INFO } from '../data/psychologyData';

export default function FloatingWhatsApp() {
  const [showTooltip, setShowTooltip] = useState(true);

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-2">
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-2xl p-4 shadow-xl border border-[#E8E3D9] max-w-xs relative text-left"
          >
            <button
              onClick={() => setShowTooltip(false)}
              className="absolute top-2 right-2 text-[#9CA3AF] hover:text-[#1A1918] p-1 rounded-full"
              aria-label="Fechar mensagem"
            >
              <X className="w-3.5 h-3.5" />
            </button>

            <div className="flex items-center gap-2 mb-1.5">
              <span className="w-2 h-2 rounded-full bg-[#25D366] animate-ping" />
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#25D366]">Online Agora</span>
            </div>

            <p className="text-xs font-medium text-[#1A1918] leading-snug">
              Olá! Precisa de ajuda ou informações sobre horários de consulta?
            </p>

            <a
              href={PSYCHOLOGIST_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 text-[11px] font-bold text-[#C5A059] hover:underline inline-block"
            >
              Iniciar conversa no WhatsApp →
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.a
        href={PSYCHOLOGIST_INFO.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-2xl hover:shadow-emerald-500/30 transition-all relative group"
        aria-label="Falar no WhatsApp com a Dra. Helena Vance"
        id="floating-whatsapp-button"
      >
        <MessageSquare className="w-7 h-7 fill-current" />
        <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#C5A059] border-2 border-white flex items-center justify-center text-[9px] font-bold">
          1
        </span>
      </motion.a>
    </div>
  );
}
