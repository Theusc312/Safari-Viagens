import React, { useState } from 'react';
import { MOCK_HOTELS } from '../constants';
import { Hotel } from '../types';
import { searchHotelsWithGemini } from '../services/geminiService';
import { Star, MapPin, Search, Users, Loader2 } from 'lucide-react';
import DatePicker from './DatePicker';

const HOTEL_IMAGES = [
  'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1582719508461-905c673771fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1540541338287-41700207dee6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
];

const HoteisView: React.FC = () => {
  const [destination, setDestination] = useState('');
  const [hotels, setHotels] = useState<Hotel[]>(MOCK_HOTELS);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const handleSearch = async () => {
    if (!destination) return;
    
    setLoading(true);
    setSearched(true);
    
    try {
      const results = await searchHotelsWithGemini(destination);
      // Map images randomly to results since AI doesn't return valid image URLs
      const hotelsWithImages = results.map((hotel: any, index: number) => ({
        ...hotel,
        id: `gen-${index}`,
        imageUrl: HOTEL_IMAGES[index % HOTEL_IMAGES.length]
      }));
      setHotels(hotelsWithImages);
    } catch (error) {
      console.error("Failed to fetch hotels", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-12">
      {/* Header de Busca */}
      <div className="bg-ocean-900 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-6">
            {searched ? `Resultados para: ${destination}` : 'Encontre sua estadia perfeita'}
          </h2>
          <div className="bg-white p-4 rounded-lg shadow-xl grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="flex items-center border border-gray-200 p-2 rounded relative group hover:border-safari-600 transition-colors bg-white">
              <MapPin className="text-gray-500 mr-2" />
              <input 
                type="text" 
                placeholder="Destino (ex: Paris, Rio)" 
                className="w-full outline-none text-gray-900 placeholder-gray-500 bg-white"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              />
            </div>
            
            <DatePicker placeholder="Check-in" />
            
             <div className="flex items-center border border-gray-200 p-2 rounded hover:border-safari-600 transition-colors bg-white">
              <Users className="text-gray-500 mr-2" />
              <input 
                type="text" 
                placeholder="Hóspedes" 
                className="w-full outline-none bg-white text-gray-900 placeholder-gray-500" 
              />
            </div>
            <button 
              onClick={handleSearch}
              disabled={loading}
              className="bg-safari-600 hover:bg-safari-700 text-white font-bold py-2 px-4 rounded transition-colors flex items-center justify-center disabled:opacity-70"
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <><Search className="w-5 h-5 mr-2" /> Buscar</>}
            </button>
          </div>
        </div>
      </div>

      {/* Resultados */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <h3 className="text-2xl font-bold text-gray-900 mb-6">
          {loading ? 'Buscando melhores ofertas...' : (searched ? 'Hotéis Disponíveis' : 'Hotéis Recomendados')}
        </h3>
        
        {loading ? (
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
             {[1, 2, 3].map(i => (
               <div key={i} className="bg-white rounded-xl shadow-md h-96 animate-pulse">
                 <div className="h-48 bg-gray-200 rounded-t-xl"></div>
                 <div className="p-5 space-y-4">
                   <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                   <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                   <div className="h-10 bg-gray-200 rounded mt-4"></div>
                 </div>
               </div>
             ))}
           </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {hotels.map((hotel) => {
              // Aplicando a regra de negócio: 20% a mais no valor original
              const finalPrice = hotel.basePrice * 1.20;
              
              return (
                <div key={hotel.id} className="bg-white rounded-xl shadow-md overflow-hidden group cursor-pointer hover:shadow-2xl hover:scale-105 transition-all duration-300 transform">
                  <div className="h-48 overflow-hidden relative">
                    <img 
                      src={hotel.imageUrl} 
                      alt={hotel.name} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute bottom-2 left-2 bg-white/90 backdrop-blur px-2 py-1 rounded text-xs font-bold text-gray-800 flex items-center">
                       <Star className="w-3 h-3 text-yellow-500 fill-yellow-500 mr-1" />
                       {hotel.rating}
                    </div>
                  </div>
                  <div className="p-5">
                    <div className="flex justify-between items-start mb-2">
                       <div>
                         <h3 className="font-bold text-lg text-gray-900 group-hover:text-safari-600 transition-colors">{hotel.name}</h3>
                         <p className="text-sm text-gray-500 flex items-center mt-1">
                           <MapPin className="w-3 h-3 mr-1" /> {hotel.location}
                         </p>
                       </div>
                    </div>
                    
                    <div className="flex gap-2 mb-4 mt-2 flex-wrap">
                      {hotel.amenities && hotel.amenities.slice(0, 3).map((am, idx) => (
                        <span key={idx} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">{am}</span>
                      ))}
                      {hotel.amenities && hotel.amenities.length > 3 && (
                        <span className="text-xs text-gray-500 flex items-center">+{hotel.amenities.length - 3}</span>
                      )}
                    </div>

                    <div className="border-t pt-4 flex justify-between items-end">
                      <div>
                        <p className="text-xs text-gray-500">A partir de</p>
                        <div className="flex items-baseline">
                          <span className="text-sm font-semibold text-gray-900">R$</span>
                          <span className="text-2xl font-bold text-gray-900 ml-1">{Math.ceil(finalPrice)}</span>
                        </div>
                        <p className="text-xs text-gray-500">por noite + taxas</p>
                      </div>
                      <button className="bg-ocean-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-ocean-700 transition-colors">
                        Ver Oferta
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default HoteisView;