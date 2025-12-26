import { TravelPackage, Hotel, Flight, Cruise } from './types';

export const POPULAR_PACKAGES: TravelPackage[] = [
  // --- NORTE ---
  {
    id: 'eco1',
    title: 'Alter do Chão: Caribe Amazônico',
    location: 'Santarém, Pará (Norte)',
    price: 2450,
    originalPrice: 3100,
    imageUrl: 'https://images.unsplash.com/photo-1543796859-9941a4993a03?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    days: 5,
    rating: 4.9,
    amenities: ['Ilha do Amor', 'Rio Tapajós', 'Passeio de Barco', 'Pousada Charmosa']
  },
  {
    id: 'eco2',
    title: 'Expedição Amazonas Selvagem',
    location: 'Manaus, Amazonas (Norte)',
    price: 3200,
    originalPrice: 4000,
    imageUrl: 'https://images.unsplash.com/photo-1546554767-f4e92e59103e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    days: 4,
    rating: 4.8,
    amenities: ['Hotel de Selva', 'Encontro das Águas', 'Focagem Noturna', 'Botos']
  },
  {
    id: 'eco3',
    title: 'Ilha de Marajó: Natureza Exótica',
    location: 'Pará (Norte)',
    price: 1890,
    originalPrice: 2300,
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/Guar%C3%A1s_no_Maraj%C3%B3.jpg/1200px-Guar%C3%A1s_no_Maraj%C3%B3.jpg',
    days: 4,
    rating: 4.6,
    amenities: ['Fazenda de Búfalos', 'Praia de Pesqueiro', 'Manguezais', 'Transfer']
  },
  {
    id: 'eco4',
    title: 'Jalapão: O Deserto das Águas',
    location: 'Tocantins (Norte)',
    price: 2900,
    originalPrice: 3500,
    imageUrl: 'https://images.unsplash.com/photo-1627918663737-234b6766488d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    days: 6,
    rating: 4.9,
    amenities: ['Expedição 4x4', 'Fervedouros', 'Dunas', 'Pensão Completa']
  },

  // --- NORDESTE ---
  {
    id: 'eco5',
    title: 'Lençóis Maranhenses',
    location: 'Maranhão (Nordeste)',
    price: 3100,
    originalPrice: 3900,
    imageUrl: 'https://images.unsplash.com/photo-1594389481483-e18b4500989b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    days: 5,
    rating: 5.0,
    amenities: ['Lagoa Azul', 'Passeio 4x4', 'Voo Panorâmico Opcional', 'Café da Manhã']
  },
  {
    id: 'eco6',
    title: 'Chapada Diamantina Trekking',
    location: 'Bahia (Nordeste)',
    price: 2600,
    originalPrice: 3200,
    imageUrl: 'https://images.unsplash.com/photo-1533282216518-e3251c86e099?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    days: 7,
    rating: 4.9,
    amenities: ['Morro do Pai Inácio', 'Cachoeira da Fumaça', 'Pratinha', 'Guia Credenciado']
  },
  
  // --- CENTRO-OESTE ---
  {
    id: 'eco7',
    title: 'Bonito: Paraíso das Águas',
    location: 'Mato Grosso do Sul (Centro-Oeste)',
    price: 3500,
    originalPrice: 4200,
    imageUrl: 'https://images.unsplash.com/photo-1629833630793-6c84c489729d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    days: 5,
    rating: 5.0,
    amenities: ['Gruta do Lago Azul', 'Flutuação Rio Prata', 'Equipamentos', 'Aéreo']
  },
  {
    id: 'eco8',
    title: 'Pantanal Sul: Fazenda San Francisco',
    location: 'Mato Grosso do Sul (Centro-Oeste)',
    price: 2800,
    originalPrice: 3400,
    imageUrl: 'https://images.unsplash.com/photo-1518709414768-a88986a455b1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    days: 4,
    rating: 4.7,
    amenities: ['Safari Fotográfico', 'Passeio de Chalana', 'Pensão Completa', 'Pesca Piranha']
  },
  {
    id: 'eco9',
    title: 'Pantanal Norte: Rota da Onça',
    location: 'Mato Grosso (Centro-Oeste)',
    price: 4200,
    originalPrice: 5100,
    imageUrl: 'https://images.unsplash.com/photo-1615456208882-628d68965c40?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    days: 5,
    rating: 4.9,
    amenities: ['Transpantaneira', 'Avistamento de Onças', 'Guia Biólogo', 'All Inclusive']
  },
  {
    id: 'eco10',
    title: 'Chapada dos Guimarães',
    location: 'Mato Grosso (Centro-Oeste)',
    price: 1950,
    originalPrice: 2400,
    imageUrl: 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    days: 4,
    rating: 4.5,
    amenities: ['Véu de Noiva', 'Cidade de Pedra', 'Cavernas', 'Pousada Centro']
  },
  {
    id: 'eco11',
    title: 'Chapada dos Veadeiros',
    location: 'Goiás (Centro-Oeste)',
    price: 2300,
    originalPrice: 2800,
    imageUrl: 'https://images.unsplash.com/photo-1504198266287-1659872e6590?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    days: 5,
    rating: 4.8,
    amenities: ['Vale da Lua', 'Cachoeira Santa Bárbara', 'Trilhas Guiadas', 'Transfer']
  },

  // --- SUDESTE ---
  {
    id: 'eco12',
    title: 'Parque Estadual do Ibitipoca',
    location: 'Minas Gerais (Sudeste)',
    price: 1450,
    originalPrice: 1800,
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/2/23/Janela_do_C%C3%A9u_-_Parque_Estadual_do_Ibitipoca.jpg',
    days: 3,
    rating: 4.7,
    amenities: ['Janela do Céu', 'Circuito das Águas', 'Pousada na Vila', 'Jantar Mineiro']
  },
  {
    id: 'eco13',
    title: 'Serra do Cipó e Cachoeiras',
    location: 'Minas Gerais (Sudeste)',
    price: 1200,
    originalPrice: 1500,
    imageUrl: 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    days: 3,
    rating: 4.6,
    amenities: ['Cachoeira Grande', 'Cânion das Bandeirinhas', 'Chalé com Hidro', 'Café']
  },
  {
    id: 'eco14',
    title: 'Ilha Grande: Paraíso Carioca',
    location: 'Rio de Janeiro (Sudeste)',
    price: 1750,
    originalPrice: 2200,
    imageUrl: 'https://images.unsplash.com/photo-1591722839634-9276229972ee?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    days: 4,
    rating: 4.8,
    amenities: ['Lopes Mendes', 'Lagoa Azul', 'Sem Carros', 'Passeio de Lancha']
  },

  // --- SUL ---
  {
    id: 'eco15',
    title: 'Foz do Iguaçu Completo',
    location: 'Paraná (Sul)',
    price: 1600,
    originalPrice: 2100,
    imageUrl: 'https://images.unsplash.com/photo-1583592185449-6577eb1f7b5b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    days: 4,
    rating: 4.9,
    amenities: ['Cataratas Brasil/Arg', 'Parque das Aves', 'Macuco Safari', 'Hotel com Piscina']
  },
  {
    id: 'eco16',
    title: 'Serra Gaúcha: Natureza e Vinho',
    location: 'Rio Grande do Sul (Sul)',
    price: 2100,
    originalPrice: 2600,
    imageUrl: 'https://images.unsplash.com/photo-1621245749726-259163629471?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    days: 5,
    rating: 4.9,
    amenities: ['Gramado e Canela', 'Cascata do Caracol', 'Vale dos Vinhedos', 'Fondue']
  },
  
  // --- INTERNACIONAL (Para manter funcionalidade de filtro) ---
  {
    id: 'int1',
    title: 'Magia de Orlando e Parques',
    location: 'Flórida, EUA (Internacional)',
    price: 4590,
    originalPrice: 6000,
    imageUrl: 'https://picsum.photos/id/54/800/600',
    days: 10,
    rating: 4.7,
    amenities: ['Aéreo', 'Carro Alugado', 'Ingressos 2 dias']
  },
  {
    id: 'int2',
    title: 'Romance em Paris',
    location: 'Paris, França (Internacional)',
    price: 5200,
    originalPrice: 6800,
    imageUrl: 'https://picsum.photos/id/76/800/600',
    days: 7,
    rating: 4.9,
    amenities: ['Jantar Torre Eiffel', 'Hotel 4 Estrelas', 'Aéreo']
  }
];

export const MOCK_HOTELS: Hotel[] = [
  {
    id: 'h1',
    name: 'Copacabana Palace Elite',
    location: 'Rio de Janeiro, RJ',
    basePrice: 1200, // Custo original
    imageUrl: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    rating: 4.9,
    stars: 5,
    amenities: ['Piscina', 'Spa', 'Frente Mar']
  },
  {
    id: 'h2',
    name: 'Pousada Encanto da Serra',
    location: 'Campos do Jordão, SP',
    basePrice: 400,
    imageUrl: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    rating: 4.7,
    stars: 4,
    amenities: ['Lareira', 'Café Colonial', 'Romântico']
  },
  {
    id: 'h3',
    name: 'Hotel Central BHZ',
    location: 'Belo Horizonte, MG',
    basePrice: 250,
    imageUrl: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    rating: 4.5,
    stars: 3,
    amenities: ['Wifi Grátis', 'Academia', 'Centro']
  },
  {
    id: 'h4',
    name: 'Resort Beach Park',
    location: 'Aquiraz, CE',
    basePrice: 900,
    imageUrl: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    rating: 4.8,
    stars: 5,
    amenities: ['Parque Aquático', 'Pensão Completa', 'Kids Club']
  }
];

export const MOCK_FLIGHTS: Flight[] = [
  {
    id: 'f1',
    airline: 'Latam',
    origin: 'Belo Horizonte (CNF)',
    destination: 'São Paulo (GRU)',
    departureTime: '07:00',
    arrivalTime: '08:15',
    duration: '1h 15m',
    price: 350,
    bookingUrl: 'https://www.latamairlines.com/br/pt'
  },
  {
    id: 'f2',
    airline: 'Azul',
    origin: 'Belo Horizonte (CNF)',
    destination: 'Rio de Janeiro (SDU)',
    departureTime: '09:30',
    arrivalTime: '10:30',
    duration: '1h 00m',
    price: 420,
    bookingUrl: 'https://www.voeazul.com.br/'
  },
  {
    id: 'f3',
    airline: 'Gol',
    origin: 'Belo Horizonte (CNF)',
    destination: 'Salvador (SSA)',
    departureTime: '14:00',
    arrivalTime: '15:45',
    duration: '1h 45m',
    price: 680,
    bookingUrl: 'https://www.voegol.com.br/'
  },
  {
    id: 'f4',
    airline: 'American Airlines',
    origin: 'Belo Horizonte (CNF)',
    destination: 'Miami (MIA)',
    departureTime: '22:00',
    arrivalTime: '05:00',
    duration: '8h 00m',
    price: 2800,
    bookingUrl: 'https://www.aa.com.br/'
  }
];

export const MOCK_CRUISES: Cruise[] = [
  {
    id: 'c1',
    shipName: 'MSC Seaview',
    route: 'Santos > Búzios > Salvador > Santos',
    nights: 7,
    price: 3200,
    company: 'MSC Cruzeiros',
    imageUrl: 'https://images.unsplash.com/photo-1548574505-5e239809ee19?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    departureDate: '15/12/2024',
    bookingUrl: 'https://www.msccruzeiros.com.br/'
  },
  {
    id: 'c2',
    shipName: 'Costa Diadema',
    route: 'Rio de Janeiro > Ilhabela > Santos > Rio',
    nights: 4,
    price: 1800,
    company: 'Costa Cruzeiros',
    imageUrl: 'https://images.unsplash.com/photo-1559586616-361e18714958?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    departureDate: '20/01/2025',
    bookingUrl: 'https://www.costacruzeiros.com/'
  },
  {
    id: 'c3',
    shipName: 'Royal Caribbean Harmony',
    route: 'Miami > Bahamas > Caribe > Miami',
    nights: 7,
    price: 4500,
    company: 'Royal Caribbean',
    imageUrl: 'https://images.unsplash.com/photo-1605281317010-fe5ffe79ba02?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    departureDate: '10/03/2025',
    bookingUrl: 'https://www.royalcaribbean.com.br/'
  }
];

export const INITIAL_CHAT_MESSAGE = "Olá! Bem-vindo à Safari Viagens BHZ. Eu sou seu assistente virtual. Posso ajudar você a encontrar o pacote perfeito, tirar dúvidas sobre destinos ou ajudar com o pagamento. Para onde você sonha viajar?";