import React from 'react';
import { Shield, FileCheck, Car, Star, Mail, ArrowRight } from 'lucide-react';

export const ServicesSection: React.FC = () => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900">Mais que viagens, <span className="text-safari-600">soluções completas</span></h2>
          <p className="text-gray-600 mt-2">Cuidamos de toda a burocracia para você apenas relaxar.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-6 border border-gray-100 rounded-2xl hover:shadow-xl transition-shadow bg-gray-50 group">
            <div className="w-14 h-14 bg-safari-100 text-safari-600 rounded-xl flex items-center justify-center mb-4 group-hover:bg-safari-600 group-hover:text-white transition-colors">
              <Shield className="h-7 w-7" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Seguro Viagem</h3>
            <p className="text-gray-600">Cobertura completa para emergências médicas, extravio de bagagem e cancelamentos. Viaje tranquilo.</p>
          </div>
          <div className="p-6 border border-gray-100 rounded-2xl hover:shadow-xl transition-shadow bg-gray-50 group">
            <div className="w-14 h-14 bg-safari-100 text-safari-600 rounded-xl flex items-center justify-center mb-4 group-hover:bg-safari-600 group-hover:text-white transition-colors">
              <FileCheck className="h-7 w-7" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Vistos Consulares</h3>
            <p className="text-gray-600">Assessoria especializada para emissão de vistos Americano, Canadense, Chinês e outros.</p>
          </div>
          <div className="p-6 border border-gray-100 rounded-2xl hover:shadow-xl transition-shadow bg-gray-50 group">
            <div className="w-14 h-14 bg-safari-100 text-safari-600 rounded-xl flex items-center justify-center mb-4 group-hover:bg-safari-600 group-hover:text-white transition-colors">
              <Car className="h-7 w-7" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Aluguel de Carros</h3>
            <p className="text-gray-600">As melhores locadoras do mundo com tarifas negociadas e quilometragem livre.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export const TestimonialsSection: React.FC = () => {
  return (
    <section className="py-16 bg-gray-900 text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/world-map.png')]"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold">Quem viaja com a Safari, <span className="text-safari-500">recomenda</span></h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              name: "Ana Clara Silva",
              role: "Lua de Mel em Paris",
              img: "https://randomuser.me/api/portraits/women/44.jpg",
              text: "A assessoria foi impecável do início ao fim. O hotel indicado superou nossas expectativas e os passeios foram mágicos!"
            },
            {
              name: "Ricardo Mendes",
              role: "Férias em Família na Disney",
              img: "https://randomuser.me/api/portraits/men/32.jpg",
              text: "Com duas crianças, precisávamos de segurança. A Safari organizou tudo, desde os ingressos até o aluguel do carro. Nota 10!"
            },
            {
              name: "Patrícia Souza",
              role: "Cruzeiro pelo Nordeste",
              img: "https://randomuser.me/api/portraits/women/68.jpg",
              text: "Melhor preço que encontrei e o atendimento via WhatsApp foi super rápido. Já estou planejando a próxima viagem."
            }
          ].map((item, idx) => (
            <div key={idx} className="bg-gray-800 p-6 rounded-2xl border border-gray-700 hover:border-safari-500 transition-colors">
              <div className="flex items-center space-x-1 text-yellow-500 mb-4">
                <Star className="h-4 w-4 fill-current" />
                <Star className="h-4 w-4 fill-current" />
                <Star className="h-4 w-4 fill-current" />
                <Star className="h-4 w-4 fill-current" />
                <Star className="h-4 w-4 fill-current" />
              </div>
              <p className="text-gray-300 italic mb-6">"{item.text}"</p>
              <div className="flex items-center">
                <img src={item.img} alt={item.name} className="w-10 h-10 rounded-full mr-3 border-2 border-safari-500" />
                <div>
                  <h4 className="font-bold text-sm">{item.name}</h4>
                  <p className="text-xs text-gray-400">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const NewsletterSection: React.FC = () => {
  return (
    <section className="py-20 bg-safari-600 relative overflow-hidden">
       {/* Decorative circles */}
       <div className="absolute top-0 left-0 -ml-20 -mt-20 w-64 h-64 rounded-full bg-white opacity-10"></div>
       <div className="absolute bottom-0 right-0 -mr-20 -mb-20 w-80 h-80 rounded-full bg-white opacity-10"></div>

       <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <Mail className="h-12 w-12 text-white mx-auto mb-4 opacity-90" />
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Receba ofertas exclusivas no seu e-mail</h2>
          <p className="text-safari-100 text-lg mb-8">Cadastre-se e seja o primeiro a saber sobre promoções relâmpago e novos destinos.</p>
          
          <div className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
             <input 
              type="email" 
              placeholder="Seu melhor e-mail" 
              className="flex-1 px-6 py-4 rounded-full outline-none text-gray-900 shadow-lg focus:ring-2 focus:ring-safari-300"
             />
             <button className="bg-gray-900 text-white px-8 py-4 rounded-full font-bold hover:bg-gray-800 transition-colors shadow-lg flex items-center justify-center">
                Cadastrar <ArrowRight className="ml-2 h-5 w-5" />
             </button>
          </div>
          <p className="text-safari-200 text-xs mt-4">Não enviamos spam. Você pode cancelar a qualquer momento.</p>
       </div>
    </section>
  );
};