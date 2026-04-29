import React, { createContext, useContext, useState } from 'react';
import { User, Vehicle, ChargingStation, Booking } from '../types';
import { mockUser, mockVehicles, mockStations } from '../mock/data';

interface AppContextType {
  user: User;
  vehicles: Vehicle[];
  stations: ChargingStation[];
  bookings: Booking[];
  addBooking: (booking: Omit<Booking, 'id'>) => void;
  isLoading: boolean;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user] = useState<User>(mockUser);
  const [vehicles] = useState<Vehicle[]>(mockVehicles);
  const [stations] = useState<ChargingStation[]>(mockStations);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [isLoading] = useState(false);

  const addBooking = (newBooking: Omit<Booking, 'id'>) => {
    const booking: Booking = {
      ...newBooking,
      id: Math.random().toString(36).substr(2, 9),
    };
    setBookings((prev) => [...prev, booking]);
  };

  return (
    <AppContext.Provider value={{ user, vehicles, stations, bookings, addBooking, isLoading }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
