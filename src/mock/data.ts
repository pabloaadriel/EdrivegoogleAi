import { User, Vehicle, ChargingStation } from '../types';

export const mockUser: User = {
  id: 'user-1',
  name: 'Olá, Motorista! 👋',
  plan: 'weekly',
  freeChargesRemaining: 1,
  totalSaved: 620.45,
  activeRentalId: 'v1',
};

export const mockVehicles: Vehicle[] = [
  {
    id: 'v1',
    model: 'BYD Dolphin',
    brand: 'BYD',
    plate: 'EDR1V23',
    battery: 78,
    rangeKm: 226,
    maxRangeKm: 291,
    pricePerDay: 185.00,
    status: 'rented',
    category: 'Conforto',
    image: 'https://www.byd.com/material/byd-site/br/product/dolphin-mini/order/pc/Orderfront4-Apricitywhite.jpg', 
  },
  {
    id: 'v2',
    model: 'BYD Dolphin Mini',
    brand: 'BYD',
    plate: 'EDR2MINI',
    battery: 100,
    rangeKm: 280,
    maxRangeKm: 280,
    pricePerDay: 155.00,
    status: 'available',
    category: 'Econômica',
    image: 'https://canalve.com.br/wp-content/uploads/2024/08/byd_dolphinmini-polar-black_0001-jpg.webp',
  },
  {
    id: 'v3',
    model: 'Renault Kwid E-Tech',
    brand: 'Renault',
    plate: 'EDR3KWD',
    battery: 45,
    rangeKm: 85,
    maxRangeKm: 185,
    pricePerDay: 140.00,
    status: 'available',
    category: 'Econômica',
    image: 'https://i.ytimg.com/vi/Ba3-Hye6EiU/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLCF0BQTEnYFwT6A81VKa-SiEm2KsQ',
  },
];

export const mockStations: ChargingStation[] = [
  {
    id: 's1',
    name: 'Drive.co Mossoró Centro',
    address: 'Av. João da Escóssia, 1231',
    slotsAvailable: 3,
    power: '22 kW',
    pricePerKwh: 1.89,
    status: 'free',
  },
  {
    id: 's2',
    name: 'Drive.co Abolição',
    address: 'Av. Pres. Dutra, 456',
    slotsAvailable: 1,
    power: '22 kW',
    pricePerKwh: 1.99,
    status: 'free',
  },
  {
    id: 's3',
    name: 'Drive.co Alto de São Manoel',
    address: 'R. Francisco M. da Silva, 89',
    slotsAvailable: 2,
    power: '22 kW',
    pricePerKwh: 1.79,
    status: 'free',
  },
];
