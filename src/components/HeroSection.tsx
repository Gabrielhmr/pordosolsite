import { ArrowDownRight } from 'lucide-react';
import { HERO_IMAGE } from '../data/pousadaData';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  onReserveClick: () => void;
  onExploreKiteClick: () => void;
}

export function HeroSection({ onReserveClick, onExploreKiteClick }: HeroSectionProps) {
  return (
    <section id="topo" className="bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-8 lg:pt-10 lg:pb-12">
        {/* Dominant 16:9 / 21:9 Golden Hour Coastal Visual */}
        <div className="relative rounded-2xl overflow-hidden border border-slate-200 bg-[#0B3B49] min-h-[440px] sm:min-h-[460px] lg:min-h-0 lg:aspect-[21/9] flex items-end">
          <SafeImage
            src={HERO_IMAGE}
            alt="Vista panorâmica ao pôr do sol da Pousada Pôr do Sol com piscina frente à lagoa da Foz do Rio Choró e kitesurfistas em Barra Nova, Ceará"
            fallbackTitle="Pousada Pôr do Sol · Barra Nova"
            className="absolute inset-0 w-full h-full object-cover"
          />

          {/* Measured contrast scrim >= 4.5:1 */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#07232C]/92 via-[#07232C]/55 to-[#07232C]/20"
          />

          <div className="relative z-10 w-full p-6 sm:p-10 lg:p-12 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs sm:text-sm font-medium text-amber-300 tracking-wide mb-2">
                Barra Nova · Cascavel, Ceará · Foz do Rio Choró
              </p>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-[52px] font-semibold text-white leading-[1.08] tracking-tight [text-wrap:balance]">
                Descanso para a família, vento constante para o seu kite.
              </h1>
              <p className="mt-3 sm:mt-4 text-sm sm:text-base text-slate-100/95 max-w-xl leading-relaxed">
                Uma pousada intimista pé na areia com 11 suítes, piscina frente mar e acesso direto à lagoa de água plana mais procurada do litoral leste cearense.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={onReserveClick}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-[#07232C] bg-[#F59E0B] hover:bg-[#D97706] hover:text-white rounded-xl transition-colors whitespace-nowrap shrink-0 min-h-[44px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>Consultar Disponibilidade</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onExploreKiteClick}
                className="inline-flex items-center justify-center px-5 py-3.5 text-sm sm:text-base font-medium text-white bg-white/15 hover:bg-white/25 backdrop-blur-sm border border-white/30 rounded-xl transition-colors whitespace-nowrap shrink-0 min-h-[44px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Ver Vento ao Vivo
              </button>
            </div>
          </div>
        </div>

        {/* Full-width 4-column summary strip directly below hero */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 sm:p-5 rounded-xl bg-[#F8FAFC] border border-slate-200/90">
            <p className="text-xs font-medium text-slate-500">Reputação Booking.com</p>
            <p className="mt-1 font-display text-xl font-semibold text-[#0B3B49] tabular-nums">
              9,2 / 10 · Fantástico
            </p>
            <p className="mt-0.5 text-xs text-slate-600">Destaque em hospitalidade e limpeza</p>
          </div>

          <div className="p-4 sm:p-5 rounded-xl bg-[#F8FAFC] border border-slate-200/90">
            <p className="text-xs font-medium text-slate-500">Spot de Kitesurf</p>
            <p className="mt-1 font-display text-xl font-semibold text-[#0B3B49] tabular-nums">
              15 – 25 nós · Flat
            </p>
            <p className="mt-0.5 text-xs text-slate-600">Lagoa rasa na foz do Rio Choró</p>
          </div>

          <div className="p-4 sm:p-5 rounded-xl bg-[#F8FAFC] border border-slate-200/90">
            <p className="text-xs font-medium text-slate-500">Para Famílias</p>
            <p className="mt-1 font-display text-xl font-semibold text-[#0B3B49]">
              11 Suítes &amp; Piscina
            </p>
            <p className="mt-0.5 text-xs text-slate-600">Café da manhã incluso e pé na areia</p>
          </div>

          <div className="p-4 sm:p-5 rounded-xl bg-[#F8FAFC] border border-slate-200/90">
            <p className="text-xs font-medium text-slate-500">Localização</p>
            <p className="mt-1 font-display text-xl font-semibold text-[#0B3B49] tabular-nums">
              78 km de Fortaleza
            </p>
            <p className="mt-0.5 text-xs text-slate-600">Barra Nova · Próximo a Morro Branco</p>
          </div>
        </div>
      </div>
    </section>
  );
}
