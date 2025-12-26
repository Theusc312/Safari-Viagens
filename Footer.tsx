import React from 'react';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold mb-4 text-safari-500">Safari Viagens BHZ</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              Especialistas em realizar sonhos. Oferecemos os melhores pacotes, hotéis e experiências para sua viagem perfeita.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Facebook className="h-5 w-5" /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Instagram className="h-5 w-5" /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Twitter className="h-5 w-5" /></a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4">Links Rápidos</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-safari-500 transition-colors">Sobre Nós</a></li>
              <li><a href="#" className="hover:text-safari-500 transition-colors">Pacotes Nacionais</a></li>
              <li><a href="#" className="hover:text-safari-500 transition-colors">Pacotes Internacionais</a></li>
              <li><a href="#" className="hover:text-safari-500 transition-colors">Seguro Viagem</a></li>
              <li><a href="#" className="hover:text-safari-500 transition-colors">Blog</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4">Ajuda</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-safari-500 transition-colors">Central de Ajuda</a></li>
              <li><a href="#" className="hover:text-safari-500 transition-colors">Política de Privacidade</a></li>
              <li><a href="#" className="hover:text-safari-500 transition-colors">Termos de Uso</a></li>
              <li><a href="#" className="hover:text-safari-500 transition-colors">Cancelamentos</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4">Contato</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-start">
                <Phone className="h-5 w-5 mr-2 text-safari-500" />
                <span>(31) 3222-0000<br/>(31) 99999-9999</span>
              </li>
              <li className="flex items-center">
                <Mail className="h-5 w-5 mr-2 text-safari-500" />
                <span>contato@safariviagens.com.br</span>
              </li>
              <li className="flex items-start">
                <MapPin className="h-5 w-5 mr-2 text-safari-500" />
                <span>Av. Afonso Pena, 1000 - Centro<br/>Belo Horizonte - MG</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p>&copy; {new Date().getFullYear()} Safari Viagens BHZ. Todos os direitos reservados.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
             <span>CNPJ: 00.000.000/0001-00</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;