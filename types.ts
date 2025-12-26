export interface TravelPackage {
  id: string;
  title: string;
  location: string;
  price: number;
  originalPrice: number;
  imageUrl: string;
  days: number;
  rating: number;
  amenities: string[];
}

export interface Hotel {
  id: string;
  name: string;
  location: string;
  basePrice: number; // Preço original (custo)
  imageUrl: string;
  rating: number;
  stars: number;
  amenities: string[];
}

export interface Flight {
  id: string;
  airline: string;
  origin: string;
  destination: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  price: number;
  bookingUrl?: string; // Link para compra
}

export interface Cruise {
  id: string;
  shipName: string;
  route: string;
  nights: number;
  price: number;
  imageUrl: string;
  company: string;
  departureDate: string;
  bookingUrl?: string; // Link para compra
}

export enum Sender {
  User = 'user',
  Bot = 'bot',
}

export interface ChatMessage {
  id: string;
  text: string;
  sender: Sender;
  timestamp: Date;
}

export interface ChatState {
  isOpen: boolean;
  messages: ChatMessage[];
  isLoading: boolean;
}

export type ViewState = 'home' | 'pacotes' | 'hoteis' | 'voos' | 'cruzeiros' | 'receptivos';