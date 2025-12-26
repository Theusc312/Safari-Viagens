import React, { useState, useEffect } from 'react';
import { POPULAR_PACKAGES } from '../constants';
import PackageCard from './PackageCard';
import { Filter, Search, X } from 'lucide-react';
import { TravelPackage } from '../types';

const PacotesView: React.FC = () => {
  const [selectedRegions, setSelectedRegions] = useState<Set<string>>(new Set());
  const [maxPrice, setMaxPrice] = useState<number>(6000);
  const [filteredPackages, setFilteredPackages] = useState<TravelPackage[]>(POPULAR_PACKAGES);

  // Helper para identificar região baseado no texto da localização
  const getRegionFromLocation = (location: string): string => {
    if (location.includes('Norte)') || location.includes('AM') || location.includes('PA') || location.includes('TO')) return 'Norte';
    if (location.includes('Nordeste)') || location.includes('BA') || location.includes('MA') || location.includes('CE') || location.includes('PE') || location.includes('AL')) return 'Nordeste';
    if (location.includes('Centro-Oeste)') || location.includes('MT') || location.includes('MS') || location.includes('GO')) return 'Centro-Oeste';
    if (location.includes('Sudeste)') || location.includes('SP') || location.includes('RJ') || location.includes('MG') || location.includes('ES')) return 'Sudeste';
    if (location.includes('Sul)') || location.includes('RS') || location.includes('SC') || location.includes('PR')) return 'Sul';
    if (location.includes('Internacional') || location.includes('EUA') || location.includes('França')) return 'Internacional';
    return 'Outros';
  };

  const handleRegionChange = (region: string) => {
    const newRegions = new Set(selectedRegions);
    if (newRegions.has(region)) {
      newRegions.delete(region);
    } else {
      newRegions.add(region);
    }
    setSelectedRegions(newRegions);
  };

  const applyFilters = () => {
    const filtered = POPULAR_PACKAGES.filter(pkg => {
      const region = getRegionFromLocation(pkg.location);
      const matchesRegion = selectedRegions.size === 0 || selectedRegions.has(region);
      const matchesPrice = pkg.price <= maxPrice;
      return matchesRegion && matchesPrice;
    });
    setFilteredPackages(filtered);
  };

  // Carregar todos inicialmente
  useEffect(() => {
    setFilteredPackages(POPULAR_PACKAGES);
  }, []);

  const regions = ['Norte', 'Nordeste', 'Centro-Oeste', 'Sudeste', 'Sul', 'Internacional'];

  return (
    <div className="min-h-screen bg-gray-50 pb-12">
      <div className="bg-white shadow-sm py-8 px-4 border-b">
         <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900">Pacotes de Ecoturismo & Experiências</h2>
            <p className="text-gray-600 mt-2">Explore as belezas naturais do Brasil e do mundo com a Safari.</p>
         </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 flex flex-col lg:flex-row gap-8">
         {/* Sidebar de Filtros */}
         <div className="w-full lg:w-64 flex-shrink-0">
            <div className="bg-white p-5 rounded-lg shadow-sm sticky top-24 border border-gray-100">
               <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-100">
                  <div className="flex items-center">
                    <Filter className="w-5 h-5 mr-2 text-safari-600" />
                    <h3 className="font-bold text-gray-900">Filtrar</h3>
                  </div>
                  {(selectedRegions.size > 0 || maxPrice < 6000) && (
                    <button 
                      onClick={() => { setSelectedRegions(new Set()); setMaxPrice(6000); setFilteredPackages(POPULAR_PACKAGES); }}
                      className="text-xs text-red-500 hover:text-red-700 flex items-center"
                    >
                      Limpar <X className="w-3 h-3 ml-1" />
                    </button>
                  )}
               </div>
               
               <div className="space-y-6">
                  <div>
                     <label className="text-sm font-bold text-gray-800 block mb-3 uppercase tracking-wide">Região</label>
                     <div className="space-y-2.5">
                        {regions.map((region) => (
                          <label key={region} className="flex items-center text-sm text-gray-600 cursor-pointer hover:text-safari-600 transition-colors">
                             <input 
                              type="checkbox" 
                              checked={selectedRegions.has(region)}
                              onChange={() => handleRegionChange(region)}
                              className="mr-2 rounded text-safari-600 focus:ring-safari-500 accent-safari-600" 
                             /> 
                             {region}
                          </label>
                        ))}
                     </div>
                  </div>

                  <div className="border-t border-gray-100 pt-6">
                     <label className="text-sm font-bold text-gray-800 block mb-3 uppercase tracking-wide">
                       Preço Máximo: <span className="text-safari-600">R$ {maxPrice}</span>
                     </label>
                     <input 
                      type="range" 
                      min="500" 
                      max="10000" 
                      step="100"
                      value={maxPrice}
                      onChange={(e) => setMaxPrice(Number(e.target.value))}
                      className="w-full accent-safari-600 mb-2 cursor-pointer h-2 bg-gray-200 rounded-lg appearance-none" 
                     />
                     <div className="flex justify-between text-xs text-gray-500 mb-4 font-medium">
                        <span>R$ 500</span>
                        <span>R$ 10k+</span>
                     </div>
                     <button 
                      onClick={applyFilters}
                      className="w-full bg-safari-600 text-white py-2.5 rounded-lg text-sm font-bold hover:bg-safari-700 transition-colors flex items-center justify-center shadow-md hover:shadow-lg transform active:scale-95 duration-200"
                     >
                        <Search className="w-4 h-4 mr-2" />
                        Aplicar Filtros
                     </button>
                  </div>
               </div>
            </div>
         </div>

         {/* Grid de Pacotes */}
         <div className="flex-1">
            <div className="mb-4 text-sm text-gray-500">
               Encontrados {filteredPackages.length} pacote(s)
            </div>
            {filteredPackages.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in-up">
                 {filteredPackages.map((pkg) => (
                    <PackageCard key={pkg.id} pkg={pkg} />
                 ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-white rounded-lg border border-dashed border-gray-300">
                <p className="text-gray-500 text-lg">Nenhum pacote encontrado com os filtros selecionados.</p>
                <button 
                  onClick={() => { setSelectedRegions(new Set()); setMaxPrice(6000); setFilteredPackages(POPULAR_PACKAGES); }}
                  className="mt-4 text-safari-600 font-bold hover:underline"
                >
                  Limpar filtros e ver todos
                </button>
              </div>
            )}
         </div>
      </div>
    </div>
  );
};

export default PacotesView;