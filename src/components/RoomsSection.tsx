import { useState } from 'react';
import { BedDouble, Check, ExternalLink, Users, X } from 'lucide-react';
import { ROOMS_CATALOG } from '../data/pousadaData';
import {
  buildDirectWhatsAppUrl,
  filterRooms,
  formatCurrencyBRL,
  type RoomCategory,
  type RoomInfo,
} from '../utils/pousadaLogic';
import { SafeImage } from './SafeImage';

const CATEGORY_TABS: { id: RoomCategory; label: string }[] = [
  { id: 'todos', label: 'Todas as Suítes' },
  { id: 'familia', label: 'Família' },
  { id: 'casal', label: 'Casal & Vista Mar' },
  { id: 'kitesurf', label: 'Kitesurf' },
];

export function RoomsSection() {
  const [activeCategory, setActiveCategory] = useState<RoomCategory>('todos');
  const [modalRoom, setModalRoom] = useState<RoomInfo | null>(null);

  const visibleRooms = filterRooms(ROOMS_CATALOG, activeCategory);
  const isOddCount = visibleRooms.length % 2 === 1;

  return (
    <section id="quartos" className="py-16 lg:py-24 bg-[#F8FAFC] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#D97706] tracking-wide">
              Acomodações · 11 Suítes Disponíveis
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#0B3B49] tracking-tight [text-wrap:balance]">
              Quartos e suítes para descansar em família ou entre velejadas.
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Todas as acomodações incluem café da manhã regional, ar-condicionado, Wi-Fi gratuito, TV de tela plana e banheiro privativo.
            </p>
          </div>

          {/* Interactive Category Filter Buttons */}
          <div
            role="tablist"
            aria-label="Filtrar suítes por perfil"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-xl self-start lg:self-auto"
          >
            {CATEGORY_TABS.map((tab) => {
              const active = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3B49] ${
                    active
                      ? 'bg-[#0B3B49] text-white font-semibold'
                      : 'text-slate-600 hover:text-[#0B3B49]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Rooms Grid (first card spans 2 columns horizontally when odd count so layout stays balanced) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8" data-testid="rooms-grid">
          {visibleRooms.map((room, index) => {
            const featuredHorizontal = isOddCount && index === 0;
            return (
              <article
                key={room.id}
                className={`rounded-2xl overflow-hidden bg-white border border-slate-200 transition-transform duration-200 hover:-translate-y-0.5 ${
                  featuredHorizontal
                    ? 'md:col-span-2 grid grid-cols-1 md:grid-cols-12'
                    : 'flex flex-col'
                }`}
              >
                <div
                  className={
                    featuredHorizontal
                      ? 'md:col-span-6 aspect-[4/3] md:aspect-auto md:min-h-[340px] w-full overflow-hidden bg-slate-100'
                      : 'aspect-[4/3] w-full overflow-hidden bg-slate-100'
                  }
                >
                  <SafeImage
                    src={room.image}
                    alt={room.imageAlt}
                    fallbackTitle={room.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div
                  className={`p-6 sm:p-7 flex-1 flex flex-col justify-between gap-6 ${
                    featuredHorizontal ? 'md:col-span-6' : ''
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
                      <span>{room.capacityLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{room.areaSqm} m²</span>
                      <span aria-hidden="true">·</span>
                      <span>{room.highlightNote}</span>
                    </div>

                    <h3 className="mt-2 font-display text-2xl font-semibold text-[#0B3B49]">
                      {room.name}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#D97706]">
                      {room.subtitle}
                    </p>

                    <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                      {room.description}
                    </p>

                    <div className="mt-4 pt-4 border-t border-slate-100 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-600">
                      <span className="inline-flex items-center gap-1.5">
                        <BedDouble className="w-4 h-4 text-[#0B3B49]" aria-hidden="true" />
                        <span>{room.beds}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Users className="w-4 h-4 text-[#0B3B49]" aria-hidden="true" />
                        <span>{room.capacityLabel}</span>
                      </span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <span className="text-xs text-slate-500 block">Diária a partir de</span>
                      <span className="font-display text-2xl font-semibold text-[#0B3B49] tabular-nums">
                        {formatCurrencyBRL(room.pricePerNight)}
                      </span>
                      <span className="text-xs text-slate-500"> / noite</span>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => setModalRoom(room)}
                        className="px-4 py-2.5 text-sm font-medium text-[#0B3B49] bg-[#F8FAFC] hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[42px] cursor-pointer"
                      >
                        Ver Detalhes
                      </button>
                      <a
                        href={buildDirectWhatsAppUrl(room.name)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-white bg-[#0B3B49] hover:bg-[#082D38] rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[42px]"
                      >
                        <span>Reservar no WhatsApp</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Room Detail Modal */}
      {modalRoom && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="room-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#07232C]/70 backdrop-blur-sm"
          onClick={() => setModalRoom(null)}
        >
          <div
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white border border-slate-200 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] w-full bg-slate-100">
              <SafeImage
                src={modalRoom.image}
                alt={modalRoom.imageAlt}
                fallbackTitle={modalRoom.name}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                aria-label="Fechar detalhes da suíte"
                onClick={() => setModalRoom(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/95 text-[#0B3B49] hover:bg-white flex items-center justify-center shadow-md cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-5">
              <div>
                <p className="text-xs font-medium text-slate-500">
                  {modalRoom.capacityLabel} · {modalRoom.areaSqm} m² · {modalRoom.beds}
                </p>
                <h3
                  id="room-modal-title"
                  className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-[#0B3B49]"
                >
                  {modalRoom.name}
                </h3>
                <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
                  {modalRoom.description}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-200">
                <h4 className="text-sm font-semibold text-[#0B3B49] mb-3">
                  Comodidades desta acomodação
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-slate-700">
                  {modalRoom.amenities.map((amenity) => (
                    <li key={amenity} className="flex items-start gap-2">
                      <Check
                        className="w-4 h-4 text-[#0B3B49] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{amenity}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="text-xs text-slate-500 block">Tarifa direta estimada</span>
                  <span className="font-display text-2xl font-semibold text-[#0B3B49] tabular-nums">
                    {formatCurrencyBRL(modalRoom.pricePerNight)}
                  </span>
                  <span className="text-xs text-slate-500"> / noite com café da manhã</span>
                </div>

                <a
                  href={buildDirectWhatsAppUrl(modalRoom.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0B3B49] hover:bg-[#082D38] rounded-xl transition-colors whitespace-nowrap min-h-[44px]"
                >
                  <span>Consultar no WhatsApp</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
