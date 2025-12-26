import React from 'react';
import { TravelPackage } from '../types';
import { Star, Clock, Check, MessageCircle } from 'lucide-react';

interface PackageCardProps {
  pkg: TravelPackage;
}

const PackageCard: React.FC<PackageCardProps> = ({ pkg }) => {
  const handleWhatsAppClick = (e: React.MouseEvent) => {
    e.stopPropagation(); // Evita conflitos com outros cliques no card
    const phoneNumber = '5531999999999'; // Número da Safari Viagens
    const message = `Olá! Gostaria de mais detalhes sobre o pacote: *${pkg.title}* (${pkg.location}). Poderia me enviar o roteiro completo e formas de pagamento?`;
    
    window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden cursor-pointer group transform transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:z-10 relative">
      <div className="relative h-48 overflow-hidden">
        <img
          src={pkg.imageUrl}
          alt={pkg.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute top-2 right-2 bg-white px-2 py-1 rounded-md text-xs font-bold text-gray-800 shadow-sm">
          -{Math.round(((pkg.originalPrice - pkg.price) / pkg.originalPrice) * 100)}% OFF
        </div>
      </div>
      
      <div className="p-5">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-semibold text-ocean-600 bg-ocean-50 px-2 py-1 rounded-full uppercase tracking-wide">
            Pacote
          </span>
          <div className="flex items-center text-yellow-500">
            <Star className="h-4 w-4 fill-current" />
            <span className="text-sm font-medium ml-1 text-gray-600">{pkg.rating}</span>
          </div>
        </div>

        <h3 className="text-lg font-bold text-gray-900 mb-1 leading-tight group-hover:text-safari-600 transition-colors">
          {pkg.title}
        </h3>
        <p className="text-sm text-gray-500 mb-3">{pkg.location}</p>

        <div className="flex items-center text-xs text-gray-500 mb-4 space-x-3">
          <div className="flex items-center">
            <Clock className="h-3 w-3 mr-1" />
            {pkg.days} diárias
          </div>
          {pkg.amenities.slice(0, 2).map((amenity, idx) => (
             <div key={idx} className="flex items-center">
                <Check className="h-3 w-3 mr-1 text-green-500" />
                {amenity}
             </div>
          ))}
        </div>

        <div className="border-t border-gray-100 pt-3 flex items-end justify-between">
          <div>
            <span className="text-xs text-gray-400 line-through block">R$ {pkg.originalPrice}</span>
            <div className="flex items-baseline">
              <span className="text-xs text-gray-500 mr-1">R$</span>
              <span className="text-xl font-bold text-gray-900">{pkg.price}</span>
            </div>
            <span className="text-xs text-gray-400">por pessoa</span>
          </div>
          <button 
            onClick={handleWhatsAppClick}
            className="bg-safari-100 text-safari-700 hover:bg-safari-600 hover:text-white font-semibold py-2 px-4 rounded-lg text-sm transition-colors duration-200 flex items-center"
          >
            <MessageCircle className="w-4 h-4 mr-2" />
            Ver Detalhes
          </button>
        </div>
      </div>
    </div>
  );
};

export default PackageCard;