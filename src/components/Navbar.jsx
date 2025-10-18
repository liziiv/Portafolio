import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  return (
    <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-md shadow-lg z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <h1 className="text-2xl font-bold text-gray-800 uppercase">Mi Portafolio</h1>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection('inicio')}
              className="text-gray-600 hover:text-blue-600 transition-colors duration-200 uppercase"
            >
              Inicio
            </button>
            <button
              onClick={() => scrollToSection('sobre-mi')}
              className="text-gray-600 hover:text-blue-600 transition-colors duration-200 uppercase"
            >
              Sobre Mí
            </button>
            <button
              onClick={() => scrollToSection('tareas')}
              className="text-gray-600 hover:text-blue-600 transition-colors duration-200 uppercase"
            >
              Mis tareas
            </button>
            <button
              onClick={() => scrollToSection('contacto')}
              className="text-gray-600 hover:text-blue-600 transition-colors duration-200 uppercase"
            >
              Contacto
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-600 hover:text-gray-800 focus:outline-none"
            >
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-white border-t">
              <button
                onClick={() => scrollToSection('inicio')}
                className="block w-full text-left px-3 py-2 text-gray-600 hover:text-blue-600 transition-colors duration-200 uppercase"
              >
                Inicio
              </button>
              <button
                onClick={() => scrollToSection('sobre-mi')}
                className="block w-full text-left px-3 py-2 text-gray-600 hover:text-blue-600 transition-colors duration-200 uppercase"
              >
                Sobre Mí
              </button>
              <button
                onClick={() => scrollToSection('tareas')}
                className="block w-full text-left px-3 py-2 text-gray-600 hover:text-blue-600 transition-colors duration-200 uppercase"
              >
                Mis tareas
              </button>
              <button
                onClick={() => scrollToSection('contacto')}
                className="block w-full text-left px-3 py-2 text-gray-600 hover:text-blue-600 transition-colors duration-200 uppercase"
              >
                Contacto
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}