import React, { useState } from 'react';
import { MOCK_FLIGHTS } from '../constants';
import { Flight } from '../types';
import { searchFlightsWithGemini } from '../services/geminiService';
import { Plane, ArrowRight, MapPin, Loader2, ExternalLink } from 'lucide-react';
import DatePicker from './DatePicker';

const VoosView: React.FC = () => {
  const [origin, setOrigin] = useState('Belo Horizonte');
  const [destination, setDestination] = useState('');
  const [flights, setFlights] = useState<Flight[]>(MOCK_FLIGHTS);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const handleSearch = async () => {
    if (!origin || !destination) return;

    setLoading(true);
    setSearched(true);

    try {
      const results = await searchFlightsWithGemini(origin, destination);
      setFlights(results);
    } catch (error) {
      console.error("Failed to fetch flights", error);
    } finally {
      setLoading(false);
    }
  };

  const handleBuy = (flight: Flight) => {
    if (flight.bookingUrl) {
      window.open(flight.bookingUrl, '_blank');
    } else {
      // Fallback para Google Flights caso a IA não retorne uma URL
      const searchUrl = `https://www.google.com/travel/flights?q=Flights+from+${flight.origin}+to+${flight.destination}`;
      window.open(searchUrl, '_blank');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-12">
      {/* Header Busca */}
      <div className="bg-sky-700 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-6">Voos Diários - Melhores Tarifas</h2>
          <div className="bg-white p-6 rounded-lg shadow-xl grid grid-cols-1 md:grid-cols-12 gap-4">
             <div className="md:col-span-3 border border-gray-200 p-2 rounded flex items-center hover:border-safari-600 transition-colors bg-white">
                <Plane className="text-gray-500 mr-2 transform -rotate-45" />
                <input 
                  type="text" 
                  placeholder="Origem" 
                  className="w-full outline-none text-gray-900 placeholder-gray-500 bg-white" 
                  value={origin}
                  onChange={(e) => setOrigin(e.target.value)}
                />
             </div>
             <div className="hidden md:flex md:col-span-1 items-center justify-center">
                <ArrowRight className="text-gray-400" />
             </div>
             <div className="md:col-span-3 border border-gray-200 p-2 rounded flex items-center hover:border-safari-600 transition-colors bg-white">
                <MapPin className="text-gray-500 mr-2" />
                <input 
                  type="text" 
                  placeholder="Destino (ex: Miami)" 
                  className="w-full outline-none text-gray-900 placeholder-gray-500 bg-white" 
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                />
             </div>
             <div className="md:col-span-3">
               <DatePicker placeholder="Data da Ida" />
             </div>
             <div className="md:col-span-2">
                <button 
                  onClick={handleSearch}
                  disabled={loading}
                  className="w-full h-full bg-safari-600 hover:bg-safari-700 text-white font-bold rounded transition-colors flex items-center justify-center disabled:opacity-70"
                >
                  {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Buscar'}
                </button>
             </div>
          </div>
        </div>
      </div>

      {/* Resultados */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 space-y-4">
        <h3 className="text-2xl font-bold text-gray-900 mb-6">
          {loading ? 'Pesquisando voos...' : (searched ? `Voos de ${origin} para ${destination}` : 'Voos Populares')}
        </h3>
        
        {loading ? (
           <div className="space-y-4">
             {[1, 2, 3].map(i => (
               <div key={i} className="bg-white rounded-lg shadow h-32 animate-pulse"></div>
             ))}
           </div>
        ) : (
          flights.length > 0 ? (
            flights.map((flight, idx) => (
              <div key={flight.id || idx} className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow p-6 flex flex-col md:flex-row items-center justify-between">
                <div className="flex items-center w-full md:w-1/4 mb-4 md:mb-0">
                   <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mr-4">
                     <Plane className="text-sky-700" />
                   </div>
                   <div>
                     <p className="font-bold text-gray-900">{flight.airline}</p>
                     <p className="text-xs text-gray-500">Voo direto</p>
                   </div>
                </div>

                <div className="flex-1 flex items-center justify-center w-full mb-4 md:mb-0 px-4">
                   <div className="text-center">
                     <p className="font-bold text-xl">{flight.departureTime}</p>
                     <p className="text-xs text-gray-500">{flight.origin && flight.origin.includes('(') ? flight.origin.split('(')[1].replace(')', '') : 'ORG'}</p>
                   </div>
                   <div className="flex flex-col items-center mx-6 w-full max-w-[150px]">
                     <p className="text-xs text-gray-400 mb-1">{flight.duration}</p>
                     <div className="h-[2px] w-full bg-gray-300 relative">
                        <div className="absolute -top-[5px] right-0 w-2 h-2 rounded-full bg-gray-300"></div>
                        <div className="absolute -top-[5px] left-0 w-2 h-2 rounded-full bg-gray-300"></div>
                     </div>
                   </div>
                   <div className="text-center">
                     <p className="font-bold text-xl">{flight.arrivalTime}</p>
                     <p className="text-xs text-gray-500">{flight.destination && flight.destination.includes('(') ? flight.destination.split('(')[1].replace(')', '') : 'DST'}</p>
                   </div>
                </div>

                <div className="w-full md:w-1/4 flex flex-col items-end border-t md:border-t-0 md:border-l border-gray-100 pt-4 md:pt-0 md:pl-6">
                   <p className="text-xs text-gray-500">Valor Original</p>
                   <p className="text-2xl font-bold text-safari-600">R$ {flight.price}</p>
                   <button 
                    onClick={() => handleBuy(flight)}
                    className="mt-2 w-full bg-green-600 text-white hover:bg-green-700 py-2 rounded font-medium transition-colors flex items-center justify-center"
                   >
                     <span className="mr-2">Comprar</span>
                     <ExternalLink className="w-4 h-4" />
                   </button>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-10 bg-white rounded-lg">
              <p className="text-gray-500">Nenhum voo encontrado. Tente outra data ou destino.</p>
            </div>
          )
        )}
      </div>
    </div>
  );
};

export default VoosView;