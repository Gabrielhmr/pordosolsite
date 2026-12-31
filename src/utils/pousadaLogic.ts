export type RoomCategory = 'todos' | 'familia' | 'casal' | 'kitesurf';

export interface RoomInfo {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  capacityLabel: string;
  maxGuests: number;
  beds: string;
  areaSqm: number;
  pricePerNight: number;
  categories: Exclude<RoomCategory, 'todos'>[];
  amenities: string[];
  image: string;
  imageAlt: string;
  highlightNote: string;
}

export const POUSADA_WHATSAPP_NUMBER = '5585999990000';

export function formatCurrencyBRL(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    maximumFractionDigits: 0,
  }).format(value);
}

export function degreesToCompassPt(degrees: number): {
  code: string;
  label: string;
  spotAlignment: string;
} {
  const normalized = ((degrees % 360) + 360) % 360;
  const dirs = [
    { code: 'N', label: 'Norte' },
    { code: 'NNE', label: 'Nor-nordeste' },
    { code: 'NE', label: 'Nordeste' },
    { code: 'ENE', label: 'Lés-nordeste' },
    { code: 'E', label: 'Leste' },
    { code: 'ESE', label: 'Lés-sudeste' },
    { code: 'SE', label: 'Sudeste' },
    { code: 'SSE', label: 'Su-sudeste' },
    { code: 'S', label: 'Sul' },
    { code: 'SSO', label: 'Su-sudoeste' },
    { code: 'SO', label: 'Sudoeste' },
    { code: 'OSO', label: 'Oés-sudoeste' },
    { code: 'O', label: 'Oeste' },
    { code: 'ONO', label: 'Oés-noroeste' },
    { code: 'NO', label: 'Noroeste' },
    { code: 'NNO', label: 'Nor-noroeste' },
  ];
  const index = Math.round(normalized / 22.5) % 16;
  const dir = dirs[index];

  let spotAlignment = 'Vento cruzado no banco de areia';
  if (normalized >= 45 && normalized <= 145) {
    spotAlignment = 'Side-onshore ideal na Foz do Rio Choró';
  } else if (normalized > 145 && normalized <= 190) {
    spotAlignment = 'Onshore constante para lagoa e mar';
  }

  return {
    code: dir.code,
    label: dir.label,
    spotAlignment,
  };
}

export function classifyWindCondition(windKnots: number): {
  statusLabel: string;
  tone: 'light' | 'ideal' | 'strong';
  summary: string;
} {
  if (windKnots < 12) {
    return {
      statusLabel: 'Brisa leve',
      tone: 'light',
      summary: 'Indicado para foil, pranchas grandes ou stand-up na lagoa.',
    };
  }
  if (windKnots <= 23) {
    return {
      statusLabel: 'Condição ideal · Lagoa ativa',
      tone: 'ideal',
      summary: 'Vento clássico do Ceará com água plana na maré seca e média.',
    };
  }
  return {
    statusLabel: 'Vento forte · Velejo intenso',
    tone: 'strong',
    summary: 'Sessão de alta energia para kites menores e manobras de freestyle.',
  };
}

export function filterRooms(
  rooms: RoomInfo[],
  category: RoomCategory
): RoomInfo[] {
  if (category === 'todos') return rooms;
  return rooms.filter((room) => room.categories.includes(category));
}

export function buildDirectWhatsAppUrl(
  roomName?: string,
  whatsappNumber: string = POUSADA_WHATSAPP_NUMBER
): string {
  const text = roomName
    ? `Olá, Pousada Pôr do Sol (Barra Nova)! Gostaria de consultar disponibilidade e valores para: ${roomName}.`
    : 'Olá, Pousada Pôr do Sol (Barra Nova)! Gostaria de consultar disponibilidade e fazer uma reserva.';
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
}
