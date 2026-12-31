import { ExternalLink, MessageCircle } from 'lucide-react';
import { buildDirectWhatsAppUrl } from '../utils/pousadaLogic';

export function ReservationSection() {
  const whatsappUrl = buildDirectWhatsAppUrl();

  return (
    <section id="reserva" className="py-16 lg:py-24 bg-[#F8FAFC]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-2xl bg-white border border-slate-200 text-center">
          <p className="text-sm font-semibold text-[#D97706] tracking-wide">
            Reserva Direta · Atendimento Humano
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#0B3B49] tracking-tight [text-wrap:balance]">
            Fale direto com a pousada pelo WhatsApp.
          </h2>
          <p className="mt-4 text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Consulte disponibilidade para as suas datas, tire dúvidas sobre nossas 11 suítes, piscina e condições da lagoa, e faça sua reserva sem taxas intermediárias.
          </p>

          <div className="mt-8 flex justify-center">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="direct-whatsapp-link"
              className="inline-flex items-center justify-center gap-3 px-7 py-4 text-base font-semibold text-white bg-[#0B3B49] hover:bg-[#082D38] rounded-xl transition-colors whitespace-nowrap min-h-[52px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0B3B49]"
            >
              <MessageCircle className="w-5 h-5" aria-hidden="true" />
              <span>Reservar pelo WhatsApp</span>
              <ExternalLink className="w-4 h-4 opacity-80" aria-hidden="true" />
            </a>
          </div>

          <p className="mt-5 text-xs sm:text-sm text-slate-500">
            Atendimento diário · Café da manhã regional incluso em todas as diárias · Barra Nova, Cascavel (CE)
          </p>
        </div>
      </div>
    </section>
  );
}
