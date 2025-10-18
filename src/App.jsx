import Navbar from './components/Navbar';
import Section from './components/Section';
import Hero from './components/Hero';
import About from './components/About';
import Contact from './components/Contact';
import Tasks from './components/Tasks';

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Hero Section */}
      <Section id="inicio" className="bg-gradient-to-br from-blue-50 via-white to-purple-50 pt-16">
        <Hero />
      </Section>

      {/* About Section */}
      <Section id="sobre-mi" className="bg-white">
        <About />
      </Section>



      {/* Tasks Section */}
      <Section id="tareas" className="bg-white">
        <Tasks />
      </Section>

      {/* Contact Section */}
      <Section id="contacto" className="bg-gray-50">
        <Contact />
      </Section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-400">
            © 2024 Mi Portafolio. Todos los derechos reservados.
          </p>
          <p className="text-gray-500 text-sm mt-2">
            Desarrollado con ❤️ usando React y Tailwind CSS
          </p>
        </div>
      </footer>
    </div>
  );
}
