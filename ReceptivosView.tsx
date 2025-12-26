import React, { useState } from 'react';
import { CarFront, PlaneLanding, Map, Clock, Check, Star, Users, Briefcase, MessageSquare, Construction, Calendar, MapPin, ArrowRight } from 'lucide-react';
import DatePicker from './DatePicker';

const ReceptivosView: React.FC = () => {
  const [serviceType, setServiceType] = useState<'transfer' | 'city' | 'executive'>('transfer');
  const [selectedVehicle, setSelectedVehicle] = useState<string>('');

  // Dados da Frota (Transfer)
  const vehicles = [
    {
      id: 'sedan',
      name: 'Sedan Executivo',
      image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      capacity: '3 Passageiros',
      luggage: '2 Malas Grandes',
      price: 'A partir de R$ 150',
      description: 'Ideal para transfer aeroporto e reuniões rápidas.'
    },
    {
      id: 'suv',
      name: 'SUV Blindado',
      image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      capacity: '4 Passageiros',
      luggage: '4 Malas Grandes',
      price: 'A partir de R$ 350',
      description: 'Segurança máxima e conforto extra para VIPs.'
    },
    {
      id: 'van',
      name: 'Mercedes Van',
      image: 'https://images.unsplash.com/photo-1565043666747-69f6646db940?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      capacity: '15 Passageiros',
      luggage: '10 Malas Grandes',
      price: 'A partir de R$ 600',
      description: 'Perfeito para grupos, bandas e delegações.'
    }
  ];

  // Dados dos City Tours (Baseado no site original)
  const cityTours = [
    {
      id: 'bh',
      title: 'City Tour Belo Horizonte',
      desc: 'Pampulha, Praça da Liberdade, Mercado Central e Mirante das Mangabeiras.',
      duration: '4 a 8 horas',
      image: 'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
    },
    {
      id: 'inhotim',
      title: 'Inhotim (Brumadinho)',
      desc: 'O maior museu a céu aberto do mundo. Arte contemporânea e jardim botânico.',
      duration: 'Dia Inteiro',
      image: 'https://images.unsplash.com/photo-1569408083803-51978283a04e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
    },
    {
      id: 'ouropreto',
      title: 'Ouro Preto e Mariana',
      desc: 'Mergulhe na história do ciclo do ouro, igrejas barrocas e minas.',
      duration: 'Dia Inteiro',
      image: 'https://images.unsplash.com/photo-1565037376378-c0b9d997d916?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
    },
    {
      id: 'tiradentes',
      title: 'Tiradentes e São João Del Rei',
      desc: 'Passeio de Maria Fumaça, arquitetura colonial e gastronomia mineira.',
      duration: 'Dia Inteiro',
      image: 'https://images.unsplash.com/photo-1594911470438-6623e10034a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
    },
    {
      id: 'maquine',
      title: 'Gruta de Maquiné e Cordisburgo',
      desc: 'Explore as formações rochosas milenares e a terra de Guimarães Rosa.',
      duration: 'Dia Inteiro',
      image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/Gruta_de_Maquin%C3%A9_-_Cordisburgo_-_Minas_Gerais_-_Brasil06.jpg/1200px-Gruta_de_Maquin%C3%A9_-_Cordisburgo_-_Minas_Gerais_-_Brasil06.jpg'
    },
    {
      id: 'capitolio',
      title: 'Capitólio e Canyons',
      desc: 'Passeio de lancha pelo Lago de Furnas e trilhas com cachoeiras.',
      duration: 'Dia Inteiro',
      image: 'https://images.unsplash.com/photo-1629833630793-6c84c489729d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
    },
    {
      id: 'serra',
      title: 'Serra do Cipó',
      desc: 'Cachoeira Grande, Véu da Noiva e contato total com a natureza.',
      duration: 'Dia Inteiro',
      image: 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
    },
    {
      id: 'caraca',
      title: 'Santuário do Caraça',
      desc: 'História, religião e a famosa hora do Lobo Guará.',
      duration: 'Dia Inteiro',
      image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/11/49/09/b7/santuario-do-caraca.jpg?w=1200&h=-1&s=1'
    }
  ];

  const handleWhatsAppRequest = (context: string) => {
    const message = `Olá! Gostaria de um orçamento para Receptivo.\nContexto: ${context}`;
    window.open(`https://wa.me/5531999999999?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-12">
      {/* Hero Section */}
      <div className="relative bg-gray-900 h-[400px]">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?ixlib=rb-4.0.3&auto=format&fit=crop&w=2021&q=80"
            alt="Receptivos BH"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-gray-50"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center items-center text-center pt-10">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 shadow-black drop-shadow-lg">
            Viva Minas Gerais
          </h1>
          <p className="text-xl text-gray-100 max-w-2xl font-medium drop-shadow-md">
            Do transfer executivo aos passeios históricos inesquecíveis.
          </p>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-10">
         <div className="bg-white rounded-xl shadow-xl p-2 flex flex-col md:flex-row justify-between items-center max-w-3xl mx-auto">
            <button
              onClick={() => setServiceType('transfer')}
              className={`flex-1 w-full py-4 rounded-lg font-bold text-sm md:text-base transition-all flex items-center justify-center ${
                serviceType === 'transfer' 
                ? 'bg-safari-600 text-white shadow-md' 
                : 'text-gray-500 hover:bg-gray-50'
              }`}
            >
              <PlaneLanding className="w-5 h-5 mr-2" /> Transfer Aeroporto
            </button>
            <button
              onClick={() => setServiceType('city')}
              className={`flex-1 w-full py-4 rounded-lg font-bold text-sm md:text-base transition-all flex items-center justify-center ${
                serviceType === 'city' 
                ? 'bg-safari-600 text-white shadow-md' 
                : 'text-gray-500 hover:bg-gray-50'
              }`}
            >
               <Map className="w-5 h-5 mr-2" /> City Tours
            </button>
            <button
              onClick={() => setServiceType('executive')}
              className={`flex-1 w-full py-4 rounded-lg font-bold text-sm md:text-base transition-all flex items-center justify-center ${
                serviceType === 'executive' 
                ? 'bg-safari-600 text-white shadow-md' 
                : 'text-gray-500 hover:bg-gray-50'
              }`}
            >
               <CarFront className="w-5 h-5 mr-2" /> Diária Executiva
            </button>
         </div>
      </div>

      {/* --- CONTEÚDO DA ABA: TRANSFER --- */}
      {serviceType === 'transfer' && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 animate-fade-in-up">
           {/* Booking Form Widget */}
           <div className="bg-white rounded-xl shadow-lg p-6 md:p-8 mb-16 border border-gray-100">
             <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
               <PlaneLanding className="w-6 h-6 mr-2 text-safari-600" /> Agende seu Transfer
             </h3>
             <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
                <div className="md:col-span-1">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Local de Partida</label>
                  <input type="text" placeholder="Ex: Aeroporto Confins" className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-safari-500 outline-none" />
                </div>
                <div className="md:col-span-1">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Destino</label>
                  <input type="text" placeholder="Ex: Hotel Fasano" className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-safari-500 outline-none" />
                </div>
                 <div className="md:col-span-1">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Data</label>
                  <DatePicker placeholder="Selecione a data" />
                </div>
                 <div className="md:col-span-1">
                   <button 
                    onClick={() => handleWhatsAppRequest(`Cotação de Transfer`)}
                    className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3.5 rounded-lg transition-colors flex items-center justify-center shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                   >
                     Cotar via WhatsApp
                   </button>
                </div>
              </div>
           </div>

           {/* Frota List */}
           <h2 className="text-3xl font-bold text-gray-900 mb-2">Nossa Frota Exclusiva</h2>
           <p className="text-gray-600 mb-8">Veículos novos, higienizados e equipados com Wi-Fi e água.</p>

           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {vehicles.map((vehicle) => (
              <div 
                key={vehicle.id}
                onClick={() => setSelectedVehicle(vehicle.name)}
                className={`bg-white rounded-xl shadow-md overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-xl hover:scale-105 border-2 ${selectedVehicle === vehicle.name ? 'border-safari-500 ring-2 ring-safari-200' : 'border-transparent'}`}
              >
                <div className="h-56 overflow-hidden">
                  <img src={vehicle.image} alt={vehicle.name} className="w-full h-full object-cover transition-transform duration-500 hover:scale-105" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{vehicle.name}</h3>
                  <p className="text-gray-600 text-sm mb-4">{vehicle.description}</p>
                  
                  <div className="flex items-center text-sm text-gray-500 mb-2">
                    <Users className="w-4 h-4 mr-2 text-safari-500" /> {vehicle.capacity}
                  </div>
                  <div className="flex items-center text-sm text-gray-500 mb-6">
                    <Briefcase className="w-4 h-4 mr-2 text-safari-500" /> {vehicle.luggage}
                  </div>

                  <div className="pt-4 border-t border-gray-100 flex justify-between items-center">
                    <span className="text-safari-600 font-bold">{vehicle.price}</span>
                    <button className="text-sm font-medium text-gray-900 hover:text-safari-600 bg-gray-50 px-3 py-1 rounded hover:bg-safari-50 transition-colors">
                      Selecionar
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* --- CONTEÚDO DA ABA: CITY TOURS --- */}
      {serviceType === 'city' && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 animate-fade-in-up">
           <div className="text-center mb-12">
             <h2 className="text-3xl font-bold text-gray-900">Explore o Melhor de Minas</h2>
             <p className="text-gray-600 mt-2">Roteiros personalizados com guias credenciados e conforto total.</p>
           </div>

           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {cityTours.map((tour) => (
                <div key={tour.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-2xl hover:scale-105 transition-all duration-300 group flex flex-col h-full transform">
                   <div className="h-48 overflow-hidden relative">
                      <img 
                        src={tour.image} 
                        alt={tour.title} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"></div>
                      <div className="absolute top-2 right-2 bg-white/90 backdrop-blur px-2 py-1 rounded text-xs font-bold text-gray-800 flex items-center shadow-sm">
                         <Clock className="w-3 h-3 mr-1 text-safari-600" /> {tour.duration}
                      </div>
                   </div>
                   <div className="p-5 flex flex-col flex-1">
                      <div className="flex items-start justify-between mb-2">
                         <h3 className="font-bold text-lg text-gray-900 leading-tight group-hover:text-safari-600 transition-colors">{tour.title}</h3>
                      </div>
                      <div className="flex items-start text-xs text-gray-500 mb-4 flex-1">
                         <MapPin className="w-3 h-3 mr-1 mt-0.5 flex-shrink-0" />
                         <span className="line-clamp-3">{tour.desc}</span>
                      </div>
                      
                      <button 
                        onClick={() => handleWhatsAppRequest(`Reserva de passeio: ${tour.title}`)}
                        className="w-full bg-gray-900 text-white py-3 rounded-lg font-medium hover:bg-safari-600 transition-colors flex items-center justify-center text-sm group-hover:shadow-md"
                      >
                        Reservar Passeio <ArrowRight className="w-4 h-4 ml-2" />
                      </button>
                   </div>
                </div>
              ))}
           </div>
        </div>
      )}

      {/* --- CONTEÚDO DA ABA: EXECUTIVO --- */}
      {serviceType === 'executive' && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20 text-center animate-fade-in-up pb-20">
           <div className="bg-white p-12 rounded-2xl shadow-lg border-2 border-dashed border-gray-200 max-w-2xl mx-auto">
             <div className="w-24 h-24 bg-safari-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <Construction className="w-12 h-12 text-safari-600" />
             </div>
             <h2 className="text-3xl font-bold text-gray-900 mb-4">Em Formulação</h2>
             <p className="text-gray-500 text-lg mb-8">
               Estamos preparando pacotes exclusivos de diárias executivas com motorista à disposição. 
               Em breve você poderá contratar diárias de 4h, 8h ou 12h diretamente por aqui.
             </p>
             <button 
               onClick={() => handleWhatsAppRequest('Dúvida sobre Diária Executiva (Site em construção)')}
               className="bg-safari-600 hover:bg-safari-700 text-white font-bold py-3 px-8 rounded-full transition-colors inline-flex items-center"
             >
               <MessageSquare className="w-5 h-5 mr-2" />
               Consultar Disponibilidade Agora
             </button>
           </div>
        </div>
      )}

      {/* Diferenciais Gerais (Visível em todas as abas) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20 border-t border-gray-200 pt-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="p-6">
            <div className="w-16 h-16 bg-gray-900 rounded-full flex items-center justify-center mx-auto mb-4 text-white">
              <Clock className="w-8 h-8" />
            </div>
            <h3 className="font-bold text-lg mb-2">Pontualidade Britânica</h3>
            <p className="text-gray-600">Monitoramos seu voo em tempo real. Se atrasar, nós esperamos por você.</p>
          </div>
          <div className="p-6">
            <div className="w-16 h-16 bg-gray-900 rounded-full flex items-center justify-center mx-auto mb-4 text-white">
              <UserCheck className="w-8 h-8" />
            </div>
            <h3 className="font-bold text-lg mb-2">Motoristas Bilíngues</h3>
            <p className="text-gray-600">Profissionais treinados, discretos e prontos para atender clientes internacionais.</p>
          </div>
          <div className="p-6">
            <div className="w-16 h-16 bg-gray-900 rounded-full flex items-center justify-center mx-auto mb-4 text-white">
              <Star className="w-8 h-8" />
            </div>
            <h3 className="font-bold text-lg mb-2">Atendimento VIP</h3>
            <p className="text-gray-600">Serviço de bordo personalizado e receptivo com placa de identificação.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

// Helper icon component
const UserCheck = ({className}: {className?: string}) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><polyline points="16 11 18 13 22 9"/></svg>
);

export default ReceptivosView;