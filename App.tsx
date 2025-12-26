import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PackageCard from './components/PackageCard';
import ChatWidget from './components/ChatWidget';
import WhatsAppButton from './components/WhatsAppButton';
import Footer from './components/Footer';
import PacotesView from './components/PacotesView';
import HoteisView from './components/HoteisView';
import VoosView from './components/VoosView';
import CruzeirosView from './components/CruzeirosView';
import ReceptivosView from './components/ReceptivosView';
import { ServicesSection, TestimonialsSection, NewsletterSection } from './components/HomeSections';
import { POPULAR_PACKAGES } from './constants';
import { ShieldCheck, CreditCard, Headphones } from 'lucide-react';
import { ViewState } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('home');

  const renderView = () => {
    switch (currentView) {
      case 'pacotes':
        return <PacotesView />;
      case 'hoteis':
        return <HoteisView />;
      case 'voos':
        return <VoosView />;
      case 'cruzeiros':
        return <CruzeirosView />;
      case 'receptivos':
        return <ReceptivosView />;
      case 'home':
      default:
        return (
          <>
            <Hero />
            <main className="flex-grow">
              {/* Features Section */}
              <div className="bg-white py-10 border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="flex items-center justify-center md:justify-start p-4 rounded-lg hover:bg-gray-50 transition-colors">
                      <div className="p-3 bg-safari-100 text-safari-600 rounded-full mr-4">
                        <ShieldCheck className="h-8 w-8" />
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900">Compra 100% Segura</h3>
                        <p className="text-sm text-gray-500">Seus dados protegidos</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-center md:justify-start p-4 rounded-lg hover:bg-gray-50 transition-colors">
                      <div className="p-3 bg-safari-100 text-safari-600 rounded-full mr-4">
                        <CreditCard className="h-8 w-8" />
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900">Parcele em até 12x</h3>
                        <p className="text-sm text-gray-500">Sem juros no cartão</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-center md:justify-start p-4 rounded-lg hover:bg-gray-50 transition-colors">
                      <div className="p-3 bg-safari-100 text-safari-600 rounded-full mr-4">
                        <Headphones className="h-8 w-8" />
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900">Suporte 24h</h3>
                        <p className="text-sm text-gray-500">Estamos aqui para você</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Popular Packages Section */}
              <section className="py-16 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                      Destinos em <span className="text-safari-600">Destaque</span>
                    </h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                      Confira os pacotes mais vendidos da semana com preços imperdíveis.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {POPULAR_PACKAGES.map((pkg) => (
                      <PackageCard key={pkg.id} pkg={pkg} />
                    ))}
                  </div>

                  <div className="text-center mt-12">
                    <button 
                      onClick={() => setCurrentView('pacotes')}
                      className="inline-flex items-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-safari-600 hover:bg-safari-700 md:text-lg transition-all shadow-lg hover:shadow-xl"
                    >
                      Ver todos os pacotes
                    </button>
                  </div>
                </div>
              </section>

              {/* Banner Section */}
              <section className="py-12 bg-white">
                 <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                   <div className="relative rounded-2xl overflow-hidden shadow-xl h-64 md:h-80 group">
                     <img 
                      src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=2073&q=80"
                      alt="Beach Banner"
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                     />
                     <div className="absolute inset-0 bg-black bg-opacity-40 flex flex-col justify-center items-center text-center p-4">
                        <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
                          Férias de Verão
                        </h2>
                        <p className="text-white text-lg md:text-xl mb-6 font-medium">
                          Reserve antecipado e garanta até 30% de desconto
                        </p>
                        <button className="bg-white text-safari-700 hover:bg-gray-100 font-bold py-3 px-8 rounded-full transition-colors transform hover:scale-105 duration-200">
                          Aproveitar Oferta
                        </button>
                     </div>
                   </div>
                 </div>
              </section>

              {/* New Sections for Complete Experience */}
              <ServicesSection />
              <TestimonialsSection />
              <NewsletterSection />
            </main>
          </>
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar onNavigate={setCurrentView} currentView={currentView} />
      
      {renderView()}

      <Footer />
      <WhatsAppButton />
      <ChatWidget />
    </div>
  );
};

export default App;