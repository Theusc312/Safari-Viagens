import React from 'react';
import { MOCK_CRUISES } from '../constants';
import { Ship, Calendar, MapPin, Anchor, ExternalLink } from 'lucide-react';
import DatePicker from './DatePicker';

const CruzeirosView: React.FC = () => {
  const handleBook = (url?: string) => {
    if (url) {
      window.open(url, '_blank');
    } else {
      window.open('https://www.google.com/search?q=cruzeiros', '_blank');
    }
  };

  return (
    <div className="min-h-screen bg-blue-50 pb-12">
       {/* Hero Cruzeiro */}
       <div className="bg-blue-900 text-white py-16 text-center px-4 relative overflow-hidden">
          <div className="relative z-10 max-w-4xl mx-auto">
             <h2 className="text-4xl font-bold mb-4">Navegue pelos 7 Mares</h2>
             <p className="text-blue-200 mb-8 text-lg">Cruzeiros nacionais e internacionais com as melhores companhias.</p>
             
             <div className="bg-white rounded-lg p-2 max-w-3xl mx-auto flex flex-col md:flex-row shadow-2xl">
                <div className="flex-1 flex items-center p-3 border-b md:border-b-0 md:border-r border-gray-200 bg-white">
                   <MapPin className="text-blue-500 mr-2" />
                   <input 
                    type="text" 
                    placeholder="Destino ou Porto" 
                    className="w-full outline-none text-gray-900 placeholder-gray-500 bg-white" 
                   />
                </div>
                 <div className="flex-1 p-3 border-b md:border-b-0 md:border-r border-gray-200 bg-white">
                   <DatePicker placeholder="Mês de Saída" />
                </div>
                <button className="bg-safari-500 hover:bg-safari-600 text-white font-bold py-3 px-8 rounded md:ml-2 transition-colors">
                  Pesquisar
                </button>
             </div>
          </div>
          <div className="absolute top-0 left-0 w-full h-full opacity-10">
             <Ship className="w-full h-full" />
          </div>
       </div>

       {/* Lista de Cruzeiros */}
       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
          <div className="grid grid-cols-1 gap-8">
             {MOCK_CRUISES.map((cruise) => (
                <div key={cruise.id} className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col md:flex-row group hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 transform">
                   <div className="md:w-1/3 h-64 md:h-auto overflow-hidden">
                      <img 
                        src={cruise.imageUrl} 
                        alt={cruise.shipName} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                   </div>
                   <div className="p-6 md:w-2/3 flex flex-col justify-between">
                      <div>
                         <div className="flex justify-between items-start">
                            <h3 className="text-2xl font-bold text-gray-900 mb-2">{cruise.shipName}</h3>
                            <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded">{cruise.company}</span>
                         </div>
                         <div className="flex items-center text-gray-600 mb-4">
                            <Anchor className="w-4 h-4 mr-2" />
                            <span>{cruise.route}</span>
                         </div>
                         <div className="flex items-center text-gray-500 text-sm mb-4">
                            <Calendar className="w-4 h-4 mr-2" />
                            Saída: {cruise.departureDate} • {cruise.nights} noites
                         </div>
                      </div>
                      
                      <div className="flex items-end justify-between border-t pt-4 mt-4">
                         <div>
                            <p className="text-sm text-gray-500">Valor por pessoa (cabine interna)</p>
                            <p className="text-3xl font-bold text-safari-600">R$ {cruise.price}</p>
                            <p className="text-xs text-gray-400">Taxas incluídas</p>
                         </div>
                         <button 
                           onClick={() => handleBook(cruise.bookingUrl)}
                           className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-colors flex items-center"
                         >
                            Reservar Agora <ExternalLink className="ml-2 w-4 h-4" />
                         </button>
                      </div>
                   </div>
                </div>
             ))}
          </div>
       </div>
    </div>
  );
};

export default CruzeirosView;