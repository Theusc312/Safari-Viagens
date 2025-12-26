import React from 'react';
import { Search, MapPin, Users } from 'lucide-react';
import DatePicker from './DatePicker';

const Hero: React.FC = () => {
  return (
    <div className="relative bg-gray-900 overflow-hidden h-[500px] lg:h-[600px]">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          className="w-full h-full object-cover opacity-60"
          src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2021&q=80"
          alt="Travel Background"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center items-center text-center">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight mb-6">
          Sua próxima aventura começa <span className="text-safari-500">aqui</span>
        </h1>
        <p className="mt-2 max-w-2xl mx-auto text-xl text-gray-200 mb-10">
          Descubra os melhores destinos com a segurança e qualidade Safari Viagens BHZ.
        </p>

        {/* Search Box */}
        <div className="w-full max-w-4xl bg-white rounded-lg shadow-2xl p-4 md:p-6 transform transition-transform hover:scale-[1.01] duration-300">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            {/* Destination */}
            <div className="md:col-span-4 relative">
              <div className="flex items-center border border-gray-200 rounded-md px-3 py-3 hover:border-safari-500 transition-colors bg-white">
                <MapPin className="h-5 w-5 text-gray-500 mr-2" />
                <input 
                  type="text" 
                  placeholder="Para onde você quer ir?" 
                  className="w-full outline-none text-gray-900 placeholder-gray-500 bg-white"
                />
              </div>
            </div>

            {/* Date */}
            <div className="md:col-span-3 relative">
               <DatePicker placeholder="Data da Viagem" />
            </div>

            {/* Passengers */}
            <div className="md:col-span-3 relative">
               <div className="flex items-center border border-gray-200 rounded-md px-3 py-3 hover:border-safari-500 transition-colors bg-white">
                <Users className="h-5 w-5 text-gray-500 mr-2" />
                <select className="w-full outline-none text-gray-900 bg-white cursor-pointer">
                  <option>2 Adultos</option>
                  <option>1 Adulto</option>
                  <option>Família (2A + 2C)</option>
                </select>
              </div>
            </div>

            {/* Button */}
            <div className="md:col-span-2">
              <button className="w-full h-full bg-safari-600 hover:bg-safari-700 text-white font-bold py-3 px-4 rounded-md transition-colors flex items-center justify-center">
                <Search className="h-5 w-5 md:hidden mr-2" />
                Buscar
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;