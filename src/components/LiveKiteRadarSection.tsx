import { useEffect, useState } from 'react';
import { Compass, ExternalLink, RefreshCw, Video, Waves, Wind } from 'lucide-react';
import { LAGOON_CAMERA_FEED } from '../data/pousadaData';
import { classifyWindCondition, degreesToCompassPt } from '../utils/pousadaLogic';
import { SafeImage } from './SafeImage';

interface LiveSpotData {
  windKnots: number;
  gustKnots: number;
  directionDeg: number;
  temperatureC: number;
  updatedAtLabel: string;
  sourceMode: 'live' | 'fallback';
}

const FALLBACK_SPOT_DATA: LiveSpotData = {
  windKnots: 19,
  gustKnots: 23,
  directionDeg: 112,
  temperatureC: 29,
  updatedAtLabel: 'Referência sazonal · Barra Nova',
  sourceMode: 'fallback',
};

function formatFortalezaTime(date: Date): string {
  try {
    return new Intl.DateTimeFormat('pt-BR', {
      timeZone: 'America/Fortaleza',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  } catch {
    return date.toTimeString().slice(0, 5);
  }
}

export function LiveKiteRadarSection() {
  const [spotData, setSpotData] = useState<LiveSpotData>(FALLBACK_SPOT_DATA);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [clockLabel, setClockLabel] = useState<string>(() =>
    formatFortalezaTime(new Date())
  );

  const fetchLiveWind = async () => {
    setIsLoading(true);
    try {
      const controller = new AbortController();
      const timeoutId = window.setTimeout(() => controller.abort(), 5000);

      // Coordinates for Barra Nova (Foz do Rio Choró), Cascavel - CE
      const url =
        'https://api.open-meteo.com/v1/forecast?latitude=-4.1139&longitude=-38.1419&current=temperature_2m,wind_speed_10m,wind_direction_10m,wind_gusts_10m&wind_speed_unit=kn&timezone=America%2FFortaleza';

      const response = await fetch(url, { signal: controller.signal });
      window.clearTimeout(timeoutId);

      if (!response.ok) {
        throw new Error('Weather API unavailable');
      }

      const data = await response.json();
      const current = data?.current;

      if (!current || typeof current.wind_speed_10m !== 'number') {
        throw new Error('Malformed weather payload');
      }

      setSpotData({
        windKnots: Math.round(current.wind_speed_10m),
        gustKnots: Math.round(current.wind_gusts_10m ?? current.wind_speed_10m + 4),
        directionDeg: Math.round(current.wind_direction_10m ?? 112),
        temperatureC: Math.round(current.temperature_2m ?? 29),
        updatedAtLabel: `Atualizado às ${formatFortalezaTime(new Date())} (BRT)`,
        sourceMode: 'live',
      });
    } catch {
      setSpotData((prev) => ({
        ...FALLBACK_SPOT_DATA,
        updatedAtLabel:
          prev.sourceMode === 'live'
            ? prev.updatedAtLabel
            : 'Previsão padrão · Estação Barra Nova',
      }));
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchLiveWind();
    const timer = window.setInterval(() => {
      setClockLabel(formatFortalezaTime(new Date()));
    }, 30000);
    return () => window.clearInterval(timer);
  }, []);

  const compass = degreesToCompassPt(spotData.directionDeg);
  const windStatus = classifyWindCondition(spotData.windKnots);

  return (
    <section id="kite-ao-vivo" className="py-16 lg:py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-10">
          <p className="text-sm font-semibold text-[#D97706] tracking-wide">
            KiteRadar &amp; Câmera da Lagoa · Barra Nova
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#0B3B49] tracking-tight [text-wrap:balance]">
            Condições ao vivo na Foz do Rio Choró.
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Confira a câmera apontada para a lagoa em frente à pousada, além da velocidade e direção do vento em nós antes de entrar na água.
          </p>
        </div>

        {/* Main Split: Single Lagoon Live Cam + Wind Telemetry */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Single Live Cam Feed pointing at the Lagoon */}
          <div className="lg:col-span-7 flex flex-col rounded-2xl overflow-hidden border border-slate-200 bg-[#07232C] text-white">
            <div className="px-4 sm:px-5 py-3.5 bg-[#0B3B49] border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 text-xs sm:text-sm font-medium">
                <Video className="w-4 h-4 text-amber-300" aria-hidden="true" />
                <span>AO VIVO · {LAGOON_CAMERA_FEED.location}</span>
              </div>
              <span className="font-mono text-xs text-slate-200 tabular-nums">
                {clockLabel} BRT · {spotData.temperatureC}°C
              </span>
            </div>

            <div className="relative flex-1 min-h-[280px] sm:min-h-[340px] w-full overflow-hidden">
              <SafeImage
                src={LAGOON_CAMERA_FEED.image}
                alt={LAGOON_CAMERA_FEED.imageAlt}
                fallbackTitle={LAGOON_CAMERA_FEED.label}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#07232C]/85 via-transparent to-[#07232C]/20"
              />

              {/* Live Overlay Telemetry */}
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <p className="font-display text-lg sm:text-xl font-semibold text-white">
                    {LAGOON_CAMERA_FEED.label}
                  </p>
                  <p className="mt-1 text-xs sm:text-sm text-slate-200 max-w-md">
                    {LAGOON_CAMERA_FEED.description}
                  </p>
                </div>

                <div className="bg-[#07232C]/85 backdrop-blur-sm border border-white/15 rounded-xl px-4 py-2.5 shrink-0">
                  <p className="text-[11px] text-amber-300 font-medium">Vento na lagoa</p>
                  <p className="font-mono text-xl font-semibold text-white tabular-nums">
                    {spotData.windKnots} nós · {compass.code}
                  </p>
                </div>
              </div>
            </div>

            {/* Live Card Footer: Windguru & WindRadar */}
            <div className="px-4 sm:px-5 py-3.5 bg-[#082B36] border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-slate-300">
                Previsão detalhada do spot:
              </span>
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href="https://www.windguru.cz/int/index.php"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium text-white bg-white/10 hover:bg-white/20 border border-white/15 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[38px]"
                >
                  <span>Windguru Barra Nova</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <a
                  href="https://play.google.com/store/search?q=windradar+kiteradar&c=apps"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium text-white bg-white/10 hover:bg-white/20 border border-white/15 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[38px]"
                >
                  <span>WindRadar / KiteRadar</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right: Real-Time Wind Metrics */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-7">
            <div className="space-y-6">
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-200">
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    {spotData.sourceMode === 'live'
                      ? 'Leitura meteorológica ao vivo'
                      : 'Condição média do spot'}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
                    {spotData.updatedAtLabel}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={fetchLiveWind}
                  disabled={isLoading}
                  aria-label="Atualizar leitura do vento"
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#0B3B49] bg-white hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer disabled:opacity-60"
                >
                  <RefreshCw
                    className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`}
                    aria-hidden="true"
                  />
                  <span>{isLoading ? 'Atualizando' : 'Atualizar'}</span>
                </button>
              </div>

              {/* Primary Wind Metrics */}
              <div className="grid grid-cols-2 gap-4 pb-6 border-b border-slate-200">
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                    <Wind className="w-4 h-4 text-[#0B3B49]" aria-hidden="true" />
                    <span>Vento médio</span>
                  </div>
                  <p className="mt-1.5 font-mono text-3xl sm:text-4xl font-semibold text-[#0B3B49] tabular-nums">
                    {spotData.windKnots} <span className="text-base font-normal">nós</span>
                  </p>
                  <p className="mt-1 text-xs text-slate-600 tabular-nums">
                    Rajadas até {spotData.gustKnots} nós
                  </p>
                </div>

                <div>
                  <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                    <Compass className="w-4 h-4 text-[#0B3B49]" aria-hidden="true" />
                    <span>Direção</span>
                  </div>
                  <p className="mt-1.5 font-mono text-3xl sm:text-4xl font-semibold text-[#0B3B49] tabular-nums">
                    {compass.code}{' '}
                    <span className="text-base font-normal">{spotData.directionDeg}°</span>
                  </p>
                  <p className="mt-1 text-xs text-slate-600">{compass.label}</p>
                </div>
              </div>

              {/* Status summary */}
              <div>
                <div className="flex items-center gap-2 text-sm font-semibold text-[#0B3B49]">
                  <Waves className="w-4 h-4 text-[#D97706] shrink-0" aria-hidden="true" />
                  <span>{windStatus.statusLabel}</span>
                </div>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {compass.spotAlignment}. {windStatus.summary}
                </p>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-slate-200 text-xs text-slate-500 leading-relaxed">
              Temporada principal de ventos alísios de julho a dezembro, com média entre 15 e 25 nós na lagoa flat de Barra Nova.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
