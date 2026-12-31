import type { RoomInfo } from '../utils/pousadaLogic';

export interface BookingReview {
  id: string;
  author: string;
  origin: string;
  guestType: 'Família' | 'Kitesurfista' | 'Casal';
  stayDate: string;
  score: number;
  title: string;
  comment: string;
}

export const HERO_IMAGE = '/src/assets/images/hero_barra_nova_sunset_1796508068931.jpg';
export const POUSADA_POOL_BREAKFAST_IMAGE = '/src/assets/images/pousada_piscina_cafe_1796508070654.jpg';
export const LIVE_SPOT_IMAGE = '/src/assets/images/live_kite_spot_1796508068938.jpg';

export const LAGOON_CAMERA_FEED = {
  id: 'foz-choro',
  label: 'Foz do Rio Choró (Lagoa)',
  location: 'Câmera da Lagoa · Barra Nova',
  description:
    'Água rasa e plana protegida das ondas — ponto principal para checar o vento e a maré antes de entrar na água.',
  image: LIVE_SPOT_IMAGE,
  imageAlt:
    'Vista ao vivo da câmera apontada para a lagoa de água rasa e plana da Foz do Rio Choró com kitesurfistas em Barra Nova',
};

export const ROOMS_CATALOG: RoomInfo[] = [
  {
    id: 'suite-superior-vista-mar',
    name: 'Suíte Superior com Vista Mar',
    subtitle: 'Pavimento superior com varanda panorâmica e rede',
    description:
      'Vista aberta para o encontro do Rio Choró com o mar e o pôr do sol de Barra Nova. Ideal para casais ou kitesurfistas que querem acompanhar o vento direto da varanda.',
    capacityLabel: 'Até 2 hóspedes',
    maxGuests: 2,
    beds: '1 cama queen',
    areaSqm: 32,
    pricePerNight: 520,
    categories: ['casal', 'kitesurf'],
    amenities: [
      'Varanda privativa com rede e vista frontal do mar',
      'Ar-condicionado split silencioso',
      'Frigobar e TV tela plana',
      'Wi-Fi gratuito e banheiro privativo',
      'Café da manhã artesanal incluso',
    ],
    image: '/src/assets/images/room_frente_mar_1796508069161.jpg',
    imageAlt:
      'Suíte Superior com Vista Mar, cama queen e varanda privativa com rede de frente para o mar em Barra Nova',
    highlightNote: 'Vista mar privilegiada',
  },
  {
    id: 'quarto-familia-vista-lateral-mar',
    name: 'Quarto Família com Vista Lateral do Mar',
    subtitle: 'Espaço amplo com brisa constante e vista parcial da costa',
    description:
      'Acomodação confortável para famílias ou grupos pequenos que buscam espaço extra com vista lateral para o oceano, ventilação natural e proximidade rápida da praia.',
    capacityLabel: 'Até 4 hóspedes',
    maxGuests: 4,
    beds: '1 cama de casal + 2 camas de solteiro',
    areaSqm: 42,
    pricePerNight: 650,
    categories: ['familia'],
    amenities: [
      'Vista lateral do mar com excelente ventilação',
      'Ar-condicionado e frigobar',
      'TV tela plana e Wi-Fi gratuito',
      'Banheiro privativo amplo',
      'Café da manhã artesanal incluso',
    ],
    image: HERO_IMAGE,
    imageAlt:
      'Vista costeira de Barra Nova próxima ao Quarto Família com Vista Lateral do Mar na Pousada Pôr do Sol',
    highlightNote: 'Amplo com vista lateral do mar',
  },
  {
    id: 'quarto-familia-standard',
    name: 'Quarto Família Standard',
    subtitle: 'Praticidade no térreo perto da piscina e jardim',
    description:
      'Pensado para famílias com crianças que preferem acesso fácil à piscina, ao restaurante e ao jardim da pousada, oferecendo conforto e tranquilidade durante toda a estadia.',
    capacityLabel: 'Até 4 hóspedes',
    maxGuests: 4,
    beds: '1 cama queen + 2 camas de solteiro',
    areaSqm: 40,
    pricePerNight: 600,
    categories: ['familia'],
    amenities: [
      'Acesso prático à piscina e jardim',
      'Ar-condicionado e ventilador',
      'Frigobar e TV tela plana',
      'Espaço para berço sob solicitação',
      'Café da manhã artesanal incluso',
    ],
    image: '/src/assets/images/room_familia_piscina_1796508070032.jpg',
    imageAlt:
      'Quarto Família Standard espaçoso com cama de casal e duas camas de solteiro voltado para o jardim e piscina',
    highlightNote: 'Preferido por famílias com crianças',
  },
  {
    id: 'quarto-triplo-standard',
    name: 'Quarto Triplo Standard',
    subtitle: 'Configuração versátil para amigos em kite trip ou família',
    description:
      'Ideal para três hóspedes em viagem de kitesurf ou passeio em família. Conta com ótimo espaço interno, circulação de ar e fácil acesso à área de guarda-kite e piscina.',
    capacityLabel: 'Até 3 hóspedes',
    maxGuests: 3,
    beds: '1 cama de casal + 1 cama de solteiro (ou 3 solteiro)',
    areaSqm: 30,
    pricePerNight: 510,
    categories: ['kitesurf', 'familia'],
    amenities: [
      'Acesso fácil ao guarda-kite e ducha de água doce',
      'Ar-condicionado split e frigobar',
      'Wi-Fi gratuito e TV tela plana',
      'Banheiro privativo com chuveiro elétrico',
      'Café da manhã artesanal incluso',
    ],
    image: '/src/assets/images/room_standard_kite_1796508069840.jpg',
    imageAlt:
      'Quarto Triplo Standard iluminado com cama de casal e cama de solteiro e janela voltada para os coqueiros',
    highlightNote: 'Ideal para kite trips e trios',
  },
  {
    id: 'suite-dupla-standard',
    name: 'Suíte Dupla Standard',
    subtitle: 'Aconchego e ótimo custo-benefício pé na areia',
    description:
      'Suíte acolhedora em nossa estrutura de 11 suítes. Perfeita para casais ou riders que priorizam descanso silencioso após o dia na lagoa e acesso rápido ao café da manhã e piscina.',
    capacityLabel: 'Até 2 hóspedes',
    maxGuests: 2,
    beds: '1 cama de casal (ou 2 camas de solteiro)',
    areaSqm: 26,
    pricePerNight: 420,
    categories: ['casal', 'kitesurf'],
    amenities: [
      'Configuração casal ou duas camas de solteiro',
      'Ar-condicionado e frigobar',
      'Wi-Fi gratuito e TV tela plana',
      'Estacionamento privativo gratuito',
      'Café da manhã artesanal incluso',
    ],
    image: POUSADA_POOL_BREAKFAST_IMAGE,
    imageAlt:
      'Área da piscina e terraço de café da manhã próximo à Suíte Dupla Standard na Pousada Pôr do Sol',
    highlightNote: 'Ótimo custo-benefício',
  },
];

export const BOOKING_SUBSCORES = [
  { label: 'Atendimento e hospitalidade', score: '9,6' },
  { label: 'Localização pé na areia', score: '9,5' },
  { label: 'Limpeza e conforto', score: '9,4' },
  { label: 'Café da manhã', score: '9,3' },
];

export const BOOKING_REVIEWS: BookingReview[] = [
  {
    id: 'rev-1',
    author: 'Fernanda & Gustavo Alencar',
    origin: 'Fortaleza, CE',
    guestType: 'Família',
    stayDate: 'Outubro de 2025',
    score: 9.8,
    title: 'Hospitalidade impecável e piscina perfeita para as crianças',
    comment:
      'Ficamos no Quarto Família perto do jardim. Os anfitriões são extremamente atenciosos, os quartos são muito limpos e cheirosos e o café da manhã tem tapioca feita na hora e frutas frescas. Nossos filhos aproveitaram a piscina e a lagoa calma com total segurança.',
  },
  {
    id: 'rev-2',
    author: 'Henrique Salles',
    origin: 'São Paulo, SP',
    guestType: 'Kitesurfista',
    stayDate: 'Setembro de 2025',
    score: 9.5,
    title: 'Acordar, checar o vento na varanda e cair direto na lagoa flat',
    comment:
      'Para quem veleja de kite não existe localização melhor em Barra Nova. Saímos da pousada direto para a foz do Rio Choró com vento constante de 18 a 22 nós. A ducha para lavar o equipamento e o clima intimista fazem toda diferença.',
  },
  {
    id: 'rev-3',
    author: 'Camila Vasconcelos',
    origin: 'Recife, PE',
    guestType: 'Casal',
    stayDate: 'Novembro de 2025',
    score: 9.4,
    title: 'Pôr do sol inesquecível e comida maravilhosa no restaurante',
    comment:
      'A pousada tem um clima super acolhedor, bem diferente de grandes resorts impessoais. Almoçamos e jantamos no próprio restaurante com vista para a barra, a rede na varanda e o pôr do sol dourado fecham o dia com chave de ouro.',
  },
];

export const POUSADA_AMENITIES = [
  'Estrutura intimista com 11 suítes privativas e piscina',
  'Piscina ao ar livre com deck e vista para o mar',
  'Café da manhã artesanal regional incluso na diária',
  'Restaurante e bar próprios com pratos regionais e grelhados',
  'Acesso direto pé na areia à Praia e Foz do Rio Choró',
  'Guarda-kite, área de montagem e ducha de água doce',
  'Wi-Fi gratuito e estacionamento privativo no local',
  'Suporte para traslado a partir de Fortaleza (~78 km)',
];
