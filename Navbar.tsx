import React, { useState } from 'react';
import { Menu, X, User, Phone } from 'lucide-react';
import { ViewState } from '../types';

interface NavbarProps {
  onNavigate: (view: ViewState) => void;
  currentView: ViewState;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, currentView }) => {
  const [isOpen, setIsOpen] = useState(false);

  const getLinkClass = (view: ViewState) => {
    return `cursor-pointer font-medium transition-colors ${
      currentView === view ? 'text-safari-600 font-bold' : 'text-gray-600 hover:text-safari-600'
    }`;
  };

  const handleNav = (view: ViewState) => {
    onNavigate(view);
    setIsOpen(false);
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-24">
          {/* Logo Safari Viagens */}
          <div className="flex items-center cursor-pointer group" onClick={() => handleNav('home')}>
            <div className="flex flex-col items-center leading-none select-none">
                <div className="flex items-baseline relative">
                    {/* Parte Verde "Safari" */}
                    <span className="font-logo text-5xl text-safari-600 transform -rotate-2 origin-bottom-right drop-shadow-sm group-hover:scale-105 transition-transform duration-300">
                        Safari
                    </span>
                    {/* Parte Preta "Viagens" */}
                    <span className="font-logo text-4xl text-gray-800 ml-2 transform rotate-1">
                        Viagens
                    </span>
                </div>
                {/* Subtítulo Operadora */}
                <span className="text-[10px] uppercase tracking-[0.3em] text-gray-500 font-bold mt-1 w-full text-center border-t border-gray-200 pt-1">
                    Operadora Turística
                </span>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
            <span onClick={() => handleNav('pacotes')} className={getLinkClass('pacotes')}>Pacotes</span>
            <span onClick={() => handleNav('hoteis')} className={getLinkClass('hoteis')}>Hotéis</span>
            <span onClick={() => handleNav('voos')} className={getLinkClass('voos')}>Voos</span>
            <span onClick={() => handleNav('cruzeiros')} className={getLinkClass('cruzeiros')}>Cruzeiros</span>
            <span onClick={() => handleNav('receptivos')} className={getLinkClass('receptivos')}>Receptivos</span>
            <div className="flex items-center space-x-4 ml-4 pl-4 border-l border-gray-200">
              <a href="#" className="flex items-center text-gray-500 hover:text-safari-600 transition-colors">
                <Phone className="h-5 w-5 mr-1" />
                <span className="text-sm font-medium">Ajuda</span>
              </a>
              <a href="#" className="flex items-center text-gray-500 hover:text-safari-600 transition-colors">
                <User className="h-5 w-5 mr-1" />
                <span className="text-sm font-medium">Minha Conta</span>
              </a>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-500 hover:text-safari-600 focus:outline-none transition-colors"
            >
              {isOpen ? <X className="h-8 w-8" /> : <Menu className="h-8 w-8" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 animate-fade-in-down shadow-lg absolute w-full z-40">
          <div className="px-4 pt-2 pb-6 space-y-2">
            <span onClick={() => handleNav('pacotes')} className="block px-3 py-3 rounded-lg text-base font-medium text-gray-700 hover:text-safari-600 hover:bg-safari-50 cursor-pointer border-b border-gray-50">Pacotes</span>
            <span onClick={() => handleNav('hoteis')} className="block px-3 py-3 rounded-lg text-base font-medium text-gray-700 hover:text-safari-600 hover:bg-safari-50 cursor-pointer border-b border-gray-50">Hotéis</span>
            <span onClick={() => handleNav('voos')} className="block px-3 py-3 rounded-lg text-base font-medium text-gray-700 hover:text-safari-600 hover:bg-safari-50 cursor-pointer border-b border-gray-50">Voos</span>
            <span onClick={() => handleNav('cruzeiros')} className="block px-3 py-3 rounded-lg text-base font-medium text-gray-700 hover:text-safari-600 hover:bg-safari-50 cursor-pointer border-b border-gray-50">Cruzeiros</span>
            <span onClick={() => handleNav('receptivos')} className="block px-3 py-3 rounded-lg text-base font-medium text-gray-700 hover:text-safari-600 hover:bg-safari-50 cursor-pointer">Receptivos</span>
            <div className="pt-4 mt-2 border-t border-gray-100 flex justify-between px-3">
                 <a href="#" className="text-gray-500 font-medium">Minha Conta</a>
                 <a href="#" className="text-safari-600 font-bold">Ajuda</a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;