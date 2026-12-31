import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildDirectWhatsAppUrl,
  classifyWindCondition,
  degreesToCompassPt,
  filterRooms,
  type RoomInfo,
} from './pousadaLogic';

const sampleRooms: RoomInfo[] = [
  {
    id: 'suite-superior-vista-mar',
    name: 'Suíte Superior com Vista Mar',
    subtitle: 'Vista panorâmica',
    description: 'Vista mar',
    capacityLabel: '2 adultos',
    maxGuests: 2,
    beds: '1 cama queen',
    areaSqm: 32,
    pricePerNight: 520,
    categories: ['casal', 'kitesurf'],
    amenities: ['Ar-condicionado', 'Varanda com rede'],
    image: '/img1.jpg',
    imageAlt: 'Suíte',
    highlightNote: 'Vista mar',
  },
  {
    id: 'quarto-familia-standard',
    name: 'Quarto Família Standard',
    subtitle: 'Acesso à piscina',
    description: 'Para famílias',
    capacityLabel: '4 pessoas',
    maxGuests: 4,
    beds: '1 casal + 2 solteiro',
    areaSqm: 40,
    pricePerNight: 620,
    categories: ['familia'],
    amenities: ['Ar-condicionado', 'Piscina'],
    image: '/img2.jpg',
    imageAlt: 'Família',
    highlightNote: 'Família',
  },
];

test('degreesToCompassPt converts trade wind angles accurately', () => {
  const ese = degreesToCompassPt(112);
  assert.equal(ese.code, 'ESE');
  assert.equal(ese.label, 'Lés-sudeste');
  assert.match(ese.spotAlignment, /Side-onshore/);

  const east = degreesToCompassPt(90);
  assert.equal(east.code, 'E');
});

test('classifyWindCondition classifies light, ideal, and strong winds', () => {
  assert.equal(classifyWindCondition(9).tone, 'light');
  assert.equal(classifyWindCondition(19).tone, 'ideal');
  assert.equal(classifyWindCondition(27).tone, 'strong');
});

test('filterRooms filters by category correctly', () => {
  assert.equal(filterRooms(sampleRooms, 'todos').length, 2);
  assert.equal(filterRooms(sampleRooms, 'familia').length, 1);
  assert.equal(filterRooms(sampleRooms, 'familia')[0].id, 'quarto-familia-standard');
  assert.equal(filterRooms(sampleRooms, 'kitesurf').length, 1);
});

test('buildDirectWhatsAppUrl creates encoded direct WhatsApp links with or without room name', () => {
  const generalUrl = buildDirectWhatsAppUrl(undefined, '5585999990000');
  assert.ok(generalUrl.startsWith('https://wa.me/5585999990000?text='));
  assert.match(decodeURIComponent(generalUrl), /Pousada Pôr do Sol/);

  const roomUrl = buildDirectWhatsAppUrl('Suíte Superior com Vista Mar', '5585999990000');
  assert.match(decodeURIComponent(roomUrl), /Suíte Superior com Vista Mar/);
});
