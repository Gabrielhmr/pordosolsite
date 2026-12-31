import { Star } from 'lucide-react';
import { BOOKING_REVIEWS, BOOKING_SUBSCORES } from '../data/pousadaData';

export function ReviewsSection() {
  return (
    <section id="avaliacoes" className="py-16 lg:py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Rating Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start pb-12 border-b border-slate-200">
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#D97706] tracking-wide">
              Avaliações Verificadas · Booking.com
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#0B3B49] tracking-tight [text-wrap:balance]">
              Nota 9,2 de 10 pelos hóspedes que já viveram esse pôr do sol.
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Famílias e kitesurfistas destacam o acolhimento próximo da equipe, o café da manhã fresco e a localização privilegiada de frente para o mar e a lagoa.
            </p>

            <div className="mt-6 inline-flex items-baseline gap-3 p-4 rounded-xl bg-[#F8FAFC] border border-slate-200">
              <span className="font-display text-4xl font-semibold text-[#0B3B49] tabular-nums">
                9,2
              </span>
              <div>
                <p className="text-sm font-semibold text-[#0B3B49]">Fantástico no Booking</p>
                <p className="text-xs text-slate-500">Média geral em Barra Nova, Cascavel</p>
              </div>
            </div>
          </div>

          {/* Subscore Bars */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {BOOKING_SUBSCORES.map((item) => {
              const numeric = Number(item.score.replace(',', '.'));
              const pct = Math.min(100, numeric * 10);
              return (
                <div
                  key={item.label}
                  className="p-5 rounded-xl bg-[#F8FAFC] border border-slate-200"
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-sm font-medium text-slate-700">{item.label}</span>
                    <span className="font-mono text-base font-semibold text-[#0B3B49] tabular-nums">
                      {item.score}
                    </span>
                  </div>
                  <div className="mt-3 h-2 w-full bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#0B3B49] rounded-full"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Best Booking Comments */}
        <div className="pt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {BOOKING_REVIEWS.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between p-6 rounded-2xl bg-[#F8FAFC] border border-slate-200"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-3">
                  <span>
                    {review.guestType} · {review.stayDate}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono font-semibold text-[#0B3B49] tabular-nums">
                    <Star className="w-3.5 h-3.5 fill-[#F59E0B] text-[#F59E0B]" aria-hidden="true" />
                    {review.score.toFixed(1).replace('.', ',')}
                  </span>
                </div>

                <h3 className="font-display text-lg font-semibold text-[#0B3B49] leading-snug">
                  “{review.title}”
                </h3>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                  {review.comment}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-200 text-xs">
                <p className="font-semibold text-[#0B3B49]">{review.author}</p>
                <p className="text-slate-500">{review.origin}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
