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
    image: 'https://images.unsplash.com/photo-1707238202581-229ae487cd2b?q=80&w=600&auto=format&fit=crop', // BYD Dolphin
  },
  {
    id: 'v2',
    model: 'Peugeot e-208',
    brand: 'Peugeot',
    plate: 'EDR2E08',
    battery: 92,
    rangeKm: 312,
    maxRangeKm: 340,
    pricePerDay: 210.00,
    status: 'available',
    image: 'https://images.unsplash.com/photo-1627453819248-f3d9c2860d2b?q=80&w=600&auto=format&fit=crop', // Peugeot e-208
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
    image: 'https://images.unsplash.com/photo-1698226064956-65be49102ca1?q=80&w=600&auto=format&fit=crop', // Renault Kwid e-tech
  },
];

export const mockStations: ChargingStation[] = [
  {
    id: 's1',
    name: 'eDrive Mossoró Centro',
    address: 'Av. João da Escóssia, 1231',
    slotsAvailable: 3,
    power: '22 kW',
    pricePerKwh: 1.89,
    status: 'free',
  },
  {
    id: 's2',
    name: 'eDrive Abolição',
    address: 'Av. Pres. Dutra, 456',
    slotsAvailable: 1,
    power: '22 kW',
    pricePerKwh: 1.99,
    status: 'free',
  },
  {
    id: 's3',
    name: 'eDrive Alto de São Manoel',
    address: 'R. Francisco M. da Silva, 89',
    slotsAvailable: 2,
    power: '22 kW',
    pricePerKwh: 1.79,
    status: 'free',
  },
];
