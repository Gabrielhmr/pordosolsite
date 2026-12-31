import { Check } from 'lucide-react';
import { POUSADA_AMENITIES, POUSADA_POOL_BREAKFAST_IMAGE } from '../data/pousadaData';
import { SafeImage } from './SafeImage';

export function AboutSection() {
  return (
    <section id="pousada" className="py-16 lg:py-24 bg-[#F8FAFC] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Editorial Photo */}
          <div className="lg:col-span-5 flex">
            <div className="w-full rounded-2xl overflow-hidden border border-slate-200 bg-white">
              <div className="aspect-[4/3] lg:h-full w-full">
                <SafeImage
                  src={POUSADA_POOL_BREAKFAST_IMAGE}
                  alt="Piscina de borda curva e mesa de café da manhã com frutas tropicais, tapioca e vista para o mar na Pousada Pôr do Sol"
                  fallbackTitle="Piscina e Café da Manhã · Barra Nova"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Pousada Information */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
            <div>
              <p className="text-sm font-semibold text-[#D97706] tracking-wide">
                Sobre a Pousada · Cascavel, Ceará
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#0B3B49] tracking-tight [text-wrap:balance]">
                Aconchego familiar a poucos passos da melhor lagoa de kite da região.
              </h2>
              <p className="mt-4 text-base text-slate-600 leading-relaxed">
                Localizada em Barra Nova, no município de Cascavel (a cerca de 1h15 de Fortaleza), a Pousada Pôr do Sol combina a calma de uma hospedagem familiar com 11 suítes à energia do encontro do Rio Choró com o Oceano Atlântico.
              </p>
            </div>

            {/* Dual Audience Highlights (No cards within cards - clean hairline divider & columns) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-slate-200">
              <div>
                <h3 className="font-display text-xl font-semibold text-[#0B3B49]">
                  Para toda a família
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  Piscina ao ar livre rodeada por jardim, suítes amplas para até 4 pessoas, café da manhã variado incluso na diária e restaurante próprio com pratos regionais e grelhados — tudo em ambiente seguro e tranquilo.
                </p>
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold text-[#0B3B49]">
                  Para o kitesurfista
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  Velejo saindo praticamente da porta da pousada: água rasa e plana na foz para evoluir manobras, área dedicada para guardar equipamentos, ducha de água doce e acesso fácil a downwinds rumo a Morro Branco.
                </p>
              </div>
            </div>

            {/* Clean Amenities Grid */}
            <div className="pt-6 border-t border-slate-200">
              <h3 className="text-sm font-semibold text-[#0B3B49] mb-4">
                Estrutura e comodidades incluídas
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-slate-700">
                {POUSADA_AMENITIES.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check
                      className="w-4 h-4 text-[#0B3B49] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
