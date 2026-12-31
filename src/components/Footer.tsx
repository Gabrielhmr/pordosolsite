import { POUSADA_WHATSAPP_NUMBER } from '../utils/pousadaLogic';

export function Footer() {
  return (
    <footer className="bg-[#0B3B49] text-slate-200 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-10 border-b border-white/15">
          <div>
            <p className="font-display text-xl font-semibold text-white">
              Pousada Pôr do Sol
            </p>
            <p className="mt-2 text-sm text-slate-300 leading-relaxed max-w-xs">
              Hospedagem familiar e spot de kitesurf pé na areia em Barra Nova, Cascavel — Ceará.
            </p>
          </div>

          <div className="text-sm space-y-1.5">
            <p className="font-semibold text-white">Localização</p>
            <p className="text-slate-300">Praia de Barra Nova · Foz do Rio Choró</p>
            <p className="text-slate-300">Cascavel, CE · CEP 62850-000</p>
            <p className="text-slate-300">A ~78 km de Fortaleza e 15 min de Morro Branco</p>
          </div>

          <div className="text-sm space-y-2">
            <p className="font-semibold text-white">Atendimento &amp; Reservas</p>
            <p className="text-slate-300">Recepção e suporte diário para reservas diretas.</p>
            <a
              href={`https://wa.me/${POUSADA_WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block font-medium text-amber-300 hover:text-amber-200 underline underline-offset-4"
            >
              Falar pelo WhatsApp
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-300">
          <p>© {new Date().getFullYear()} Pousada Pôr do Sol · Barra Nova, CE.</p>
          <div className="flex flex-wrap items-center gap-5">
            <a href="#pousada" className="hover:text-white transition-colors">
              A Pousada
            </a>
            <a href="#kite-ao-vivo" className="hover:text-white transition-colors">
              Vento ao Vivo
            </a>
            <a href="#quartos" className="hover:text-white transition-colors">
              Quartos
            </a>
            <a href="#reserva" className="hover:text-white transition-colors">
              Reservar
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
