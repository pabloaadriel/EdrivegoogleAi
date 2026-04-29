export interface User {
  id: string;
  name: string;
  plan: 'weekly' | 'monthly';
  freeChargesRemaining: number;
  totalSaved: number;
  activeRentalId?: string;
}

export interface Vehicle {
  id: string;
  model: string;
  plate: string;
  brand: string;
  battery: number;
  rangeKm: number;
  maxRangeKm: number;
  pricePerDay: number;
  status: 'available' | 'rented' | 'maintenance';
  category: 'Econômica' | 'Conforto' | 'Premium';
  image: string;
}

export interface ChargingStation {
  id: string;
  name: string;
  address: string;
  slotsAvailable: number;
  power: string;
  pricePerKwh: number;
  status: 'free' | 'busy' | 'reserved';
}

export interface Booking {
  id: string;
  userId: string;
  type: 'vehicle' | 'recharge';
  assetId: string;
  date: string;
  timeSlot?: string;
  value: number;
  status: 'pending' | 'confirmed' | 'cancelled' | 'active';
}

export interface Transaction {
  id: string;
  userId: string;
  description: string;
  amount: number;
  date: string;
  type: 'payment' | 'credit';
}
